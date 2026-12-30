// Long Count Icons Export
export { MayaNumber, default as MayaNumberDefault } from './MayaNumber';
export { 
  BaktunGlyph, 
  KatunGlyph, 
  TunGlyph, 
  WinalGlyph, 
  KinGlyph 
} from './TimeUnits';
import { BaktunGlyph, KatunGlyph, TunGlyph, WinalGlyph, KinGlyph } from './TimeUnits';

// Long Count periods and their values
export const LONG_COUNT_PERIODS = {
  baktun: {
    name: 'Bak\'tun',
    days: 144000,
    description: 'Great Cycle - 400 years',
    spanish: 'Gran Ciclo'
  },
  katun: {
    name: 'K\'atun',
    days: 7200,
    description: '20 years',
    spanish: '20 años'
  },
  tun: {
    name: 'Tun',
    days: 360,
    description: '1 year (18 months)',
    spanish: '1 año'
  },
  winal: {
    name: 'Winal',
    days: 20,
    description: '1 month (20 days)',
    spanish: '1 mes'
  },
  kin: {
    name: 'K\'in',
    days: 1,
    description: '1 day',
    spanish: '1 día'
  },
} as const;

// Function to get time unit glyph component
export const getTimeUnitGlyph = (unit: keyof typeof LONG_COUNT_PERIODS) => {
  const glyphMap = {
    baktun: BaktunGlyph,
    katun: KatunGlyph,
    tun: TunGlyph,
    winal: WinalGlyph,
    kin: KinGlyph,
  };
  
  return glyphMap[unit];
};

// Function to format Long Count display
export const formatLongCount = (longCount: {
  baktun: number;
  katun: number;
  tun: number;
  winal: number;
  kin: number;
}) => {
  return `${longCount.baktun}.${longCount.katun}.${longCount.tun}.${longCount.winal}.${longCount.kin}`;
};

// Function to get Long Count info
export const getLongCountInfo = (unit: keyof typeof LONG_COUNT_PERIODS) => {
  return LONG_COUNT_PERIODS[unit];
};

// Maya correlation constant (584283 - GMT correlation)
export const GMT_CORRELATION = 584283;