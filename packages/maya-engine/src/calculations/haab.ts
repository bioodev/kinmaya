/**
 * @fileoverview Haab calendar calculations
 * @description Algorithms for the 365-day Maya solar calendar
 */

import {
  CALENDAR_CYCLES,
  HAAB_MONTH_NAMES,
} from '../core/constants.js';
import type {
  HaabDate,
  HaabMonthName,
} from '../types/interfaces.js';

/**
 * Calculate Haab date from days since GMT correlation
 * @param daysSinceCorrelation - Days since GMT correlation date
 * @returns Complete Haab date information
 */
export function calculateHaab(daysSinceCorrelation: number): HaabDate {
  // Ensure positive position in cycle
  const haabPosition = ((daysSinceCorrelation % CALENDAR_CYCLES.HAAB_DAYS) + 
                       CALENDAR_CYCLES.HAAB_DAYS) % CALENDAR_CYCLES.HAAB_DAYS;

  // Day 0 = 8 Kumku (correlation date), need to adjust accordingly
  // Kumku is month index 17, day 8
  let adjustedPosition = (haabPosition + 8 + (17 * CALENDAR_CYCLES.HAAB_MONTH_DAYS)) % CALENDAR_CYCLES.HAAB_DAYS;

  let monthIndex: number;
  let day: number;

  if (adjustedPosition < CALENDAR_CYCLES.HAAB_MONTHS * CALENDAR_CYCLES.HAAB_MONTH_DAYS) {
    // Regular months (0-17)
    monthIndex = Math.floor(adjustedPosition / CALENDAR_CYCLES.HAAB_MONTH_DAYS);
    day = adjustedPosition % CALENDAR_CYCLES.HAAB_MONTH_DAYS;
  } else {
    // Wayeb period (month 18)
    monthIndex = 18;
    day = adjustedPosition - (CALENDAR_CYCLES.HAAB_MONTHS * CALENDAR_CYCLES.HAAB_MONTH_DAYS);
  }

  const month = HAAB_MONTH_NAMES[monthIndex] as HaabMonthName;
  const isWayeb = monthIndex === 18;

  return {
    day,
    month,
    monthIndex,
    isWayeb,
    dayInYear: haabPosition + 1,
  };
}

/**
 * Calculate Haab position from month and day
 * @param day - Day in month (0-19 for regular months, 0-4 for Wayeb)
 * @param month - Haab month name
 * @returns Position in 365-day cycle (0-364)
 */
export function calculateHaabPosition(day: number, month: HaabMonthName): number {
  const monthIndex = HAAB_MONTH_NAMES.indexOf(month);
  
  if (monthIndex === -1) {
    throw new Error(`Invalid Haab month: ${month}`);
  }

  // Validate day range
  if (monthIndex === 18) { // Wayeb
    if (day < 0 || day > 4) {
      throw new Error(`Invalid Wayeb day: ${day}. Must be between 0 and 4.`);
    }
  } else {
    if (day < 0 || day > 19) {
      throw new Error(`Invalid day: ${day}. Must be between 0 and 19 for regular months.`);
    }
  }

  if (monthIndex < 18) {
    return monthIndex * CALENDAR_CYCLES.HAAB_MONTH_DAYS + day;
  } else {
    // Wayeb period
    return CALENDAR_CYCLES.HAAB_MONTHS * CALENDAR_CYCLES.HAAB_MONTH_DAYS + day;
  }
}

/**
 * Find the next occurrence of a specific Haab date
 * @param day - Desired day in month
 * @param month - Desired month
 * @param startDays - Starting point in days since correlation
 * @returns Days since correlation for next occurrence
 */
export function findNextHaabDate(
  day: number,
  month: HaabMonthName,
  startDays: number
): number {
  const targetPosition = calculateHaabPosition(day, month);
  
  // Find the next occurrence at or after startDays
  const currentHaabPosition = ((startDays % CALENDAR_CYCLES.HAAB_DAYS) + 
                              CALENDAR_CYCLES.HAAB_DAYS) % CALENDAR_CYCLES.HAAB_DAYS;
  
  let daysToAdd: number;
  if (targetPosition >= currentHaabPosition) {
    daysToAdd = targetPosition - currentHaabPosition;
  } else {
    daysToAdd = CALENDAR_CYCLES.HAAB_DAYS - currentHaabPosition + targetPosition;
  }
  
  return startDays + daysToAdd;
}

/**
 * Find all occurrences of a specific Haab date within a range
 * @param day - Desired day in month
 * @param month - Desired month
 * @param startDays - Range start in days since correlation
 * @param endDays - Range end in days since correlation
 * @returns Array of days since correlation for all occurrences
 */
export function findHaabOccurrences(
  day: number,
  month: HaabMonthName,
  startDays: number,
  endDays: number
): number[] {
  const occurrences: number[] = [];
  
  // Find first occurrence at or after start
  const firstOccurrence = findNextHaabDate(day, month, startDays);
  
  // Add all occurrences within the range (every 365 days)
  for (let days = firstOccurrence; days <= endDays; days += CALENDAR_CYCLES.HAAB_DAYS) {
    occurrences.push(days);
  }
  
  return occurrences;
}

/**
 * Get the Haab date for today
 * @returns Today's Haab date
 */
export function getTodayHaab(): HaabDate {
  const today = new Date();
  const jdn = Math.floor(today.getTime() / (1000 * 60 * 60 * 24)) + 2440588; // Convert to JDN
  const daysSinceCorrelation = jdn - 584283; // GMT correlation
  return calculateHaab(daysSinceCorrelation);
}

/**
 * Validate Haab date parameters
 * @param day - Day to validate
 * @param month - Month to validate
 * @returns True if valid combination
 */
export function validateHaabDate(day: number, month: HaabMonthName): boolean {
  const monthIndex = HAAB_MONTH_NAMES.indexOf(month);
  
  if (monthIndex === -1) {
    return false;
  }

  if (!Number.isInteger(day) || day < 0) {
    return false;
  }

  if (monthIndex === 18) { // Wayeb
    return day <= 4;
  } else {
    return day <= 19;
  }
}

/**
 * Calculate the year bearer for a given Haab year
 * @param daysSinceCorrelation - Reference day
 * @returns Information about the year bearer
 */
export function calculateHaabYearBearer(daysSinceCorrelation: number): {
  nahual: string;
  tone: number;
  isYearBearer: boolean;
} {
  // Find the 0 Pop (New Year) for this Haab year
  const haabDate = calculateHaab(daysSinceCorrelation);
  const daysTo0Pop = haabDate.dayInYear - 1; // Days since 0 Pop
  const newYearDays = daysSinceCorrelation - daysTo0Pop;
  
  // Import tzolkin calculation to get the day sign for 0 Pop
  // This would be circular import, so we'll calculate directly
  const tzolkinPosition = ((newYearDays % 260) + 260) % 260;
  const tone = ((tzolkinPosition + 4 - 1) % 13) + 1;
  const nahualIndex = (tzolkinPosition + 19) % 20;
  
  // Classic Maya year bearers: Ik, Manik, Eb, Kaban (indices 1, 6, 11, 16)
  const yearBearerIndices = [1, 6, 11, 16];
  const isYearBearer = yearBearerIndices.includes(nahualIndex);
  
  const nahualNames = [
    'IMIX', 'IK', 'AKBAL', 'KAN', 'CHICCHAN', 'KIMI', 'MANIK', 'LAMAT',
    'MULUC', 'OK', 'CHUEN', 'EB', 'BEN', 'IX', 'MEN', 'KIB',
    'KABAN', 'ETZNAB', 'KAWAK', 'AJAW'
  ];
  
  return {
    nahual: nahualNames[nahualIndex] ?? 'UNKNOWN',
    tone,
    isYearBearer,
  };
}

/**
 * Get all days in a specific Haab month
 * @param month - Haab month name
 * @returns Array of valid day numbers for the month
 */
export function getHaabMonthDays(month: HaabMonthName): number[] {
  const monthIndex = HAAB_MONTH_NAMES.indexOf(month);
  
  if (monthIndex === -1) {
    throw new Error(`Invalid Haab month: ${month}`);
  }

  const maxDay = monthIndex === 18 ? 4 : 19; // Wayeb has 5 days (0-4), regular months have 20 days (0-19)
  return Array.from({ length: maxDay + 1 }, (_, i) => i);
}

/**
 * Calculate the season associated with a Haab month
 * @param month - Haab month name
 * @returns Season name
 */
export function getHaabSeason(month: HaabMonthName): string {
  const monthIndex = HAAB_MONTH_NAMES.indexOf(month);
  
  if (monthIndex === -1) {
    throw new Error(`Invalid Haab month: ${month}`);
  }

  // Approximate seasonal associations (varies by region)
  if (monthIndex >= 0 && monthIndex <= 4) {
    return 'Dry Season';
  } else if (monthIndex >= 5 && monthIndex <= 12) {
    return 'Rainy Season';
  } else if (monthIndex >= 13 && monthIndex <= 17) {
    return 'Harvest Season';
  } else {
    return 'Transition Period'; // Wayeb
  }
}

/**
 * Get Haab information by day number (1-365)
 * @param dayNumber - Day in year (1-365)
 * @returns Haab date information
 */
export function getHaabByDayNumber(dayNumber: number): HaabDate {
  if (dayNumber < 1 || dayNumber > CALENDAR_CYCLES.HAAB_DAYS) {
    throw new Error(`Invalid day number: ${dayNumber}. Must be between 1 and 365.`);
  }

  return calculateHaab(dayNumber - 1);
}

/**
 * Check if a Haab date falls within Wayeb
 * @param day - Day in month
 * @param month - Month name
 * @returns True if date is in Wayeb period
 */
export function isWayebDate(_day: number, month: HaabMonthName): boolean {
  return month === 'WAYEB';
}

/**
 * Calculate drift of Haab calendar relative to tropical year
 * @param years - Number of Haab years
 * @returns Drift in days
 */
export function calculateHaabDrift(years: number): number {
  const tropicalYear = 365.2422; // Mean tropical year in days
  const haabYear = 365; // Haab year length
  
  return years * (tropicalYear - haabYear);
}