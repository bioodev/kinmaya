/**
 * @fileoverview Calendar Round calculations (52-year cycle)
 * @description Algorithms for the combined Tzolk'in and Haab calendar system
 */

import { CALENDAR_CYCLES, YEAR_BEARERS } from '../core/constants.js';
import { calculateTzolkin } from './tzolkin.js';
import { calculateHaab } from './haab.js';
import type {
  CalendarRoundDate,
  YearBearerInfo,
  TzolkinDate,
  HaabDate,
  NahualName,
  DateInput,
} from '../types/interfaces.js';
import { dateToMayaDays } from '../utils/converters.js';

/**
 * Calendar Round cycle length (18,980 days = 52 Haab years = 73 Tzolk'in cycles)
 */
const CALENDAR_ROUND_DAYS = CALENDAR_CYCLES.CALENDAR_ROUND_DAYS;

/**
 * Calculate Calendar Round date from days since GMT correlation
 * @param daysSinceCorrelation - Days since GMT correlation date
 * @returns Complete Calendar Round information
 */
export function calculateCalendarRound(daysSinceCorrelation: number): CalendarRoundDate {
  const tzolkin = calculateTzolkin(daysSinceCorrelation);
  const haab = calculateHaab(daysSinceCorrelation);
  
  // Position in the 18,980-day cycle
  const crPosition = ((daysSinceCorrelation % CALENDAR_ROUND_DAYS) + CALENDAR_ROUND_DAYS) % CALENDAR_ROUND_DAYS;
  
  const yearBearer = calculateYearBearer(daysSinceCorrelation);

  return {
    tzolkin,
    haab,
    dayInCycle: crPosition + 1,
    yearBearer,
  };
}

/**
 * Calculate the year bearer for a given date
 * @param daysSinceCorrelation - Days since correlation
 * @param yearBearerSet - Which year bearer set to use
 * @returns Year bearer information
 */
export function calculateYearBearer(
  daysSinceCorrelation: number,
  yearBearerSet: 'CLASSIC' | 'MODERN' = 'CLASSIC'
): YearBearerInfo {
  // Find the most recent 0 Pop (New Year's Day)
  const haab = calculateHaab(daysSinceCorrelation);
  
  // Calculate days since the last 0 Pop
  let daysSince0Pop: number;
  if (haab.monthIndex === 0 && haab.day === 0) {
    // Today is 0 Pop
    daysSince0Pop = 0;
  } else if (haab.monthIndex === 18) {
    // We're in Wayeb, so 0 Pop is coming soon
    daysSince0Pop = haab.dayInYear - 1;
  } else {
    // Regular month
    daysSince0Pop = haab.dayInYear - 1;
  }

  // Get the Tzolk'in date for 0 Pop
  const newYearDay = daysSinceCorrelation - daysSince0Pop;
  const newYearTzolkin = calculateTzolkin(newYearDay);

  // Get the appropriate year bearer set
  const yearBearers = YEAR_BEARERS[yearBearerSet] as readonly NahualName[];
  const isYearBearer = yearBearers.includes(newYearTzolkin.nahual);
  const yearBearerIndex = yearBearers.indexOf(newYearTzolkin.nahual);

  return {
    nahual: newYearTzolkin.nahual,
    tone: newYearTzolkin.tone,
    isYearBearer,
    yearBearerIndex: yearBearerIndex === -1 ? 0 : yearBearerIndex,
  };
}

/**
 * Find the next occurrence of a specific Calendar Round date
 * @param tzolkinTone - Desired Tzolk'in tone (1-13)
 * @param tzolkinNahual - Desired Tzolk'in nahual
 * @param haabDay - Desired Haab day (0-19 for regular months, 0-4 for Wayeb)
 * @param haabMonth - Desired Haab month name
 * @param startDays - Starting point in days since correlation
 * @returns Days since correlation for next occurrence
 */
export function findNextCalendarRoundDate(
  tzolkinTone: number,
  tzolkinNahual: NahualName,
  haabDay: number,
  haabMonth: string,
  startDays: number
): number {
  // Calendar Round dates repeat every 18,980 days
  // We need to check within one complete cycle
  
  for (let offset = 0; offset < CALENDAR_ROUND_DAYS; offset++) {
    const testDay = startDays + offset;
    const cr = calculateCalendarRound(testDay);
    
    if (cr.tzolkin.tone === tzolkinTone &&
        cr.tzolkin.nahual === tzolkinNahual &&
        cr.haab.day === haabDay &&
        cr.haab.month === haabMonth) {
      return testDay;
    }
  }

  throw new Error('Calendar Round date not found within one cycle');
}

/**
 * Find all occurrences of a Calendar Round date within a range
 * @param tzolkinTone - Tzolk'in tone
 * @param tzolkinNahual - Tzolk'in nahual
 * @param haabDay - Haab day
 * @param haabMonth - Haab month
 * @param startDays - Range start
 * @param endDays - Range end
 * @returns Array of days since correlation
 */
export function findCalendarRoundOccurrences(
  tzolkinTone: number,
  tzolkinNahual: NahualName,
  haabDay: number,
  haabMonth: string,
  startDays: number,
  endDays: number
): number[] {
  const occurrences: number[] = [];
  
  try {
    // Find first occurrence
    const firstOccurrence = findNextCalendarRoundDate(
      tzolkinTone, tzolkinNahual, haabDay, haabMonth, startDays
    );
    
    // Add all occurrences within range (every 18,980 days)
    for (let days = firstOccurrence; days <= endDays; days += CALENDAR_ROUND_DAYS) {
      occurrences.push(days);
    }
  } catch {
    // No occurrences found
  }
  
  return occurrences;
}

/**
 * Calculate how many days into the current Calendar Round cycle
 * @param daysSinceCorrelation - Days since correlation
 * @returns Position information
 */
export function getCalendarRoundPosition(daysSinceCorrelation: number): {
  dayInCycle: number;
  totalDays: number;
  cycleNumber: number;
  yearsInCycle: number;
  daysRemaining: number;
} {
  const position = ((daysSinceCorrelation % CALENDAR_ROUND_DAYS) + CALENDAR_ROUND_DAYS) % CALENDAR_ROUND_DAYS;
  const cycleNumber = Math.floor(daysSinceCorrelation / CALENDAR_ROUND_DAYS);
  const yearsInCycle = Math.floor(position / CALENDAR_CYCLES.HAAB_DAYS);
  const daysRemaining = CALENDAR_ROUND_DAYS - position;

  return {
    dayInCycle: position + 1,
    totalDays: CALENDAR_ROUND_DAYS,
    cycleNumber,
    yearsInCycle,
    daysRemaining,
  };
}

/**
 * Check if two Calendar Round dates are the same
 * @param cr1 - First Calendar Round date
 * @param cr2 - Second Calendar Round date
 * @returns True if they represent the same date
 */
export function areCalendarRoundDatesEqual(cr1: CalendarRoundDate, cr2: CalendarRoundDate): boolean {
  return (
    cr1.tzolkin.tone === cr2.tzolkin.tone &&
    cr1.tzolkin.nahual === cr2.tzolkin.nahual &&
    cr1.haab.day === cr2.haab.day &&
    cr1.haab.month === cr2.haab.month
  );
}

/**
 * Calculate the distance between two Calendar Round dates
 * @param cr1 - First Calendar Round date
 * @param cr2 - Second Calendar Round date
 * @returns Distance in days (can be negative)
 */
export function calculateCalendarRoundDistance(cr1: CalendarRoundDate, cr2: CalendarRoundDate): number {
  const pos1 = cr1.dayInCycle - 1; // Convert to 0-based
  const pos2 = cr2.dayInCycle - 1;
  
  let distance = pos2 - pos1;
  
  // Handle wrap-around for shortest distance
  if (distance > CALENDAR_ROUND_DAYS / 2) {
    distance -= CALENDAR_ROUND_DAYS;
  } else if (distance < -CALENDAR_ROUND_DAYS / 2) {
    distance += CALENDAR_ROUND_DAYS;
  }
  
  return distance;
}

/**
 * Get all possible year bearer combinations for a given set
 * @param yearBearerSet - Which year bearer set to use
 * @returns Array of all year bearer combinations
 */
export function getAllYearBearers(yearBearerSet: 'CLASSIC' | 'MODERN' = 'CLASSIC'): YearBearerInfo[] {
  const yearBearers = YEAR_BEARERS[yearBearerSet] as readonly NahualName[];
  const combinations: YearBearerInfo[] = [];

  for (const nahual of yearBearers) {
    for (let tone = 1; tone <= 13; tone++) {
      combinations.push({
        nahual: nahual,
        tone,
        isYearBearer: true,
        yearBearerIndex: yearBearers.indexOf(nahual),
      });
    }
  }

  return combinations;
}

/**
 * Validate if a Tzolk'in date can occur with a Haab date
 * @param tzolkin - Tzolk'in date
 * @param haab - Haab date
 * @returns True if the combination is valid
 */
export function validateCalendarRoundCombination(tzolkin: TzolkinDate, haab: HaabDate): boolean {
  // This is a complex calculation that requires checking if the mathematical
  // relationship between Tzolk'in and Haab positions is valid
  
  // For now, we'll use a simplified check
  // In reality, not all combinations are possible due to the mathematical
  // relationship between 260 and 365 day cycles
  
  return true; // TODO: Implement full validation
}

/**
 * Calculate Calendar Round from date input
 * @param input - Date input
 * @returns Calendar Round date
 */
export function calculateCalendarRoundFromDate(input: DateInput): CalendarRoundDate {
  const mayaDays = dateToMayaDays(input);
  return calculateCalendarRound(mayaDays);
}

/**
 * Format Calendar Round date as string
 * @param cr - Calendar Round date
 * @param style - Formatting style
 * @returns Formatted string
 */
export function formatCalendarRound(
  cr: CalendarRoundDate,
  style: 'short' | 'long' | 'traditional' = 'short'
): string {
  const tzolkinPart = `${cr.tzolkin.tone} ${cr.tzolkin.nahual}`;
  const haabPart = `${cr.haab.day} ${cr.haab.month}`;

  switch (style) {
    case 'short':
      return `${tzolkinPart} ${haabPart}`;
    
    case 'long':
      return `${cr.tzolkin.tone} ${cr.tzolkin.nahual}, ${cr.haab.day} ${cr.haab.month}`;
    
    case 'traditional':
      return `${tzolkinPart} - ${haabPart}`;
    
    default:
      return `${tzolkinPart} ${haabPart}`;
  }
}

/**
 * Get the year bearer cycle position
 * @param daysSinceCorrelation - Days since correlation
 * @returns Year bearer cycle information
 */
export function getYearBearerCycle(daysSinceCorrelation: number): {
  yearInCycle: number;
  yearBearer: YearBearerInfo;
  nextYearBearer: YearBearerInfo;
  daysToNewYear: number;
} {
  const haab = calculateHaab(daysSinceCorrelation);
  const daysToNewYear = haab.isWayeb ? 
    (5 - haab.day) : 
    (CALENDAR_CYCLES.HAAB_DAYS - haab.dayInYear);

  const currentYearBearer = calculateYearBearer(daysSinceCorrelation);
  const nextYearBearer = calculateYearBearer(daysSinceCorrelation + daysToNewYear);

  // Calculate which year we're in within the 52-year cycle
  const crPosition = getCalendarRoundPosition(daysSinceCorrelation);
  const yearInCycle = crPosition.yearsInCycle + 1;

  return {
    yearInCycle,
    yearBearer: currentYearBearer,
    nextYearBearer,
    daysToNewYear,
  };
}