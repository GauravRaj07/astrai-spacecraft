import { SpacecraftModel, MissionLogEntry } from '../types';

export const SPACECRAFT_FLEET: SpacecraftModel[] = [
  {
    id: 'astrais-mk4',
    name: 'ASTRAIS MK-IV Horizon',
    codename: 'HORIZON-04',
    classification: 'Deep-Space Heavy Cargo & Crew Transport',
    description: 'Designed for autonomous lunar resupply, cislunar orbital construction, and deep-space crew transfer with triple-redundant life support systems.',
    specs: {
      length: '68.4 m',
      wingspan: '24.2 m',
      dryMass: '92,000 kg',
      payloadLEO: '150,000 kg',
      propulsion: 'Bimodal Methane-O2 / Ion Cluster',
      deltaV: '9,800 m/s',
      crewCapacity: 8,
      maxThrust: '7,400 kN',
      orbitalReach: 'LEO to Mars Orbital Insertion'
    },
    features: [
      'Self-healing carbon-silicon composite aerocapture heat shield',
      'Autonomous optical docking array with millimeter precision',
      'Internal modular cargo racking with automated robotic gantry',
      'Dual Closed-Loop Environmental Life Support System (ECLSS)'
    ],
    status: 'Flight Ready'
  },
  {
    id: 'astrais-lunar-hauler',
    name: 'ASTRAIS Selene Hauler',
    codename: 'SELENE-01',
    classification: 'Lunar Surface Cargo Descent & Ascent Vehicle',
    description: 'Dedicated heavy lander engineered to transport surface habitats, resource extraction rovers, and pressurised fuel cells to lunar polar sites.',
    specs: {
      length: '42.0 m',
      wingspan: '18.5 m',
      dryMass: '48,500 kg',
      payloadLEO: '45,000 kg to Lunar Surface',
      propulsion: 'Deep-Throttling Hydrolox Vector Engines',
      deltaV: '5,200 m/s',
      crewCapacity: 4,
      maxThrust: '3,800 kN',
      orbitalReach: 'Lunar Gateway to Shackleton Crater'
    },
    features: [
      'High-clearance terrain-adaptive hydraulic landing gear',
      'LIDAR hazard avoidance and terrain relative navigation',
      'Integrated cargo crane with 15-meter horizontal outreach',
      'Cryogenic boil-off mitigation with active pulse-tube coolers'
    ],
    status: 'Flight Ready'
  },
  {
    id: 'astrais-deep-nexus',
    name: 'ASTRAIS Nexus Pathfinder',
    codename: 'NEXUS-X',
    classification: 'Autonomous Deep Space Interplanetary Probe',
    description: 'Next-generation nuclear-electric exploratory vehicle designed for outer solar system scientific reconnaissance and asteroid resource mapping.',
    specs: {
      length: '31.5 m',
      wingspan: '36.0 m (Arrays Deployed)',
      dryMass: '18,200 kg',
      payloadLEO: '8,500 kg Scientific Array',
      propulsion: 'Magnetoplasmadynamic Hall Thrusters',
      deltaV: '24,000 m/s',
      crewCapacity: 0,
      maxThrust: '420 N continuous',
      orbitalReach: 'Kuiper Belt & Jovian Moons'
    },
    features: [
      'Synthetic aperture radar and multi-spectral subterranean sensors',
      'Quantum-encrypted high-gain optical laser communications',
      'Autonomous AI trajectory correction and anomaly recovery',
      'Next-gen radioisotope thermoelectric generator (RTG-Next)'
    ],
    status: 'In Orbital Test'
  }
];

export const MISSION_LOGS: MissionLogEntry[] = [
  {
    id: 'AST-2026-08',
    missionName: 'Selene Resupply Alpha',
    launchDate: 'August 24, 2026',
    target: 'Lunar South Pole (Malapert Mountain)',
    payload: 'Pressurized Habitat Module (38 MT)',
    vehicle: 'ASTRAIS MK-IV Horizon',
    status: 'Scheduled',
    apogee: '384,400 km',
    perigee: '185 km',
    inclination: '28.5°',
    highlights: 'Final countdown underway. Propellant chilldown scheduled at T-4h.'
  },
  {
    id: 'AST-2026-05',
    missionName: 'Orbital Gateway Logistics 03',
    launchDate: 'May 12, 2026',
    target: 'Near-Rectilinear Halo Orbit (NRHO)',
    payload: 'Scientific Spectrometry Core & Cryo Depots',
    vehicle: 'ASTRAIS Selene Hauler',
    status: 'Completed',
    apogee: '70,000 km',
    perigee: '1,500 km',
    inclination: '89.2°',
    highlights: 'Flawless autonomous docking in lunar orbit. 100% mission payload delivered.'
  },
  {
    id: 'AST-2026-02',
    missionName: 'Europa Pathfinder Relocation',
    launchDate: 'February 19, 2026',
    target: 'Jovian Transfer Trajectory',
    payload: 'Deep Crust Ground Penetrating Radar Suite',
    vehicle: 'ASTRAIS Nexus Pathfinder',
    status: 'In Transit',
    apogee: '628,000,000 km',
    perigee: '220 km',
    inclination: '51.6°',
    highlights: 'Gravity assist at Mars completed. Telemetry and instrument calibrations nominal.'
  },
  {
    id: 'AST-2025-11',
    missionName: 'Artemis Construction Relay-1',
    launchDate: 'November 04, 2025',
    target: 'Sun-Earth L2 Lagrangian Point',
    payload: 'High-Bandwidth Deep Space Laser Comm Array',
    vehicle: 'ASTRAIS MK-IV Horizon',
    status: 'Completed',
    apogee: '1,500,000 km',
    perigee: '200 km',
    inclination: '0.0°',
    highlights: 'Operational uptime 99.998%. Relaying 10 Gbps deep-space optical data.'
  }
];

export const TECH_SPECS = {
  aerothermal: {
    title: 'Aerothermal Thermal Protection',
    description: 'Ultra-high-temperature refractory composite tiles rated up to 2,800°C for orbital aerobraking and re-entry velocity reduction.'
  },
  avionics: {
    title: 'Triple-Modular Redundant Avionics',
    description: 'Radiation-hardened optical computing units executing 100 million state estimations per second with millisecond fault isolation.'
  },
  propulsion: {
    title: 'Closed-Loop Staged Combustion',
    description: 'Full-flow staged combustion engines yielding a specific impulse of 385s at sea level and 465s vacuum efficiency.'
  },
  telemetry: {
    title: 'Continuous Deep Space Laserlink',
    description: 'Sub-arcsecond pointing optical transceivers providing real-time multi-gigabit streaming across interplanetary distances.'
  }
};

export const SAFETY_STANDARDS = [
  {
    code: 'ISO-24113-AER',
    title: 'Debris Mitigation & Autonomous Deorbit',
    detail: 'Every stage and orbital upper body incorporates automated burn-depletion and targeted graveyard orbit or ocean disposal mechanisms.'
  },
  {
    code: 'NASA-STD-8719.14',
    title: 'Human-Rating Redundancy Standard',
    detail: 'Zero single-point of failure architecture across critical life support, RCS reaction thrusters, and electrical distribution buses.'
  },
  {
    code: 'ECLSS-MAX',
    title: 'Closed-Loop Atmospheric Cycling',
    detail: '98% water recovery efficiency and Sabatier oxygen regeneration ensuring uninterrupted habitat safety for long-duration deep space transits.'
  }
];
