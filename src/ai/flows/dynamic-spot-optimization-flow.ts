'use server';
/**
 * @fileOverview A Genkit flow for calculating and suggesting optimal dumping spots for trucks.
 *
 * - optimizeDumpingSpots - A function that handles the dynamic spot optimization process.
 * - DynamicSpotOptimizationInput - The input type for the optimizeDumpingSpots function.
 * - DynamicSpotOptimizationOutput - The return type for the optimizeDumpingSpots function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DynamicSpotOptimizationInputSchema = z.object({
  yardLayoutDescription: z
    .string()
    .describe('A high-level description of the dump yard layout.'),
  heatMapData: z
    .array(
      z.object({
        x: z.number().describe('The X coordinate of the heat point.'),
        y: z.number().describe('The Y coordinate of the heat point.'),
        heat: z
          .number()
          .describe('The heat intensity at this point, indicating dumped volume.'),
      })
    )
    .describe('Real-time data representing where dirt has been dumped.'),
  activeTrucks: z
    .array(
      z.object({
        id: z.string().describe('The unique identifier of the truck.'),
        currentLocation: z
          .object({
            x: z.number().describe('The X coordinate of the truck.'),
            y: z.number().describe('The Y coordinate of the truck.'),
          })
          .describe('The current location of the truck.'),
        status: z.string().describe('The current status of the truck (e.g., Navigating, Dumping).'),
      })
    )
    .describe('Information about currently active trucks in the fleet.'),
  furthestCorner: z
    .object({
      x: z.number().describe('The X coordinate of the furthest corner.'),
      y: z.number().describe('The Y coordinate of the furthest corner.'),
    })
    .describe('The coordinates of the furthest corner of the yard, typically targeted for filling.'),
  currentRow: z
    .object({
      x: z.number().describe('The X coordinate of the current row being filled.'),
      y: z.number().describe('The Y coordinate of the current row being filled.'),
    })
    .describe('The coordinates indicating the current row or area actively being filled.'),
});
export type DynamicSpotOptimizationInput = z.infer<
  typeof DynamicSpotOptimizationInputSchema
>;

const OptimalDumpingSpotSchema = z.object({
  truckId: z.string().describe('The ID of the truck for which the spot is optimized.'),
  targetLocation: z
    .object({
      x: z.number().describe('The X coordinate of the suggested optimal dumping spot.'),
      y: z.number().describe('The Y coordinate of the suggested optimal dumping spot.'),
    })
    .describe('The optimal X,Y coordinates for the truck to dump.'),
});

const DynamicSpotOptimizationOutputSchema = z.object({
  optimalDumpingSpots: z
    .array(OptimalDumpingSpotSchema)
    .describe('A list of optimal dumping spots, one for each active truck.'),
  reasoning: z
    .string()
    .describe('The reasoning behind the suggested optimal dumping spots.'),
});
export type DynamicSpotOptimizationOutput = z.infer<
  typeof DynamicSpotOptimizationOutputSchema
>;

export async function optimizeDumpingSpots(
  input: DynamicSpotOptimizationInput
): Promise<DynamicSpotOptimizationOutput> {
  return dynamicSpotOptimizationFlow(input);
}

const dynamicSpotOptimizationPrompt = ai.definePrompt({
  name: 'dynamicSpotOptimizationPrompt',
  input: {schema: DynamicSpotOptimizationInputSchema},
  output: {schema: DynamicSpotOptimizationOutputSchema},
  prompt: `You are an expert yard optimization AI for a heavy-duty mining operation. Your goal is to maximize yard utilization and efficiency by suggesting optimal dumping spots for trucks in real-time.

Here is the current state of the dump yard:

Yard Layout Description: {{{yardLayoutDescription}}}

Heat Map Data (where dirt has been dumped):
{{#each heatMapData}}
- X: {{{this.x}}}, Y: {{{this.y}}}, Heat: {{{this.heat}}}
{{/each}}

Active Trucks:
{{#each activeTrucks}}
- Truck ID: {{{this.id}}}, Current Location: (X: {{{this.currentLocation.x}}}, Y: {{{this.currentLocation.y}}}), Status: {{{this.status}}}
{{/each}}

Key Yard Markers:
- Furthest Corner: (X: {{{furthestCorner.x}}}, Y: {{{furthestCorner.y}}})
- Current Row being filled: (X: {{{currentRow.x}}}, Y: {{{currentRow.y}}})

Based on this information, calculate and suggest the optimal dumping spot for each active truck. Prioritize filling the yard efficiently, aiming towards the furthest corner and maintaining proper spacing. Provide your reasoning for the suggested spots.`,
});

const dynamicSpotOptimizationFlow = ai.defineFlow(
  {
    name: 'dynamicSpotOptimizationFlow',
    inputSchema: DynamicSpotOptimizationInputSchema,
    outputSchema: DynamicSpotOptimizationOutputSchema,
  },
  async (input) => {
    const {output} = await dynamicSpotOptimizationPrompt(input);
    return output!;
  }
);
