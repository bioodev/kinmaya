// Tone Icons Export
export { 
  ToneIcon,
  Tone1, Tone2, Tone3, Tone4, Tone5, Tone6, Tone7,
  Tone8, Tone9, Tone10, Tone11, Tone12, Tone13,
  default
} from './ToneIcon';
import {
  Tone1, Tone2, Tone3, Tone4, Tone5, Tone6, Tone7,
  Tone8, Tone9, Tone10, Tone11, Tone12, Tone13,
} from './ToneIcon';

// Tone meanings and attributes
export const TONE_MEANINGS = {
  1: { 
    name: 'Hun', 
    meaning: 'Unity', 
    spanish: 'Unidad',
    keyword: 'Purpose',
    description: 'Magnetic attraction, unity of purpose'
  },
  2: { 
    name: 'Ca', 
    meaning: 'Duality', 
    spanish: 'Dualidad',
    keyword: 'Challenge',
    description: 'Polar challenge, stabilize'
  },
  3: { 
    name: 'Ox', 
    meaning: 'Service', 
    spanish: 'Servicio',
    keyword: 'Service',
    description: 'Electric service, activate'
  },
  4: { 
    name: 'Can', 
    meaning: 'Form', 
    spanish: 'Forma',
    keyword: 'Form',
    description: 'Self-existing form, define'
  },
  5: { 
    name: 'Ho', 
    meaning: 'Radiance', 
    spanish: 'Radiancia',
    keyword: 'Radiance',
    description: 'Overtone radiance, empower'
  },
  6: { 
    name: 'Uac', 
    meaning: 'Flow', 
    spanish: 'Flujo',
    keyword: 'Flow',
    description: 'Rhythmic flow, organize'
  },
  7: { 
    name: 'Uuc', 
    meaning: 'Resonance', 
    spanish: 'Resonancia',
    keyword: 'Resonance',
    description: 'Resonant channel, attune'
  },
  8: { 
    name: 'Uaxac', 
    meaning: 'Integrity', 
    spanish: 'Integridad',
    keyword: 'Integrity',
    description: 'Galactic integrity, harmonize'
  },
  9: { 
    name: 'Bolon', 
    meaning: 'Intention', 
    spanish: 'Intención',
    keyword: 'Intention',
    description: 'Solar intention, realize'
  },
  10: { 
    name: 'Lahun', 
    meaning: 'Manifestation', 
    spanish: 'Manifestación',
    keyword: 'Manifestation',
    description: 'Planetary manifestation, perfect'
  },
  11: { 
    name: 'Buluc', 
    meaning: 'Liberation', 
    spanish: 'Liberación',
    keyword: 'Liberation',
    description: 'Spectral liberation, dissolve'
  },
  12: { 
    name: 'Lahca', 
    meaning: 'Cooperation', 
    spanish: 'Cooperación',
    keyword: 'Cooperation',
    description: 'Crystal cooperation, dedicate'
  },
  13: { 
    name: 'Oxlahun', 
    meaning: 'Transcendence', 
    spanish: 'Trascendencia',
    keyword: 'Transcendence',
    description: 'Cosmic transcendence, endure'
  },
} as const;

// Tone power and action words
export const TONE_POWERS = {
  1: { power: 'Unify', action: 'Attract', essence: 'Purpose' },
  2: { power: 'Polarize', action: 'Stabilize', essence: 'Challenge' },
  3: { power: 'Activate', action: 'Bond', essence: 'Service' },
  4: { power: 'Define', action: 'Measure', essence: 'Form' },
  5: { power: 'Empower', action: 'Command', essence: 'Radiance' },
  6: { power: 'Organize', action: 'Balance', essence: 'Flow' },
  7: { power: 'Attune', action: 'Channel', essence: 'Resonance' },
  8: { power: 'Harmonize', action: 'Model', essence: 'Integrity' },
  9: { power: 'Realize', action: 'Pulse', essence: 'Intention' },
  10: { power: 'Perfect', action: 'Produce', essence: 'Manifestation' },
  11: { power: 'Dissolve', action: 'Release', essence: 'Liberation' },
  12: { power: 'Dedicate', action: 'Cooperate', essence: 'Cooperation' },
  13: { power: 'Endure', action: 'Transcend', essence: 'Transcendence' },
} as const;

// Function to get tone component by number
export const getToneComponent = (toneNumber: number) => {
  const toneMap = {
    1: Tone1, 2: Tone2, 3: Tone3, 4: Tone4, 5: Tone5,
    6: Tone6, 7: Tone7, 8: Tone8, 9: Tone9, 10: Tone10,
    11: Tone11, 12: Tone12, 13: Tone13,
  };
  
  return toneMap[toneNumber as keyof typeof toneMap] || null;
};

// Function to get tone meaning
export const getToneMeaning = (toneNumber: number) => {
  return TONE_MEANINGS[toneNumber as keyof typeof TONE_MEANINGS] || null;
};

// Function to get tone power
export const getTonePower = (toneNumber: number) => {
  return TONE_POWERS[toneNumber as keyof typeof TONE_POWERS] || null;
};