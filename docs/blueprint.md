# **App Name**: YardControl HUD

## Core Features:

- 3D Yard Map: Display an interactive 3D isometric polygon of the dump yard with real-time heat map visualization of dumped dirt and glowing icons representing active trucks.
- Dynamic Spot Calculation: AI-powered tool to automatically recalculate dynamic dumping spots for trucks based on the yard's current state.
- KPI Ribbon: Display key performance indicators, including Total Dumped Volume, Yard Utilization, Active Fleet, and Average Packing Spacing, using progress bars and circular gauges.
- Fleet Status List: Provide a real-time list of trucks with status badges indicating their current activity (Navigating, Reversing, Dumping, Standby) and their distance to the assigned dynamic spot.
- Perception Feed: Display a semantic segmentation view (dirt pile with a neon green AI mask) and a LiDAR point cloud visual representing ground depth.
- Notification Log: Log alerts and notifications, such as dynamic spot recalculations, new polygon vertex identifications, and peer-to-peer sync successes.

## Style Guidelines:

- Background color: Slate-grey (#708090) for the primary background, providing a dark, industrial base.
- Secondary background color: Carbon-black (#121212) to provide contrast and depth, commonly found in futuristic UIs.
- Primary accent color: Safety Orange (#FF9500) to draw attention to key metrics and interactive elements.
- Secondary accent color: Electric Cyan (#00E5FF) for highlighting real-time data and status indicators, adding a high-tech feel.
- Body and headline font: 'Space Grotesk' (sans-serif) for a computerized, techy feel.
- Use glowing icons with neon outlines to represent trucks and other active elements on the 3D yard map.
- Implement a clear, high-resolution layout resembling a Mission Control room, with a central 3D yard map, top KPI ribbon, and sidebars for fleet status and perception feed.
- Employ subtle animations, such as neon line graphs updating in real-time and glowing effects on active trucks, to enhance the futuristic industrial HUD.