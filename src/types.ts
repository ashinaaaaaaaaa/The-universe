export interface PlanetData {
  id: string;
  name: string;
  type: 'planet' | 'star' | 'moon' | 'dwarf' | 'belt' | 'cloud';
  overview: string;
  history: string;
  formation: string;
  structure: string;
  size: {
    diameter: string;
    radius: string;
    mass: string;
    gravity: string;
    temperature: string;
  };
  orbitRotation: {
    orbitPeriod: string;
    rotationPeriod: string;
    magneticField: string;
  };
  atmosphere: string;
  core: string;
  surface: string;
  moons: { name: string; description: string }[];
  weather: string;
  missions: string[];
  facts: string[];
  color: string;
  borderColor: string;
  glowColor: string;
  distanceFromSun: string; // in AU
  speed: number; // orbital animation speed modifier
  radiusScale: number; // visual radius scale
}

export interface SpaceMissionData {
  id: string;
  name: string;
  launchDate: string;
  launchVehicle: string;
  launchLocation: string;
  builder: string;
  launcher: string;
  objectives: string[];
  timeline: { date: string; event: string }[];
  distanceTraveled: string;
  currentLocation: string;
  achievements: string[];
  facts: string[];
  status: 'active' | 'completed' | 'lost';
  imagePlaceholder: string;
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
  category: 'cosmic' | 'exploration' | 'scientific';
}

export interface ConstellationData {
  name: string;
  abbreviation: string;
  brightestStar: string;
  season: string;
  description: string;
  stars: { x: number; y: number; name?: string; size: number }[];
  connections: [number, number][]; // Line segments connecting star indices
}

export interface ConspiracyTheoryData {
  title: string;
  claim: string;
  mainstreamScience: string;
  verdict: 'unsupported' | 'hoax' | 'debunked';
  evidenceAnalysis: string;
}
