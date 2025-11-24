/**
 * @fileoverview Lords of the Night (G-Series) calculations
 * @description Algorithms for the 9-day cycle of Maya Lords of the Night
 */

import { CALENDAR_CYCLES, LORDS_OF_NIGHT_NAMES } from '../core/constants.js';
import type {
  LordOfNightDate,
  LordOfNightName,
  DateInput,
} from '../types/interfaces.js';
import { dateToMayaDays } from '../utils/converters.js';

/**
 * Traditional deity names associated with each Lord of the Night
 * Note: Many G-designations don't have confirmed traditional names
 */
const TRADITIONAL_DEITY_NAMES: Record<LordOfNightName, string | undefined> = {
  'G1': 'Akbal Na', // Lord of the Night/Darkness
  'G2': undefined,
  'G3': undefined,
  'G4': 'Itzamná', // Sky God
  'G5': undefined,
  'G6': undefined,
  'G7': 'Jaguar God',
  'G8': undefined,
  'G9': 'Bolon Yookte K\'uh', // God of Nine Levels/Underworld
};

/**
 * Associated domains/aspects for each Lord of the Night
 */
const LORD_DOMAINS: Record<LordOfNightName, string[]> = {
  'G1': ['Darkness', 'Night', 'Underworld entrance'],
  'G2': ['Death', 'Sacrifice', 'Blood'],
  'G3': ['Water', 'Rain', 'Fertility'],
  'G4': ['Sky', 'Creation', 'Writing'],
  'G5': ['Sun', 'Maize', 'Life force'],
  'G6': ['Moon', 'Weaving', 'Time'],
  'G7': ['War', 'Hunting', 'Strength'],
  'G8': ['Trade', 'Merchants', 'Crossroads'],
  'G9': ['Underworld', 'Ancestors', 'Deep time'],
};

/**
 * Calculate Lord of the Night from days since GMT correlation
 * @param daysSinceCorrelation - Days since GMT correlation date
 * @returns Complete Lord of the Night information
 */
export function calculateLordOfNight(daysSinceCorrelation: number): LordOfNightDate {
  // The Lords of Night follow a 9-day cycle
  // Day 0 (4 Ajaw 8 Kumk'u) = G9 according to Maya inscriptions
  
  const lordPosition = ((daysSinceCorrelation % CALENDAR_CYCLES.LORDS_OF_NIGHT) + 
                       CALENDAR_CYCLES.LORDS_OF_NIGHT) % CALENDAR_CYCLES.LORDS_OF_NIGHT;
  
  // Adjust so that day 0 = G9 (correlation date is ruled by G9)
  const adjustedPosition = (lordPosition + 8) % CALENDAR_CYCLES.LORDS_OF_NIGHT;
  const gNumber = adjustedPosition + 1;
  const name = LORDS_OF_NIGHT_NAMES[adjustedPosition] as LordOfNightName;
  const deityName = TRADITIONAL_DEITY_NAMES[name];

  return {
    gNumber,
    name,
    dayInCycle: adjustedPosition + 1,
    deityName,
  };
}

/**
 * Find the next occurrence of a specific Lord of the Night
 * @param gNumber - Desired G number (1-9)
 * @param startDays - Starting point in days since correlation
 * @returns Days since correlation for next occurrence
 */
export function findNextLordOfNight(gNumber: number, startDays: number): number {
  if (gNumber < 1 || gNumber > 9) {
    throw new Error(`Invalid G number: ${gNumber}. Must be between 1 and 9.`);
  }

  for (let offset = 0; offset < CALENDAR_CYCLES.LORDS_OF_NIGHT; offset++) {
    const testDay = startDays + offset;
    const lord = calculateLordOfNight(testDay);
    
    if (lord.gNumber === gNumber) {
      return testDay;
    }
  }

  // This should never happen mathematically
  throw new Error(`Failed to find G${gNumber} within one cycle`);
}

/**
 * Find all occurrences of a Lord of the Night within a range
 * @param gNumber - G number to find
 * @param startDays - Range start in days since correlation
 * @param endDays - Range end in days since correlation
 * @returns Array of days since correlation for all occurrences
 */
export function findLordOfNightOccurrences(
  gNumber: number,
  startDays: number,
  endDays: number
): number[] {
  const occurrences: number[] = [];
  
  // Find first occurrence at or after start
  const firstOccurrence = findNextLordOfNight(gNumber, startDays);
  
  // Add all occurrences within the range (every 9 days)
  for (let days = firstOccurrence; days <= endDays; days += CALENDAR_CYCLES.LORDS_OF_NIGHT) {
    occurrences.push(days);
  }
  
  return occurrences;
}

/**
 * Get the domains/aspects associated with a Lord of the Night
 * @param gNumber - G number (1-9)
 * @returns Array of associated domains
 */
export function getLordDomains(gNumber: number): string[] {
  if (gNumber < 1 || gNumber > 9) {
    throw new Error(`Invalid G number: ${gNumber}. Must be between 1 and 9.`);
  }

  const name = LORDS_OF_NIGHT_NAMES[gNumber - 1] as LordOfNightName;
  return LORD_DOMAINS[name] ?? [];
}

/**
 * Get the traditional deity name for a Lord of the Night
 * @param gNumber - G number (1-9)
 * @returns Traditional deity name if known, undefined otherwise
 */
export function getLordDeityName(gNumber: number): string | undefined {
  if (gNumber < 1 || gNumber > 9) {
    throw new Error(`Invalid G number: ${gNumber}. Must be between 1 and 9.`);
  }

  const name = LORDS_OF_NIGHT_NAMES[gNumber - 1] as LordOfNightName;
  return TRADITIONAL_DEITY_NAMES[name];
}

/**
 * Calculate Lord of the Night sequence for a range of days
 * @param startDays - Starting day
 * @param numDays - Number of days to calculate
 * @returns Array of Lord of the Night data
 */
export function getLordSequence(startDays: number, numDays: number): LordOfNightDate[] {
  const sequence: LordOfNightDate[] = [];
  
  for (let i = 0; i < numDays; i++) {
    const lord = calculateLordOfNight(startDays + i);
    sequence.push(lord);
  }
  
  return sequence;
}

/**
 * Validate if Lords of Night calculations are correct
 * @returns True if validation passes
 */
export function validateLordsOfNight(): boolean {
  // Day 0 should be G9 according to Maya inscriptions
  const day0Lord = calculateLordOfNight(0);
  if (day0Lord.gNumber !== 9) {
    return false;
  }

  // Check that the cycle repeats correctly
  for (let i = 0; i < CALENDAR_CYCLES.LORDS_OF_NIGHT; i++) {
    const lord1 = calculateLordOfNight(i);
    const lord2 = calculateLordOfNight(i + CALENDAR_CYCLES.LORDS_OF_NIGHT);
    
    if (lord1.gNumber !== lord2.gNumber) {
      return false;
    }
  }

  // Check that all 9 lords appear in sequence
  const sequence = getLordSequence(0, 9);
  const gNumbers = sequence.map(lord => lord.gNumber).sort();
  const expectedNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  
  return JSON.stringify(gNumbers) === JSON.stringify(expectedNumbers);
}

/**
 * Get cultural significance of a Lord of the Night
 * @param gNumber - G number (1-9)
 * @returns Cultural and ceremonial information
 */
export function getLordSignificance(gNumber: number): {
  gNumber: number;
  name: LordOfNightName;
  deityName?: string;
  domains: string[];
  ceremonialUse: string[];
  astronomicalAssociation?: string;
} {
  if (gNumber < 1 || gNumber > 9) {
    throw new Error(`Invalid G number: ${gNumber}. Must be between 1 and 9.`);
  }

  const name = LORDS_OF_NIGHT_NAMES[gNumber - 1] as LordOfNightName;
  const deityName = TRADITIONAL_DEITY_NAMES[name];
  const domains = LORD_DOMAINS[name] ?? [];

  // Ceremonial uses based on traditional Maya practices
  const ceremonialUse: string[] = [];
  if (gNumber === 1) ceremonialUse.push('Night ceremonies', 'Dream work');
  if (gNumber === 4) ceremonialUse.push('Writing ceremonies', 'Calendar rituals');
  if (gNumber === 7) ceremonialUse.push('Warrior rituals', 'Hunting ceremonies');
  if (gNumber === 9) ceremonialUse.push('Ancestor veneration', 'Underworld journeys');

  // Astronomical associations
  let astronomicalAssociation: string | undefined;
  if (gNumber === 4) astronomicalAssociation = 'Venus as morning star';
  if (gNumber === 6) astronomicalAssociation = 'Moon phases';
  if (gNumber === 9) astronomicalAssociation = 'Underworld passage of sun';

  return {
    gNumber,
    name,
    deityName,
    domains,
    ceremonialUse,
    astronomicalAssociation,
  };
}

/**
 * Calculate Lord of the Night from date input
 * @param input - Date input
 * @returns Lord of the Night date
 */
export function calculateLordOfNightFromDate(input: DateInput): LordOfNightDate {
  const mayaDays = dateToMayaDays(input);
  return calculateLordOfNight(mayaDays);
}

/**
 * Get the current cycle position information
 * @param daysSinceCorrelation - Days since correlation
 * @returns Cycle position data
 */
export function getLordCycleInfo(daysSinceCorrelation: number): {
  currentLord: LordOfNightDate;
  dayInCycle: number;
  daysUntilNext: number;
  nextLord: LordOfNightDate;
  cycleNumber: number;
} {
  const currentLord = calculateLordOfNight(daysSinceCorrelation);
  const nextLord = calculateLordOfNight(daysSinceCorrelation + 1);
  const cycleNumber = Math.floor(daysSinceCorrelation / CALENDAR_CYCLES.LORDS_OF_NIGHT);
  
  return {
    currentLord,
    dayInCycle: currentLord.dayInCycle,
    daysUntilNext: 1, // Always 1 day until next lord
    nextLord,
    cycleNumber,
  };
}

/**
 * Format Lord of the Night as string
 * @param lord - Lord of the Night data
 * @param includeDeity - Whether to include deity name if known
 * @returns Formatted string
 */
export function formatLordOfNight(lord: LordOfNightDate, includeDeity: boolean = false): string {
  let result = lord.name;
  
  if (includeDeity && lord.deityName) {
    result += ` (${lord.deityName})`;
  }
  
  return result;
}