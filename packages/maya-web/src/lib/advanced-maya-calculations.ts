// Advanced Maya Calendar Calculations based on TZKM algorithms
// Inspired by the comprehensive system found in TZKM repository

// Maya Seal/Nahual names and properties
export const MAYA_SEALS = [
  'Dragón', 'Viento', 'Noche', 'Semilla', 'Serpiente',
  'Enlazador', 'Mano', 'Estrella', 'Luna', 'Perro',
  'Mono', 'Humano', 'Caminante', 'Mago', 'Águila',
  'Guerrero', 'Tierra', 'Espejo', 'Tormenta', 'Sol'
] as const;

export const MAYA_TONES = [
  'Magnético', 'Lunar', 'Eléctrico', 'Autoexistente', 'Entonado',
  'Rítmico', 'Resonante', 'Galáctico', 'Solar', 'Planetario',
  'Espectral', 'Cristal', 'Cósmico'
] as const;

// Color and direction mappings
export const SEAL_COLORS = [
  'Rojo', 'Blanco', 'Azul', 'Amarillo', 'Rojo',
  'Blanco', 'Azul', 'Amarillo', 'Rojo', 'Blanco',
  'Azul', 'Amarillo', 'Rojo', 'Blanco', 'Azul',
  'Amarillo', 'Rojo', 'Blanco', 'Azul', 'Amarillo'
] as const;

export const SEAL_DIRECTIONS = [
  'Este', 'Norte', 'Oeste', 'Sur', 'Este',
  'Norte', 'Oeste', 'Sur', 'Este', 'Norte',
  'Oeste', 'Sur', 'Este', 'Norte', 'Oeste',
  'Sur', 'Este', 'Norte', 'Oeste', 'Sur'
] as const;

// Castle (Castillo) definitions
export const CASTLES = {
  RED: { color: 'Rojo', direction: 'Este', seals: [1, 2, 3, 4, 5] },
  WHITE: { color: 'Blanco', direction: 'Norte', seals: [6, 7, 8, 9, 10] },
  BLUE: { color: 'Azul', direction: 'Oeste', seals: [11, 12, 13, 14, 15] },
  YELLOW: { color: 'Amarillo', direction: 'Sur', seals: [16, 17, 18, 19, 20] }
} as const;

export interface MayaKinData {
  kin: number;
  tone: number;
  seal: number;
  sealName: string;
  toneName: string;
  color: string;
  direction: string;
  castle: keyof typeof CASTLES;
  wave: number; // Onda Encantada
  wavePosition: number;
}

export interface AdvancedMayaData extends MayaKinData {
  guide: MayaKinData;
  analog: MayaKinData;
  antipode: MayaKinData;
  occult: MayaKinData;
  family: string;
  chakra: number;
  planet: string;
}

// Convert date to Kin number (using GMT correlation 584283)
// Kin 1 = 1 Imix. The creation date (JDN 584283) is 4 Ajaw = Kin 160.
export function dateToKin(date: Date): number {
  const GMT_CORRELATION = 584283;
  const JDN_UNIX_EPOCH = 2440588; // JDN of 1970-01-01
  const MS_PER_DAY = 1000 * 60 * 60 * 24;
  // Use the calendar day as seen by the user, independent of time zone
  const utcMidnight = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  const jdn = JDN_UNIX_EPOCH + Math.floor(utcMidnight / MS_PER_DAY);
  const daysSinceCreation = jdn - GMT_CORRELATION;
  return (((daysSinceCreation + 159) % 260) + 260) % 260 + 1;
}

// Get basic Kin data
export function getKinData(kin: number): MayaKinData {
  const adjustedKin = ((kin - 1) % 260) + 1;
  const tone = ((adjustedKin - 1) % 13) + 1;
  const seal = ((adjustedKin - 1) % 20) + 1;
  
  // Calculate wave (Onda Encantada) - each wave has 13 positions
  const wave = Math.floor((adjustedKin - 1) / 13) + 1;
  const wavePosition = ((adjustedKin - 1) % 13) + 1;
  
  // Determine castle
  let castle: keyof typeof CASTLES;
  if (seal >= 1 && seal <= 5) castle = 'RED';
  else if (seal >= 6 && seal <= 10) castle = 'WHITE';
  else if (seal >= 11 && seal <= 15) castle = 'BLUE';
  else castle = 'YELLOW';

  return {
    kin: adjustedKin,
    tone,
    seal,
    sealName: MAYA_SEALS[seal - 1],
    toneName: MAYA_TONES[tone - 1],
    color: SEAL_COLORS[seal - 1],
    direction: SEAL_DIRECTIONS[seal - 1],
    castle,
    wave,
    wavePosition
  };
}

// Calculate Guide Kin (Guía)
export function getGuideKin(kin: number): MayaKinData {
  const kinData = getKinData(kin);
  const tone = kinData.tone;
  const seal = kinData.seal;
  
  // Guide is same tone, but seal moves by tone positions in same family
  let guideSeal = seal;
  for (let i = 0; i < tone; i++) {
    guideSeal = guideSeal + 4;
    if (guideSeal > 20) guideSeal -= 20;
  }
  
  const guideKin = ((tone - 1) * 20) + guideSeal;
  const adjustedGuideKin = ((guideKin - 1) % 260) + 1;
  
  return getKinData(adjustedGuideKin);
}

// Calculate Analog Kin (Análogo) 
export function getAnalogKin(kin: number): MayaKinData {
  const kinData = getKinData(kin);
  const tone = kinData.tone;
  const seal = kinData.seal;
  
  // Analog has opposite seal position within same color family
  let analogSeal: number;
  if (seal <= 5) analogSeal = 6 - seal; // Red family
  else if (seal <= 10) analogSeal = 16 - seal; // White family  
  else if (seal <= 15) analogSeal = 26 - seal; // Blue family
  else analogSeal = 36 - seal; // Yellow family
  
  const analogKin = ((tone - 1) * 20) + analogSeal;
  const adjustedAnalogKin = ((analogKin - 1) % 260) + 1;
  
  return getKinData(adjustedAnalogKin);
}

// Calculate Antipode Kin (Antípoda)
export function getAntipodeKin(kin: number): MayaKinData {
  const kinData = getKinData(kin);
  const tone = kinData.tone;
  const seal = kinData.seal;
  
  // Antipode is opposite seal (seal + 10, wrapping around)
  const antipodeSeal = ((seal + 9) % 20) + 1;
  
  const antipodeKin = ((tone - 1) * 20) + antipodeSeal;
  const adjustedAntipodeKin = ((antipodeKin - 1) % 260) + 1;
  
  return getKinData(adjustedAntipodeKin);
}

// Calculate Occult Kin (Oculto)
export function getOccultKin(kin: number): MayaKinData {
  const adjustedKin = ((kin - 1) % 260) + 1;
  const occultKin = 261 - adjustedKin;
  
  return getKinData(occultKin);
}

// Get complete advanced Maya data
export function getAdvancedMayaData(kin: number): AdvancedMayaData {
  const mainData = getKinData(kin);
  
  return {
    ...mainData,
    guide: getGuideKin(kin),
    analog: getAnalogKin(kin),
    antipode: getAntipodeKin(kin),
    occult: getOccultKin(kin),
    family: getFamily(mainData.seal),
    chakra: getChakra(mainData.tone),
    planet: getPlanet(mainData.seal)
  };
}

// Helper functions
function getFamily(seal: number): string {
  if ([1, 6, 11, 16].includes(seal)) return 'Familia Polar';
  if ([2, 7, 12, 17].includes(seal)) return 'Familia Cardinal';  
  if ([3, 8, 13, 18].includes(seal)) return 'Familia Central';
  if ([4, 9, 14, 19].includes(seal)) return 'Familia Portal';
  return 'Familia Señal';
}

function getChakra(tone: number): number {
  const chakraMap = [1, 2, 3, 4, 5, 6, 7, 1, 2, 3, 4, 5, 6];
  return chakraMap[tone - 1];
}

function getPlanet(seal: number): string {
  const planets = [
    'Neptuno', 'Urano', 'Saturno', 'Júpiter', 'Maldek',
    'Marte', 'Tierra', 'Venus', 'Mercurio', 'Sol',
    'Luna', 'Neptuno', 'Urano', 'Saturno', 'Júpiter',
    'Maldek', 'Marte', 'Tierra', 'Venus', 'Mercurio'
  ];
  return planets[seal - 1];
}

// Function to get Kin from date
export function getMayaFromDate(date: Date): AdvancedMayaData {
  const kin = dateToKin(date);
  return getAdvancedMayaData(kin);
}