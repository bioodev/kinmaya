// Nahuales Icons Export
export { ImixIcon } from './Imix';
export { IkIcon } from './Ik';
export { AkbalIcon } from './Akbal';
export { KanIcon } from './Kan';
export { ChicchanIcon } from './Chicchan';

// Re-export as named for consistency
import ImixIcon from './Imix';
import IkIcon from './Ik';
import AkbalIcon from './Akbal';
import KanIcon from './Kan';
import ChicchanIcon from './Chicchan';

// Maya nahual image mapping (using actual glyph images from inspirational repositories)
export const NAHUAL_IMAGE_MAPPING = {
  1: 'Imix.png',      // Dragón
  2: 'Ik.png',        // Viento
  3: 'Akbal.png',     // Noche
  4: 'Kan.png',       // Serpiente
  5: 'Chicchan.png',  // Serpiente Celestial
  6: 'Cimi.png',      // Muerte
  7: 'Manik.png',     // Mano
  8: 'Lamat.png',     // Estrella
  9: 'Muluc.png',     // Luna (using Muluc variant)
  10: 'Oc.png',       // Perro (using Oc variant)
  11: 'Chuen.png',    // Mono
  12: 'Eb.png',       // Humano
  13: 'Ben.png',      // Caña
  14: 'Ix.png',       // Jaguar
  15: 'Men.png',      // Águila
  16: 'Cib.png',      // Búho
  17: 'Caban.png',    // Tierra
  18: 'Edznab.png',   // Espejo (using Edznab variant)
  19: 'Cauac.png',    // Tormenta
  20: 'Ahau.png',     // Sol
} as const;

// Maya Nahual Image Component
interface NahualImageProps {
  size?: number;
  className?: string;
  color?: string;
  id?: string;
}

export const NahualImage: React.FC<NahualImageProps & { nahual: number }> = ({
  nahual,
  size = 64,
  className = '',
  color,
  id: customId
}) => {
  const imageName = NAHUAL_IMAGE_MAPPING[nahual as keyof typeof NAHUAL_IMAGE_MAPPING];
  if (!imageName) return null;

  const nahualInfo = NAHUAL_NAMES[nahual as keyof typeof NAHUAL_NAMES];
  const baseId = customId || `nahual-${nahual}`;
  const imageId = `${baseId}-image`;

  return (
    <div id={baseId} className="nahual-image-container">
      <img
        id={imageId}
        src={`/images/nahuales/${imageName}`}
        alt={`${nahualInfo?.spanish || `Nahual ${nahual}`} - ${nahualInfo?.english || 'Maya glyph'} - Maya day sign ${nahual}`}
        width={size}
        height={size}
        className={`nahual-image ${className}`}
        style={{
          filter: color ? `hue-rotate(${getHueRotationForColor(color)}deg)` : undefined,
          maxWidth: size,
          maxHeight: size,
          objectFit: 'contain'
        }}
        role="img"
        aria-label={`${nahualInfo?.spanish || `Nahual ${nahual}`} - Maya glyph representing ${nahualInfo?.english || 'day sign'} ${nahual}`}
      />
    </div>
  );
};

// Helper function to convert hex color to hue rotation (approximate)
function getHueRotationForColor(color: string): number {
  // This is a simplified color mapping - you might want to improve this
  const colorMap: Record<string, number> = {
    '#DC2626': 0,    // Red - no rotation
    '#FFFFFF': 0,    // White - no rotation
    '#2563EB': 220,  // Blue - rotate to blue
    '#F59E0B': 45,   // Yellow - rotate to yellow
  };
  return colorMap[color] || 0;
}

// Import React for the component
import React from 'react';

// Nahual names mapping (English/Spanish)
export const NAHUAL_NAMES = {
  1: { name: 'Imix', spanish: 'Dragón', english: 'Dragon', element: 'water' },
  2: { name: 'Ik', spanish: 'Viento', english: 'Wind', element: 'air' },
  3: { name: 'Akbal', spanish: 'Noche', english: 'Night', element: 'earth' },
  4: { name: 'Kan', spanish: 'Serpiente', english: 'Serpent', element: 'fire' },
  5: { name: 'Chicchan', spanish: 'Serpiente Celestial', english: 'Sky Serpent', element: 'fire' },
  6: { name: 'Cimi', spanish: 'Muerte', english: 'Death', element: 'earth' },
  7: { name: 'Manik', spanish: 'Mano', english: 'Hand', element: 'air' },
  8: { name: 'Lamat', spanish: 'Estrella', english: 'Star', element: 'water' },
  9: { name: 'Muluk', spanish: 'Luna', english: 'Moon', element: 'water' },
  10: { name: 'Ok', spanish: 'Perro', english: 'Dog', element: 'earth' },
  11: { name: 'Chuen', spanish: 'Mono', english: 'Monkey', element: 'air' },
  12: { name: 'Eb', spanish: 'Humano', english: 'Human', element: 'earth' },
  13: { name: 'Ben', spanish: 'Caña', english: 'Reed', element: 'air' },
  14: { name: 'Ix', spanish: 'Jaguar', english: 'Jaguar', element: 'earth' },
  15: { name: 'Men', spanish: 'Águila', english: 'Eagle', element: 'air' },
  16: { name: 'Cib', spanish: 'Búho', english: 'Owl', element: 'earth' },
  17: { name: 'Caban', spanish: 'Tierra', english: 'Earth', element: 'earth' },
  18: { name: 'Etznab', spanish: 'Espejo', english: 'Mirror', element: 'air' },
  19: { name: 'Cauac', spanish: 'Tormenta', english: 'Storm', element: 'water' },
  20: { name: 'Ahau', spanish: 'Sol', english: 'Sun', element: 'fire' },
} as const;

// Color mapping for Nahuales based on direction/castle
export const NAHUAL_COLORS = {
  // Castillo Rojo (Oriente)
  1: '#DC2626', 2: '#DC2626', 3: '#DC2626', 4: '#DC2626', 5: '#DC2626',
  // Castillo Blanco (Norte) 
  6: '#FFFFFF', 7: '#FFFFFF', 8: '#FFFFFF', 9: '#FFFFFF', 10: '#FFFFFF',
  // Castillo Azul (Occidente)
  11: '#2563EB', 12: '#2563EB', 13: '#2563EB', 14: '#2563EB', 15: '#2563EB',
  // Castillo Amarillo (Sur)
  16: '#F59E0B', 17: '#F59E0B', 18: '#F59E0B', 19: '#F59E0B', 20: '#F59E0B',
} as const;

// Function to get Nahual icon component by number
export const getNahualIcon = (nahualNumber: number) => {
  // Return a component that renders the actual Maya glyph image
  return ({ size = 64, className = '', color }: NahualImageProps) => (
    <NahualImage
      nahual={nahualNumber}
      size={size}
      className={className}
      color={color}
    />
  );
};

// Function to get Nahual info
export const getNahualInfo = (nahualNumber: number) => {
  return NAHUAL_NAMES[nahualNumber as keyof typeof NAHUAL_NAMES] || null;
};

// Function to get Nahual color
export const getNahualColor = (nahualNumber: number) => {
  return NAHUAL_COLORS[nahualNumber as keyof typeof NAHUAL_COLORS] || '#6B7280';
};