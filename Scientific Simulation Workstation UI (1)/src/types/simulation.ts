export interface Particle {
  id: string;
  position: { x: number; y: number };
  velocity: { x: number; y: number };
  acceleration: { x: number; y: number };
  atomicNumber: number; // Z
  electronShells: number[];
  ionizationPotential: number; // eV
  electronAffinity: number; // eV
  reorganizationEnergy: number; // eV (lambda)
  mass: number; // amu
  radius: number; // pm
  charge: number;
  bonds: Bond[];
  orientation: { x: number; y: number }; // unit vector
  color?: string;
}

export interface Bond {
  particleId: string;
  type: 'covalent' | 'ionic';
  order: number; // 1, 2, 3 for single, double, triple
  energy: number; // kJ/mol
}

export interface Molecule {
  particles: Particle[];
  name: string;
}

export interface ReactionLog {
  time: number;
  type: string;
  particleIds: string[];
  energyChange: number;
  description: string;
}

export type SimulationState = 'running' | 'paused' | 'stepping';

export interface PossibleReaction {
  targetParticleId: string;
  reactionType: string;
  energyBarrier: number;
  energyChange: number;
  probability: number;
  description: string;
}
