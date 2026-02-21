export interface Truck {
  id: string;
  name: string;
  status: 'Navigating' | 'Reversing' | 'Dumping' | 'Standby';
  location: { x: number; y: number };
  distanceToSpot: number;
}

export const MOCK_TRUCKS: Truck[] = [
  { id: 'T01', name: 'Truck-01', status: 'Navigating', location: { x: 20, y: 30 }, distanceToSpot: 124 },
  { id: 'T05', name: 'Truck-05', status: 'Dumping', location: { x: 45, y: 15 }, distanceToSpot: 0 },
  { id: 'T04', name: 'Truck-04', status: 'Reversing', location: { x: 42, y: 18 }, distanceToSpot: 12 },
  { id: 'T12', name: 'Truck-12', status: 'Standby', location: { x: -10, y: -10 }, distanceToSpot: 450 },
];

export const YARD_STATS = {
  totalVolume: 45000,
  utilization: 68.4,
  activeFleet: 12,
  avgSpacing: 3.03,
};

export const NOTIFICATIONS = [
  { id: 1, text: "Truck-04: Dynamic Spot Re-calculated", time: "14:23:01", type: "info" },
  { id: 2, text: "New Polygon Vertex Identified", time: "14:22:45", type: "system" },
  { id: 3, text: "Peer-to-Peer Sync Successful", time: "14:21:10", type: "success" },
  { id: 4, text: "Caution: Grade steepness at Row 4 exceeds 5%", time: "14:19:30", type: "warning" },
];
