export interface SpacecraftModel {
  id: string;
  name: string;
  codename: string;
  classification: string;
  description: string;
  specs: {
    length: string;
    wingspan: string;
    dryMass: string;
    payloadLEO: string;
    propulsion: string;
    deltaV: string;
    crewCapacity: number;
    maxThrust: string;
    orbitalReach: string;
  };
  features: string[];
  status: 'Flight Ready' | 'In Orbital Test' | 'Manufacturing';
}

export interface MissionLogEntry {
  id: string;
  missionName: string;
  launchDate: string;
  target: string;
  payload: string;
  vehicle: string;
  status: 'Completed' | 'In Transit' | 'Scheduled' | 'Telemetry Nominal';
  apogee: string;
  perigee: string;
  inclination: string;
  highlights: string;
}

export interface NavItem {
  label: string;
  id: 'vehicles' | 'missions' | 'technology' | 'safety';
}
