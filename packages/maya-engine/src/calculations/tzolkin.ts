/**
 * @fileoverview Tzolk'in calendar calculations
 * @description Algorithms for the 260-day Maya sacred calendar
 */

import {
  CALENDAR_CYCLES,
  NAHUAL_NAMES,
  MAYA_NUMBERS,
} from '../core/constants.js';
import type {
  TzolkinDate,
  NahualName,
  MayaColor,
  MayaDirection,
  MayaElement,
  MayaNumberName,
} from '../types/interfaces.js';

/**
 * Calculate Tzolk'in date from days since GMT correlation
 * @param daysSinceCorrelation - Days since GMT correlation date
 * @returns Complete Tzolk'in date information
 */
export function calculateTzolkin(daysSinceCorrelation: number): TzolkinDate {
  // Ensure positive position in cycle
  const tzolkinPosition = ((daysSinceCorrelation % CALENDAR_CYCLES.TZOLKIN_DAYS) + 
                          CALENDAR_CYCLES.TZOLKIN_DAYS) % CALENDAR_CYCLES.TZOLKIN_DAYS;

  // Calculate tone (1-13)
  // Day 0 = 4 Ajaw, so we start with tone 4 and subtract 1 for 0-indexing
  const tone = ((tzolkinPosition + 4 - 1) % CALENDAR_CYCLES.TZOLKIN_NUMBERS) + 1;

  // Calculate nahual index (0-19)
  // Day 0 = Ajaw (index 19), so we start with 19
  const nahualIndex = (tzolkinPosition + 19) % CALENDAR_CYCLES.TZOLKIN_NAMES;
  
  const nahual = NAHUAL_NAMES[nahualIndex] as NahualName;
  const toneName = MAYA_NUMBERS[tone - 1] as MayaNumberName;

  // Calculate associated properties
  const color = calculateNahualColor(nahual);
  const direction = calculateNahualDirection(nahual);
  const element = calculateNahualElement(nahual);

  return {
    tone,
    toneName,
    nahual,
    nahualIndex,
    dayInCycle: tzolkinPosition + 1,
    // Standard Kin number: 1 Imix = Kin 1. Day 0 (4 Ajaw) is Kin 160.
    kin: ((tzolkinPosition + 159) % CALENDAR_CYCLES.TZOLKIN_DAYS) + 1,
    color,
    direction,
    element,
  };
}

/**
 * Calculate the color associated with a nahual
 * @param nahual - Maya day sign
 * @returns Associated Maya color
 */
export function calculateNahualColor(nahual: NahualName): MayaColor {
  // Each nahual is associated with one of the four directional colors
  // Every 5th nahual shares the same color in a rotating pattern
  const nahualIndex = NAHUAL_NAMES.indexOf(nahual);
  const colorIndex = nahualIndex % 4;

  const colorMap: MayaColor[] = ['RED', 'WHITE', 'BLACK', 'YELLOW'];
  return colorMap[colorIndex] as MayaColor;
}

/**
 * Calculate the direction associated with a nahual
 * @param nahual - Maya day sign
 * @returns Associated Maya direction
 */
export function calculateNahualDirection(nahual: NahualName): MayaDirection {
  // Each nahual is associated with one of the four cardinal directions
  const nahualIndex = NAHUAL_NAMES.indexOf(nahual);
  const directionIndex = nahualIndex % 4;

  const directionMap: MayaDirection[] = ['EAST', 'NORTH', 'WEST', 'SOUTH'];
  return directionMap[directionIndex] as MayaDirection;
}

/**
 * Calculate the element associated with a nahual
 * @param nahual - Maya day sign
 * @returns Associated Maya element
 */
export function calculateNahualElement(nahual: NahualName): MayaElement {
  // Each direction has an associated element
  const direction = calculateNahualDirection(nahual);
  
  switch (direction) {
    case 'EAST':
      return 'FIRE';
    case 'NORTH':
      return 'AIR';
    case 'WEST':
      return 'WATER';
    case 'SOUTH':
      return 'EARTH';
    default:
      return 'ETHER'; // CENTER
  }
}

/**
 * Find the next occurrence of a specific Tzolk'in date
 * @param tone - Desired tone (1-13)
 * @param nahual - Desired nahual
 * @param startDays - Starting point in days since correlation
 * @returns Days since correlation for next occurrence
 */
export function findNextTzolkinDate(
  tone: number, 
  nahual: NahualName, 
  startDays: number
): number {
  if (tone < 1 || tone > 13) {
    throw new Error(`Invalid tone: ${tone}. Must be between 1 and 13.`);
  }

  const nahualIndex = NAHUAL_NAMES.indexOf(nahual);
  if (nahualIndex === -1) {
    throw new Error(`Invalid nahual: ${nahual}`);
  }

  // Calculate the target position in the 260-day cycle
  // We need to solve: (position + 4 - 1) % 13 + 1 = tone and (position + 19) % 20 = nahualIndex
  
  for (let offset = 0; offset < CALENDAR_CYCLES.TZOLKIN_DAYS; offset++) {
    const testDays = startDays + offset;
    const tzolkin = calculateTzolkin(testDays);
    
    if (tzolkin.tone === tone && tzolkin.nahual === nahual) {
      return testDays;
    }
  }

  // This should never happen mathematically
  throw new Error('Failed to find Tzolk\'in date within one cycle');
}

/**
 * Find all occurrences of a specific Tzolk'in date within a range
 * @param tone - Desired tone (1-13)
 * @param nahual - Desired nahual
 * @param startDays - Range start in days since correlation
 * @param endDays - Range end in days since correlation
 * @returns Array of days since correlation for all occurrences
 */
export function findTzolkinOccurrences(
  tone: number,
  nahual: NahualName,
  startDays: number,
  endDays: number
): number[] {
  const occurrences: number[] = [];
  
  // Find first occurrence at or after start
  const firstOccurrence = findNextTzolkinDate(tone, nahual, startDays);
  
  // Add all occurrences within the range (every 260 days)
  for (let days = firstOccurrence; days <= endDays; days += CALENDAR_CYCLES.TZOLKIN_DAYS) {
    occurrences.push(days);
  }
  
  return occurrences;
}

/**
 * Calculate distance between two Tzolk'in dates
 * @param fromDays - Starting days since correlation
 * @param toDays - Ending days since correlation
 * @returns Distance in days (can be negative)
 */
export function calculateTzolkinDistance(fromDays: number, toDays: number): number {
  return toDays - fromDays;
}

/**
 * Get the Tzolk'in date for today
 * @returns Today's Tzolk'in date
 */
export function getTodayTzolkin(): TzolkinDate {
  const today = new Date();
  const jdn = Math.floor(today.getTime() / (1000 * 60 * 60 * 24)) + 2440588; // Convert to JDN
  const daysSinceCorrelation = jdn - 584283; // GMT correlation
  return calculateTzolkin(daysSinceCorrelation);
}

/**
 * Validate Tzolk'in parameters
 * @param tone - Tone to validate (1-13)
 * @param nahual - Nahual to validate
 * @returns True if valid combination
 */
export function validateTzolkinDate(tone: number, nahual: NahualName): boolean {
  if (tone < 1 || tone > 13 || !Number.isInteger(tone)) {
    return false;
  }

  return NAHUAL_NAMES.includes(nahual);
}

/**
 * Get all possible Tzolk'in combinations
 * @returns Array of all 260 possible Tzolk'in dates
 */
export function getAllTzolkinCombinations(): Array<{ tone: number; nahual: NahualName }> {
  const combinations: Array<{ tone: number; nahual: NahualName }> = [];
  
  for (let i = 0; i < CALENDAR_CYCLES.TZOLKIN_DAYS; i++) {
    const tzolkin = calculateTzolkin(i);
    combinations.push({
      tone: tzolkin.tone,
      nahual: tzolkin.nahual,
    });
  }
  
  return combinations;
}

/**
 * Calculate the coefficient of a specific Tzolk'in date
 * @param tone - Tone (1-13)
 * @param nahual - Nahual name
 * @returns Position in 260-day cycle (0-259)
 */
export function calculateTzolkinCoefficient(tone: number, nahual: NahualName): number {
  if (!validateTzolkinDate(tone, nahual)) {
    throw new Error(`Invalid Tzolk'in date: ${tone} ${nahual}`);
  }

  // Find the coefficient by checking all positions
  for (let i = 0; i < CALENDAR_CYCLES.TZOLKIN_DAYS; i++) {
    const tzolkin = calculateTzolkin(i);
    if (tzolkin.tone === tone && tzolkin.nahual === nahual) {
      return i;
    }
  }

  // This should never happen with valid input
  throw new Error(`Failed to calculate coefficient for ${tone} ${nahual}`);
}

/**
 * Get Tzolk'in information by day number (1-260)
 * @param dayNumber - Day in cycle (1-260)
 * @returns Tzolk'in date information
 */
export function getTzolkinByDayNumber(dayNumber: number): TzolkinDate {
  if (dayNumber < 1 || dayNumber > CALENDAR_CYCLES.TZOLKIN_DAYS) {
    throw new Error(`Invalid day number: ${dayNumber}. Must be between 1 and 260.`);
  }

  return calculateTzolkin(dayNumber - 1);
}