/**
 * @fileoverview Long Count calendar calculations
 * @description Algorithms for the Maya Long Count system (vigesimal with tun exception)
 */

import { LONG_COUNT_MULTIPLIERS } from '../core/constants.js';
import type {
  LongCountDate,
  DistanceNumber,
  MayaPeriodName,
  DateInput,
} from '../types/interfaces.js';
import { dateToMayaDays } from '../utils/converters.js';

/**
 * Calculate Long Count date from days since GMT correlation
 * @param daysSinceCorrelation - Days since GMT correlation date
 * @returns Complete Long Count date information
 */
export function calculateLongCount(daysSinceCorrelation: number): LongCountDate {
  const coefficients = convertDaysToLongCount(daysSinceCorrelation);
  const formatted = formatLongCount(coefficients);

  return {
    coefficients,
    totalDays: daysSinceCorrelation,
    formatted,
    baktun: coefficients[4] ?? 0,
    katun: coefficients[3] ?? 0,
    tun: coefficients[2] ?? 0,
    winal: coefficients[1] ?? 0,
    kin: coefficients[0] ?? 0,
  };
}

/**
 * Convert days since correlation to Long Count coefficients
 * @param days - Days since GMT correlation
 * @returns Array of Long Count coefficients [k'in, winal, tun, k'atun, bak'tun, ...]
 */
export function convertDaysToLongCount(days: number): number[] {
  const coefficients: number[] = new Array(LONG_COUNT_MULTIPLIERS.length).fill(0);
  let remaining = Math.abs(days);
  const isNegative = days < 0;

  // Process from largest to smallest unit (reverse order)
  for (let i = LONG_COUNT_MULTIPLIERS.length - 1; i >= 0; i--) {
    const multiplier = LONG_COUNT_MULTIPLIERS[i];
    if (multiplier === undefined) continue;

    const coefficient = Math.floor(remaining / multiplier);
    coefficients[i] = coefficient;
    remaining = remaining % multiplier;
  }

  // Handle negative dates (before correlation)
  if (isNegative && days !== 0) {
    // Convert to negative representation
    return convertToNegativeLongCount(coefficients);
  }

  return coefficients;
}

/**
 * Convert positive Long Count to negative representation
 * @param positiveCoeffs - Positive coefficients
 * @returns Negative Long Count representation
 */
function convertToNegativeLongCount(positiveCoeffs: number[]): number[] {
  const result = [...positiveCoeffs];
  let borrow = 0;

  // Subtract from next higher period, carrying as needed
  for (let i = 0; i < result.length; i++) {
    if (result[i] !== undefined && result[i] > 0) {
      const limit = i === 2 ? 18 : 20; // tun has 18 winals, others are base 20
      result[i] = limit - result[i] - borrow;
      borrow = 1;
    } else {
      result[i] = (result[i] ?? 0) - borrow;
      borrow = result[i] < 0 ? 1 : 0;
      if (result[i] < 0) {
        const limit = i === 2 ? 18 : 20;
        result[i] += limit;
      }
    }
  }

  return result;
}

/**
 * Convert Long Count coefficients back to days
 * @param coefficients - Long Count coefficients
 * @returns Total days since correlation
 */
export function longCountToDays(coefficients: number[]): number {
  let totalDays = 0;

  for (let i = 0; i < coefficients.length && i < LONG_COUNT_MULTIPLIERS.length; i++) {
    const coeff = coefficients[i] ?? 0;
    const multiplier = LONG_COUNT_MULTIPLIERS[i] ?? 1;
    totalDays += coeff * multiplier;
  }

  return totalDays;
}

/**
 * Format Long Count as traditional Maya notation
 * @param coefficients - Long Count coefficients
 * @param style - Formatting style
 * @returns Formatted string
 */
export function formatLongCount(
  coefficients: number[],
  style: 'dots' | 'periods' | 'traditional' = 'dots'
): string {
  // Ensure we have at least 5 coefficients (standard Long Count)
  const standardCoeffs = [...coefficients];
  while (standardCoeffs.length < 5) {
    standardCoeffs.push(0);
  }

  // Take the most significant 5 periods for standard notation
  const [kin, winal, tun, katun, baktun] = standardCoeffs;

  switch (style) {
    case 'dots':
      return `${baktun}.${katun}.${tun}.${winal}.${kin}`;
    
    case 'periods':
      return `${baktun} bak'tun ${katun} k'atun ${tun} tun ${winal} winal ${kin} k'in`;
    
    case 'traditional':
      // Traditional Maya bar-and-dot notation would be represented textually
      return `${baktun}•${katun}•${tun}•${winal}•${kin}`;
    
    default:
      return `${baktun}.${katun}.${tun}.${winal}.${kin}`;
  }
}

/**
 * Parse Long Count string into coefficients
 * @param longCountString - String like "13.0.0.0.0" or "9.17.0.0.0"
 * @returns Array of coefficients
 */
export function parseLongCount(longCountString: string): number[] {
  const parts = longCountString.split(/[.\s•]+/).map(part => part.trim());
  const coefficients: number[] = [];

  // Parse in reverse order (bak'tun first in string, but k'in first in array)
  for (let i = parts.length - 1; i >= 0; i--) {
    const part = parts[i];
    if (part === undefined) continue;
    
    const num = parseInt(part, 10);
    if (isNaN(num)) {
      throw new Error(`Invalid Long Count component: ${part}`);
    }
    coefficients.push(num);
  }

  return coefficients;
}

/**
 * Add a distance number to a Long Count date
 * @param longCount - Base Long Count coefficients
 * @param distance - Distance to add (can be negative)
 * @returns New Long Count coefficients
 */
export function addDistanceToLongCount(longCount: number[], distance: number): number[] {
  const baseDays = longCountToDays(longCount);
  const newDays = baseDays + distance;
  return convertDaysToLongCount(newDays);
}

/**
 * Calculate distance between two Long Count dates
 * @param lc1 - First Long Count coefficients
 * @param lc2 - Second Long Count coefficients
 * @returns Distance number information
 */
export function calculateLongCountDistance(lc1: number[], lc2: number[]): DistanceNumber {
  const days1 = longCountToDays(lc1);
  const days2 = longCountToDays(lc2);
  const distance = days2 - days1;

  return {
    days: Math.abs(distance),
    longCount: convertDaysToLongCount(Math.abs(distance)),
    formatted: formatLongCount(convertDaysToLongCount(Math.abs(distance))),
    sign: distance >= 0 ? 1 : -1,
  };
}

/**
 * Validate Long Count coefficients
 * @param coefficients - Coefficients to validate
 * @returns True if valid
 */
export function validateLongCount(coefficients: number[]): boolean {
  if (!Array.isArray(coefficients) || coefficients.length === 0) {
    return false;
  }

  for (let i = 0; i < coefficients.length; i++) {
    const coeff = coefficients[i];
    if (coeff === undefined || !Number.isInteger(coeff) || coeff < 0) {
      return false;
    }

    // Validate ranges for each position
    if (i === 1 && coeff >= 20) return false; // winal: 0-19
    if (i === 2 && coeff >= 18) return false; // tun: 0-17 (special case)
    if (i === 3 && coeff >= 20) return false; // k'atun: 0-19
    if (i === 4 && coeff >= 13) return false; // bak'tun: 0-12 (for current era)
    if (i > 4 && coeff >= 20) return false;   // higher periods: 0-19
  }

  return true;
}

/**
 * Get the current bak'tun cycle
 * @param daysSinceCorrelation - Days since correlation
 * @returns Bak'tun number and cycle information
 */
export function getCurrentBaktun(daysSinceCorrelation: number): {
  baktun: number;
  isCurrentEra: boolean;
  dayInBaktun: number;
  daysRemaining: number;
} {
  const longCount = calculateLongCount(daysSinceCorrelation);
  const baktun = longCount.baktun;
  const dayInBaktun = daysSinceCorrelation % LONG_COUNT_MULTIPLIERS[4]!;
  const daysRemaining = LONG_COUNT_MULTIPLIERS[4]! - dayInBaktun;

  return {
    baktun,
    isCurrentEra: baktun === 13,
    dayInBaktun,
    daysRemaining,
  };
}

/**
 * Calculate Long Count from various date inputs
 * @param input - Date input
 * @returns Long Count date
 */
export function calculateLongCountFromDate(input: DateInput): LongCountDate {
  const mayaDays = dateToMayaDays(input);
  return calculateLongCount(mayaDays);
}

/**
 * Get period name from index
 * @param index - Period index (0=k'in, 1=winal, etc.)
 * @returns Period name
 */
export function getPeriodName(index: number): MayaPeriodName {
  const names: MayaPeriodName[] = [
    'kin', 'winal', 'tun', 'katun', 'baktun', 
    'piktun', 'kalabtun', 'kinchiltun', 'alautun'
  ];
  return names[index] ?? 'kin';
}

/**
 * Check if a Long Count represents a significant historical date
 * @param coefficients - Long Count coefficients
 * @returns Historical significance if any
 */
export function getHistoricalSignificance(coefficients: number[]): string | null {
  const [kin, winal, tun, katun, baktun] = coefficients;

  // 13.0.0.0.0 - End of 13th Bak'tun (December 21, 2012)
  if (baktun === 13 && katun === 0 && tun === 0 && winal === 0 && kin === 0) {
    return 'End of 13th Bak\'tun - December 21, 2012';
  }

  // 0.0.0.0.0 - Maya creation date
  if (baktun === 0 && katun === 0 && tun === 0 && winal === 0 && kin === 0) {
    return 'Maya creation date - August 11, 3114 BCE';
  }

  // 9.0.0.0.0 - Beginning of Classic Period
  if (baktun === 9 && katun === 0 && tun === 0 && winal === 0 && kin === 0) {
    return 'Beginning of Maya Classic Period - 435 CE';
  }

  return null;
}