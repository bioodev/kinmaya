/**
 * @fileoverview Core conversion utilities for Maya calendar
 * @description Fundamental conversion functions between different date systems
 */

import { GMT_CORRELATION } from '../core/constants.js';
import type { DateInput, ValidationResult } from '../types/interfaces.js';

/**
 * Convert various date inputs to a normalized Date object
 * @param input - Date, string, or number (timestamp/JDN)
 * @returns Normalized Date object
 * @throws {Error} If input is invalid
 */
export function normalizeDate(input: DateInput): Date {
  if (input instanceof Date) {
    if (isNaN(input.getTime())) {
      throw new Error('Invalid Date object');
    }
    return new Date(input);
  }

  if (typeof input === 'string') {
    const date = new Date(input);
    if (isNaN(date.getTime())) {
      throw new Error(`Invalid date string: ${input}`);
    }
    return date;
  }

  if (typeof input === 'number') {
    // Distinguish between timestamps and Julian Day Numbers
    // Timestamps are much larger (milliseconds since 1970)
    // JDN are typically in the range 1,000,000 to 3,000,000 for historical dates
    if (input > 10000000) {
      // Treat as timestamp (milliseconds since epoch)
      const date = new Date(input);
      if (isNaN(date.getTime())) {
        throw new Error(`Invalid timestamp: ${input}`);
      }
      return date;
    } else if (input > 1000000) {
      // Treat as Julian Day Number
      return julianDayToDate(input);
    } else {
      // Small numbers could be either - assume timestamp for now
      const date = new Date(input);
      if (isNaN(date.getTime())) {
        throw new Error(`Invalid number input: ${input}`);
      }
      return date;
    }
  }

  throw new Error(`Unsupported date input type: ${typeof input}`);
}

/**
 * Convert Gregorian date to Julian Day Number
 * @param date - Gregorian date
 * @returns Julian Day Number
 */
export function dateToJulianDay(date: Date): number {
  const year = date.getFullYear();
  const month = date.getMonth() + 1; // JavaScript months are 0-indexed
  const day = date.getDate();

  return gregorianToJulianDay(year, month, day);
}

/**
 * Convert year, month, day to Julian Day Number using Fliegel-van Flandern algorithm
 * @param year - Full year (e.g., 2024, -3113 for 3114 BCE)
 * @param month - Month (1-12)
 * @param day - Day of month (1-31)
 * @returns Julian Day Number
 */
export function gregorianToJulianDay(year: number, month: number, day: number): number {
  // Fliegel-van Flandern algorithm for Gregorian calendar
  // Works for proleptic Gregorian calendar and astronomical year numbering

  let a = Math.floor((14 - month) / 12);
  let y = year + 4800 - a;
  let m = month + 12 * a - 3;

  // Gregorian calendar adjustment
  let jdn = day + Math.floor((153 * m + 2) / 5) + 365 * y + Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400) - 32045;

  return jdn;
}

/**
 * Convert Julian Day Number to Gregorian date
 * @param jdn - Julian Day Number
 * @returns Date object
 */
export function julianDayToDate(jdn: number): Date {
  const [year, month, day] = julianDayToGregorian(jdn);
  return new Date(year, month - 1, day); // JavaScript months are 0-indexed
}

/**
 * Convert Julian Day Number to year, month, day
 * @param jdn - Julian Day Number
 * @returns [year, month, day] tuple
 */
export function julianDayToGregorian(jdn: number): [number, number, number] {
  const a = jdn + 32044;
  const b = Math.floor((4 * a + 3) / 146097);
  const c = a - Math.floor((146097 * b) / 4);
  const d = Math.floor((4 * c + 3) / 1461);
  const e = c - Math.floor((1461 * d) / 4);
  const m = Math.floor((5 * e + 2) / 153);

  const day = e - Math.floor((153 * m + 2) / 5) + 1;
  const month = m + 3 - 12 * Math.floor(m / 10);
  const year = 100 * b + d - 4800 + Math.floor(m / 10);

  return [year, month, day];
}

/**
 * Convert Julian Day Number to days since GMT correlation
 * @param jdn - Julian Day Number
 * @returns Days since GMT correlation (can be negative)
 */
export function julianDayToDaysSinceCorrelation(jdn: number): number {
  return jdn - GMT_CORRELATION;
}

/**
 * Convert days since GMT correlation to Julian Day Number
 * @param days - Days since GMT correlation
 * @returns Julian Day Number
 */
export function daysSinceCorrelationToJulianDay(days: number): number {
  return days + GMT_CORRELATION;
}

/**
 * Convert date to days since GMT correlation
 * @param date - Input date
 * @returns Days since GMT correlation
 */
export function dateToMayaDays(date: DateInput): number {
  const normalizedDate = normalizeDate(date);
  const jdn = dateToJulianDay(normalizedDate);
  return julianDayToDaysSinceCorrelation(jdn);
}

/**
 * Convert days since GMT correlation to date
 * @param days - Days since GMT correlation
 * @returns Date object
 */
export function mayaDaysToDate(days: number): Date {
  const jdn = daysSinceCorrelationToJulianDay(days);
  return julianDayToDate(jdn);
}

/**
 * Validate if a date is within reasonable Maya calendar range
 * @param date - Date to validate
 * @returns Validation result
 */
export function validateMayaDateRange(date: Date): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  // Check for valid Date object
  if (isNaN(date.getTime())) {
    errors.push('Invalid Date object');
    return { isValid: false, errors, warnings };
  }

  const jdn = dateToJulianDay(date);
  const mayaDays = julianDayToDaysSinceCorrelation(jdn);

  // Maya calendar theoretical range
  const minMayaDays = -2000000; // ~5500 years before creation
  const maxMayaDays = 2000000;  // ~5500 years after creation

  if (mayaDays < minMayaDays) {
    errors.push(`Date is too far in the past (${mayaDays} days before creation)`);
  }

  if (mayaDays > maxMayaDays) {
    warnings.push(`Date is far in the future (${mayaDays} days after creation)`);
  }

  // Historical Maya civilization range
  const classicStart = dateToMayaDays(new Date(-2000, 0, 1)); // 2000 BCE
  const classicEnd = dateToMayaDays(new Date(1500, 0, 1));    // 1500 CE

  if (mayaDays < classicStart || mayaDays > classicEnd) {
    warnings.push('Date is outside historical Maya civilization period');
  }

  return {
    isValid: errors.length === 0,
    errors,
    warnings,
  };
}

/**
 * Calculate distance between two dates in days
 * @param date1 - First date
 * @param date2 - Second date
 * @returns Number of days between dates (date2 - date1)
 */
export function calculateDateDistance(date1: DateInput, date2: DateInput): number {
  const normalizedDate1 = normalizeDate(date1);
  const normalizedDate2 = normalizeDate(date2);
  
  const jdn1 = dateToJulianDay(normalizedDate1);
  const jdn2 = dateToJulianDay(normalizedDate2);
  
  return jdn2 - jdn1;
}

/**
 * Add days to a date
 * @param date - Base date
 * @param days - Number of days to add (can be negative)
 * @returns New date
 */
export function addDaysToDate(date: DateInput, days: number): Date {
  const normalizedDate = normalizeDate(date);
  const jdn = dateToJulianDay(normalizedDate);
  const newJdn = jdn + days;
  return julianDayToDate(newJdn);
}

/**
 * Check if a year is a leap year in the Gregorian calendar
 * @param year - Year to check
 * @returns True if leap year
 */
export function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
}

/**
 * Get days in a month for a given year
 * @param year - Year
 * @param month - Month (1-12)
 * @returns Number of days in the month
 */
export function getDaysInMonth(year: number, month: number): number {
  const daysInMonth = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  
  if (month === 2 && isLeapYear(year)) {
    return 29;
  }
  
  return daysInMonth[month - 1] ?? 30;
}