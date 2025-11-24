/**
 * @fileoverview Dreamspell types and interfaces
 * @description TypeScript definitions for Dreamspell system (NOT authentic Maya calendar)
 * WARNING: This is José Argüelles' 1990 invention, not traditional Maya calendar
 */

export type DreamspellColor = 'rojo' | 'blanco' | 'azul' | 'amarillo';

export interface DreamspellSeal {
  id: number; // 1-20
  name: string;
  originalName: string; // English name from Argüelles
  color: DreamspellColor;
  meaning: string;
  description: string;
  element?: string;
  archetype?: string;
}

export interface DreamspellTone {
  id: number; // 1-13
  name: string;
  originalName: string; // English name from Argüelles
  meaning: string;
  description: string;
  function: string;
  question: string;
}

export interface DreamspellKin {
  number: number; // 1-260
  seal: DreamspellSeal;
  tone: DreamspellTone;
  description: string;
  wave: string; // Onda encantada
  castle: string; // Castillo
}

export interface DreamspellOracle {
  destiny: DreamspellKin; // Kin de destino (mismo)
  guide: DreamspellKin; // Kin guía
  analog: DreamspellKin; // Kin análogo/apoyo
  antipode: DreamspellKin; // Kin antípoda/desafío
  occult: DreamspellKin; // Kin oculto
}

export interface DreamspellWave {
  number: number; // 1-20
  leadingSeal: DreamspellSeal;
  name: string;
  purpose: string;
  kinsInWave: number[]; // 13 kins
}

export interface DreamspellCastle {
  number: number; // 1-4
  name: string;
  color: DreamspellColor;
  theme: string;
  waves: DreamspellWave[]; // 5 waves
}

export interface DreamspellResult {
  kin: DreamspellKin;
  oracle: DreamspellOracle;
  wave: DreamspellWave;
  castle: DreamspellCastle;
  birthDate: Date;
  interpretation: {
    general: string;
    seal: string;
    tone: string;
    wave: string;
    oracle: string;
  };
  // Educational comparison with authentic Maya
  mayaComparison?: {
    mayaTzolkin: string;
    mayaHaab: string;
    difference: string;
  };
}

export interface DreamspellCalculationInput {
  birthDate: Date;
  includeOracle?: boolean;
  includeInterpretation?: boolean;
  compareMaya?: boolean;
}

// Educational content types
export interface DreamspellCriticism {
  category: 'academic' | 'cultural' | 'technical';
  title: string;
  description: string;
  source?: string;
}

export interface DreamspellEducation {
  warnings: string[];
  history: {
    creator: string;
    year: number;
    context: string;
    inspiration: string;
  };
  differences: {
    aspect: string;
    maya: string;
    dreamspell: string;
    impact: string;
  }[];
  criticisms: DreamspellCriticism[];
  authenticity: {
    isAuthentic: false;
    reasons: string[];
    culturalImpact: string;
  };
}