export interface Truck {
  id: string;
  name: string;
  status: 'Navigating' | 'Reversing' | 'Dumping' | 'Standby' | 'Maneuver Complete';
  location: { x: number; y: number };
  distanceToSpot: number;
  lastPositions: { x: number; y: number }[];
}

export const MOCK_TRUCKS: Truck[] = [
  { 
    id: 'T01', 
    name: 'Truck-01', 
    status: 'Navigating', 
    location: { x: -30, y: 20 }, 
    distanceToSpot: 124,
    lastPositions: [{ x: -40, y: 10 }, { x: -35, y: 15 }]
  },
  { 
    id: 'T02', 
    name: 'Truck-02', 
    status: 'Maneuver Complete', 
    location: { x: 10, y: -15 }, 
    distanceToSpot: 0,
    lastPositions: [{ x: 5, y: -10 }, { x: 8, y: -12 }]
  },
  { 
    id: 'T04', 
    name: 'Truck-04', 
    status: 'Reversing', 
    location: { x: 42, y: 18 }, 
    distanceToSpot: 12,
    lastPositions: [{ x: 40, y: 20 }, { x: 41, y: 19 }]
  },
  { 
    id: 'T12', 
    name: 'Truck-12', 
    status: 'Standby', 
    location: { x: -50, y: -40 }, 
    distanceToSpot: 450,
    lastPositions: []
  },
];

export const YARD_STATS = {
  totalVolume: 74200,
  utilization: 74,
  activeFleet: 12,
  precisionGap: 3.03,
};

export const NOTIFICATIONS = [
  { id: 1, text: "Truck-02: Maneuver Complete", time: "14:23:01", type: "success" },
  { id: 2, text: "Master Map Updated: Sector 7G", time: "14:22:45", type: "system" },
  { id: 3, text: "Geospatial Polygon Sync Successful", time: "14:21:10", type: "success" },
  { id: 4, text: "Caution: Precision Gap Drift Detected at Row 4", time: "14:19:30", type: "warning" },
];
