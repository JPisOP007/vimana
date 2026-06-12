import { NextResponse } from 'next/server';

export interface RadarTarget {
  id: string;
  callsign: string;
  aircraftType: string;
  altitude: number;
  speed: number;
  heading: number;
  squawk: string;
  category: 'Commercial' | 'Military' | 'Cargo' | 'General';
  status: 'En Route' | 'Descending' | 'Ascending' | 'Alert';
  origin: string;
  destination: string;
  x: number;
  y: number;
  trail: { x: number; y: number }[];
}

const INITIAL_TARGETS: RadarTarget[] = [
  {
    id: 'T1',
    callsign: 'AIC101',
    aircraftType: 'B777-300ER',
    altitude: 350,
    speed: 485,
    heading: 75,
    squawk: '2345',
    category: 'Commercial',
    status: 'En Route',
    origin: 'DEL',
    destination: 'JFK',
    x: 0.3,
    y: -0.4,
    trail: []
  },
  {
    id: 'T2',
    callsign: 'IAF-M29',
    aircraftType: 'Mig-29 UPG',
    altitude: 420,
    speed: 620,
    heading: 210,
    squawk: '7777',
    category: 'Military',
    status: 'Alert',
    origin: 'LOHEGAON AFS',
    destination: 'SECTOR-4 CAP',
    x: -0.5,
    y: 0.2,
    trail: []
  },
  {
    id: 'T3',
    callsign: 'IND841',
    aircraftType: 'A320neo',
    altitude: 180,
    speed: 380,
    heading: 120,
    squawk: '4201',
    category: 'Commercial',
    status: 'Descending',
    origin: 'BOM',
    destination: 'BLR',
    x: 0.1,
    y: 0.5,
    trail: []
  },
  {
    id: 'T4',
    callsign: 'SPJ902',
    aircraftType: 'B737-MAX8',
    altitude: 280,
    speed: 420,
    heading: 340,
    squawk: '1022',
    category: 'Commercial',
    status: 'En Route',
    origin: 'MAA',
    destination: 'DEL',
    x: -0.2,
    y: -0.6,
    trail: []
  },
  {
    id: 'T5',
    callsign: 'AERO-CARGO',
    aircraftType: 'B747-8F',
    altitude: 310,
    speed: 460,
    heading: 90,
    squawk: '5512',
    category: 'Cargo',
    status: 'En Route',
    origin: 'HKG',
    destination: 'BOM',
    x: -0.6,
    y: -0.2,
    trail: []
  },
  {
    id: 'T6',
    callsign: 'VT-NSH',
    aircraftType: 'Cessna 172',
    altitude: 45,
    speed: 110,
    heading: 180,
    squawk: '1200',
    category: 'General',
    status: 'Ascending',
    origin: 'HYD',
    destination: 'PNQ',
    x: 0.5,
    y: 0.3,
    trail: []
  }
];

// In-memory data store for the live server lifecycle
let targetsList = [...INITIAL_TARGETS];

export async function GET() {
  return NextResponse.json(targetsList, { status: 200 });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { id, squawk, status } = body;

    if (!id || typeof id !== 'string') {
      return NextResponse.json({ error: 'Target ID is required' }, { status: 400 });
    }

    // Update in-memory targets
    targetsList = targetsList.map((target) => {
      if (target.id === id) {
        return {
          ...target,
          squawk: squawk ?? target.squawk,
          status: status ?? target.status,
        };
      }
      return target;
    });

    const updatedTarget = targetsList.find((t) => t.id === id);
    if (!updatedTarget) {
      return NextResponse.json({ error: 'Target not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, target: updatedTarget }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: 'Invalid payload' }, { status: 400 });
  }
}
