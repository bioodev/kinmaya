/**
 * @fileoverview Dreamspell calculation engine
 * @description Implementation of José Argüelles' Dreamspell system (NOT authentic Maya calendar)
 * WARNING: This is a 1990 invention, not traditional Maya calendar
 */

import type {
  DreamspellKin,
  DreamspellOracle,
  DreamspellResult,
  DreamspellCalculationInput
} from '../types/dreamspell';
import {
  DREAMSPELL_SEALS,
  DREAMSPELL_REFERENCE_DATE,
  DREAMSPELL_REFERENCE_KIN,
  getDreamspellSeal,
  getDreamspellTone
} from './dreamspell-data';

/**
 * Calculate Dreamspell Kin from a date
 * WARNING: This is José Argüelles' invention, NOT authentic Maya calendar
 */
export function calculateDreamspellKin(date: Date): number {
  // Calculate days since Dreamspell reference date (July 26, 1987)
  const timeDiff = date.getTime() - DREAMSPELL_REFERENCE_DATE.getTime();
  const daysDiff = Math.floor(timeDiff / (1000 * 60 * 60 * 24));

  // Calculate Kin using Argüelles' formula
  // Note: This accounts for the "Day Out of Time" concept
  let adjustedDays = daysDiff;

  // Account for "Days Out of Time" (July 25 each year in Dreamspell)
  const yearsDiff = date.getFullYear() - DREAMSPELL_REFERENCE_DATE.getFullYear();
  if (yearsDiff > 0) {
    // Each year has one "Day Out of Time" that doesn't count in the 260-day cycle
    const daysOutOfTime = Math.floor(yearsDiff);
    if (date.getMonth() > 6 || (date.getMonth() === 6 && date.getDate() >= 25)) {
      adjustedDays -= daysOutOfTime;
    } else {
      adjustedDays -= (daysOutOfTime - 1);
    }
  }

  // Calculate Kin number (1-260)
  const kinNumber = ((DREAMSPELL_REFERENCE_KIN - 1 + adjustedDays) % 260) + 1;
  return kinNumber > 0 ? kinNumber : kinNumber + 260;
}

/**
 * Get Dreamspell seal and tone from Kin number
 */
export function getKinComponents(kinNumber: number): { sealId: number; toneId: number } {
  // Convert to 0-based for calculations
  const kinIndex = kinNumber - 1;

  // Calculate seal (1-20) and tone (1-13)
  const sealId = (kinIndex % 20) + 1;
  const toneId = (kinIndex % 13) + 1;

  return { sealId, toneId };
}

/**
 * Create DreamspellKin object from Kin number
 */
export function createDreamspellKin(kinNumber: number): DreamspellKin {
  const { sealId, toneId } = getKinComponents(kinNumber);
  const seal = getDreamspellSeal(sealId);
  const tone = getDreamspellTone(toneId);

  if (!seal || !tone) {
    throw new Error(`Invalid Dreamspell Kin number: ${kinNumber}`);
  }

  // Calculate wave and castle
  const waveNumber = Math.floor((kinNumber - 1) / 13) + 1;
  const castleNumber = Math.floor((waveNumber - 1) / 5) + 1;

  const waveNames = [
    "Dragón", "Mago", "Mano", "Sol", "Caminante del Cielo", // Castillo Rojo
    "Enlazador de Mundos", "Tormenta", "Humano", "Serpiente", "Espejo", // Castillo Blanco
    "Mono", "Semilla", "Tierra", "Perro", "Luna", // Castillo Azul
    "Guerrero", "Águila", "Estrella", "Noche", "Viento" // Castillo Amarillo
  ];

  const castleNames = ["Rojo del Este", "Blanco del Norte", "Azul del Oeste", "Amarillo del Sur"];

  return {
    number: kinNumber,
    seal,
    tone,
    description: `${tone.name} ${seal.name}`,
    wave: `Onda Encantada del ${waveNames[waveNumber - 1]}`,
    castle: `Castillo ${castleNames[castleNumber - 1]}`
  };
}

/**
 * Calculate Dreamspell Oracle (Guía, Análogo, Antípoda, Oculto)
 * WARNING: This is Argüelles' interpretation, not traditional Maya
 */
export function calculateDreamspellOracle(destinyKin: DreamspellKin): DreamspellOracle {
  const kinNumber = destinyKin.number;

  // Calculate oracle positions using Argüelles' formulas
  const guideKinNumber = calculateGuideKin(kinNumber);
  const analogKinNumber = calculateAnalogKin(kinNumber);
  const antipodeKinNumber = calculateAntipodeKin(kinNumber);
  const occultKinNumber = calculateOccultKin(kinNumber);

  return {
    destiny: destinyKin,
    guide: createDreamspellKin(guideKinNumber),
    analog: createDreamspellKin(analogKinNumber),
    antipode: createDreamspellKin(antipodeKinNumber),
    occult: createDreamspellKin(occultKinNumber)
  };
}

/**
 * Calculate Guide Kin (same tone, same color family)
 */
function calculateGuideKin(kinNumber: number): number {
  const { sealId, toneId } = getKinComponents(kinNumber);

  // Find same color seals
  const currentSeal = getDreamspellSeal(sealId)!;
  const sameColorSeals = DREAMSPELL_SEALS.filter(seal => seal.color === currentSeal.color);

  // Find the seal with same tone in same color family
  const guideIndex = (toneId - 1) % sameColorSeals.length;
  const guideSeal = sameColorSeals[guideIndex];

  // Convert back to Kin number
  return ((guideSeal.id - 1) * 13) + toneId;
}

/**
 * Calculate Analog Kin (support/ally)
 */
function calculateAnalogKin(kinNumber: number): number {
  const { sealId, toneId } = getKinComponents(kinNumber);

  // Analog is calculated using specific Dreamspell formula
  const analogSealId = ((sealId + 9) % 20) + 1;
  return ((analogSealId - 1) * 13) + toneId;
}

/**
 * Calculate Antipode Kin (challenge/opposite)
 */
function calculateAntipodeKin(kinNumber: number): number {
  const { sealId, toneId } = getKinComponents(kinNumber);

  // Antipode is exactly opposite (add 10 to seal)
  const antipodeSealId = ((sealId + 9) % 20) + 1;
  return ((antipodeSealId - 1) * 13) + toneId;
}

/**
 * Calculate Occult Kin (hidden/occult power)
 */
function calculateOccultKin(kinNumber: number): number {
  // Occult partner formula: 261 - kinNumber
  const occultNumber = 261 - kinNumber;
  return occultNumber > 0 ? occultNumber : occultNumber + 260;
}

/**
 * Generate Dreamspell interpretation text
 */
export function generateDreamspellInterpretation(result: DreamspellKin): {
  general: string;
  seal: string;
  tone: string;
  wave: string;
  oracle: string;
} {
  return {
    general: `Tu Kin Dreamspell es ${result.description}. Número de Kin: ${result.number}.
              IMPORTANTE: Este sistema fue inventado por José Argüelles en 1990 y NO es el calendario maya auténtico.`,

    seal: `Tu sello es ${result.seal.name} (${result.seal.meaning}): ${result.seal.description}.
           Color: ${result.seal.color}. Elemento: ${result.seal.element || 'N/A'}.
           Arquetipo: ${result.seal.archetype || 'N/A'}.`,

    tone: `Tu tono es ${result.tone.name} (${result.tone.meaning}): ${result.tone.description}.
           Función: ${result.tone.function}. Pregunta clave: ${result.tone.question}`,

    wave: `Perteneces a la ${result.wave}. Este es tu contexto de propósito de vida según el sistema Dreamspell.`,

    oracle: `Tu oráculo incluye poderes de apoyo, desafío, guía y oculto que trabajan contigo en tu "viaje galáctico" según las interpretaciones de Argüelles.`
  };
}

/**
 * Main calculation function for Dreamspell
 * WARNING: This is NOT authentic Maya calendar
 */
export function calculateDreamspell(input: DreamspellCalculationInput): DreamspellResult {
  // Calculate Kin number
  const kinNumber = calculateDreamspellKin(input.birthDate);

  // Create Kin object
  const kin = createDreamspellKin(kinNumber);

  // Calculate Oracle if requested
  const oracle = input.includeOracle !== false ? calculateDreamspellOracle(kin) : {
    destiny: kin,
    guide: kin,
    analog: kin,
    antipode: kin,
    occult: kin
  };

  // Generate interpretation if requested
  const interpretation = input.includeInterpretation !== false ?
    generateDreamspellInterpretation(kin) : {
      general: '',
      seal: '',
      tone: '',
      wave: '',
      oracle: ''
    };

  // Create wave and castle info
  const waveNumber = Math.floor((kinNumber - 1) / 13) + 1;
  const castleNumber = Math.floor((waveNumber - 1) / 5) + 1;

  const wave = {
    number: waveNumber,
    leadingSeal: kin.seal,
    name: kin.wave,
    purpose: `Propósito de la ${kin.wave}`,
    kinsInWave: Array.from({ length: 13 }, (_, i) => ((waveNumber - 1) * 13) + i + 1)
  };

  const castle = {
    number: castleNumber,
    name: kin.castle,
    color: ['rojo', 'blanco', 'azul', 'amarillo'][castleNumber - 1] as any,
    theme: `Tema del ${kin.castle}`,
    waves: [wave, wave, wave, wave, wave] // Simplified
  };

  return {
    kin,
    oracle,
    wave,
    castle,
    birthDate: input.birthDate,
    interpretation
  };
}

/**
 * Compare Dreamspell result with authentic Maya calendar
 */
export async function compareDreamspellWithMaya(
  dreamspellResult: DreamspellResult,
  mayaEngine: any
): Promise<DreamspellResult> {
  try {
    const mayaResult = mayaEngine.calculateMayaDate(dreamspellResult.birthDate);
    const mayaDate = mayaResult.result;

    const comparison = {
      mayaTzolkin: `${mayaDate.tzolkin.tone} ${mayaDate.tzolkin.nahual}`,
      mayaHaab: `${mayaDate.haab.day} ${mayaDate.haab.month}`,
      difference: `El calendario maya auténtico muestra ${mayaDate.tzolkin.tone} ${mayaDate.tzolkin.nahual} y ${mayaDate.haab.day} ${mayaDate.haab.month}, mientras que Dreamspell muestra Kin ${dreamspellResult.kin.number} (${dreamspellResult.kin.description}). Estas son calculaciones completamente diferentes porque Dreamspell usa un sistema inventado en 1990.`
    };

    return {
      ...dreamspellResult,
      mayaComparison: comparison
    };
  } catch (error) {
    console.error('Error comparing with Maya calendar:', error);
    return dreamspellResult;
  }
}