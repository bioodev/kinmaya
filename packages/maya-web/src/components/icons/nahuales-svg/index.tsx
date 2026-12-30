import React from 'react';

// Import Kaqchikel SVG components
import Imox from './Imox';
import Iq from './Iq';
import Aqabal from './Aqabal';
import Kat from './Kat';
import Kan from './Kan';
import Kame from './Kame';
import Kej from './Kej';
import Qanil from './Qanil';
import Toj from './Toj';
import Tzi from './Tzi';
import Batz from './Batz';
import E from './E';
import Aj from './Aj';
import Ix from './Ix';
import Tzikin from './Tzikin';
import Ajmaq from './Ajmak';
import Noj from './Noj';
import Tijax from './Tijax';
import Kawoq from './Kawoq';
import Ajpu from './Ajpu';

// Import tone numbers
import Tone1 from './Tone1';
import Tone2 from './Tone2';
import Tone3 from './Tone3';
import Tone4 from './Tone4';
import Tone5 from './Tone5';
import Tone6 from './Tone6';
import Tone7 from './Tone7';
import Tone8 from './Tone8';
import Tone9 from './Tone9';
import Tone10 from './Tone10';
import Tone11 from './Tone11';
import Tone12 from './Tone12';
import Tone13 from './Tone13';

interface SVGIconProps {
  id?: string;
  size?: number;
  className?: string;
  color?: string;
  variant?: 'svg' | 'emoji' | 'hybrid';
}

// Mapping from Yucateco nahual numbers to Kaqchikel SVG components
// Based on tabla-resumen.md equivalences
const NAHUAL_SVG_MAPPING = {
  1: Imox,      // Imix → Imox (water/dragon)
  2: Iq,        // Ik → Iq (wind)
  3: Aqabal,    // Akbal → Aqabal (night/darkness)
  4: Kat,       // Kan → Kat (serpent/corn) - Using Kat for yellow serpent
  5: Kan,       // Chicchan → Kan (celestial serpent)
  6: Kame,      // Cimi → Kame (death/transformation)
  7: Kej,       // Manik → Kej (deer/hand) - Using Kej for deer
  8: Qanil,     // Lamat → Qanil (seed/star) - Using Qanil for star/seed
  9: Toj,       // Muluk → Toj (water/moon)
  10: Tzi,      // Ok → Tzi (dog)
  11: Batz,     // Chuen → Batz (monkey/thread)
  12: E,        // Eb → E (path/road)
  13: Aj,       // Ben → Aj (reed/corn)
  14: Ix,       // Ix → Ix (jaguar/feminine)
  15: Tzikin,   // Men → Tzikin (eagle/bird)
  16: Ajmaq,    // Cib → Ajmaq (owl/forgiveness)
  17: Noj,      // Caban → Noj (earth/thought)
  18: Tijax,    // Etznab → Tijax (flint/mirror)
  19: Kawoq,    // Cauac → Kawoq (storm/rain)
  20: Ajpu,     // Ahau → Ajpu (sun/lord)
} as const;

const TONE_SVG_MAPPING = {
  1: Tone1,
  2: Tone2,
  3: Tone3,
  4: Tone4,
  5: Tone5,
  6: Tone6,
  7: Tone7,
  8: Tone8,
  9: Tone9,
  10: Tone10,
  11: Tone11,
  12: Tone12,
  13: Tone13,
} as const;

// Complete emoji mapping for all 20 nahuales (Yucateco order)
// Using culturally appropriate and intuitive emoji representations
const NAHUAL_EMOJI_MAPPING = {
  1: '🐊',   // Imix - Dragón/Cocodrilo (water/primordial)
  2: '💨',   // Ik - Viento (air/breath)
  3: '🌙',   // Akbal - Noche/Oscuridad (night/darkness)
  4: '🌽',   // Kan - Maíz/Serpiente (corn/abundance)
  5: '🐍',   // Chicchan - Serpiente Celestial (celestial serpent)
  6: '💀',   // Cimi - Muerte/Transformación (death/transformation)
  7: '✋',   // Manik - Mano/Ciervo (hand/accomplishment)
  8: '⭐',   // Lamat - Estrella/Venus (star/harmony)
  9: '🌊',   // Muluk - Agua/Luna (water/moon)
  10: '🐕',  // Ok - Perro (dog/protection)
  11: '🐒',  // Chuen - Mono (monkey/arts)
  12: '🦷',  // Eb - Diente/Camino (tooth/path)
  13: '🌾',  // Ben - Caña/Maíz (reed/corn)
  14: '🐆',  // Ix - Jaguar (jaguar/feminine power)
  15: '🦅',  // Men - Águila (eagle/vision)
  16: '🦉',  // Cib - Búho/Alma (owl/soul)
  17: '🌍',  // Caban - Tierra (earth/movement)
  18: '🔮',  // Etznab - Espejo/Obsidiana (mirror/truth)
  19: '⛈️',  // Cauac - Tormenta/Lluvia (storm/rain)
  20: '☀️'   // Ahau - Sol/Señor (sun/lord)
} as const;

// Emoji mapping for tones (Maya numbers 1-13)
const TONE_EMOJI_MAPPING = {
  1: '1️⃣',   2: '2️⃣',   3: '3️⃣',   4: '4️⃣',   5: '5️⃣',
  6: '6️⃣',   7: '7️⃣',   8: '8️⃣',   9: '9️⃣',   10: '🔟',
  11: '1️⃣1️⃣', 12: '1️⃣2️⃣', 13: '1️⃣3️⃣'
} as const;

// Hybrid Nahual Component - supports both SVG and emoji
export const NahualSVG: React.FC<SVGIconProps & { nahual: number }> = ({
  nahual,
  size = 64,
  className = '',
  color = 'currentColor',
  variant = 'svg'
}) => {
  const emoji = NAHUAL_EMOJI_MAPPING[nahual as keyof typeof NAHUAL_EMOJI_MAPPING];
  const SVGComponent = NAHUAL_SVG_MAPPING[nahual as keyof typeof NAHUAL_SVG_MAPPING];

  // Emoji variant
  if (variant === 'emoji') {
    return (
      <div
        className={`nahual-emoji ${className}`}
        style={{
          fontSize: size * 0.8, // Slightly smaller for better proportions
          width: size,
          height: size,
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          lineHeight: 1
        }}
      >
        {emoji}
      </div>
    );
  }

  // Hybrid variant (emoji with subtle SVG frame)
  if (variant === 'hybrid') {
    return (
      <div
        className={`nahual-hybrid ${className}`}
        style={{
          width: size,
          height: size,
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative'
        }}
      >
        {/* Subtle SVG background frame */}
        <svg
          width={size}
          height={size}
          viewBox="0 0 100 100"
          style={{
            position: 'absolute',
            opacity: 0.3,
            stroke: color,
            fill: 'none',
            strokeWidth: 2
          }}
        >
          <circle cx="50" cy="50" r="35" />
        </svg>
        {/* Emoji in foreground */}
        <div
          style={{
            fontSize: size * 0.6,
            position: 'relative',
            zIndex: 1
          }}
        >
          {emoji}
        </div>
      </div>
    );
  }

  // Default SVG variant
  if (!SVGComponent) {
    // Fallback to emoji if SVG not available
    return (
      <div
        className={`nahual-svg-fallback ${className}`}
        style={{
          fontSize: size * 0.8,
          width: size,
          height: size,
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
        title="SVG not available - showing emoji fallback"
      >
        {emoji}
      </div>
    );
  }

  return (
    <div
      className={`nahual-svg ${className}`}
      style={{
        fontSize: size,
        color: color,
        width: size,
        height: size,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      <SVGComponent />
    </div>
  );
};

// Hybrid Tone Component - supports both SVG and emoji
export const ToneSVG: React.FC<SVGIconProps & { tone: number }> = ({
  tone,
  size = 32,
  className = '',
  color = 'currentColor',
  variant = 'svg'
}) => {
  const emoji = TONE_EMOJI_MAPPING[tone as keyof typeof TONE_EMOJI_MAPPING];
  const SVGComponent = TONE_SVG_MAPPING[tone as keyof typeof TONE_SVG_MAPPING];

  // Emoji variant
  if (variant === 'emoji') {
    return (
      <div
        className={`tone-emoji ${className}`}
        style={{
          fontSize: size * 0.7,
          width: size,
          height: size,
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          lineHeight: 1
        }}
      >
        {emoji}
      </div>
    );
  }

  // Hybrid variant
  if (variant === 'hybrid') {
    return (
      <div
        className={`tone-hybrid ${className}`}
        style={{
          width: size,
          height: size,
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative'
        }}
      >
        {/* Subtle SVG background */}
        <svg
          width={size}
          height={size}
          viewBox="0 0 100 100"
          style={{
            position: 'absolute',
            opacity: 0.2,
            stroke: color,
            fill: 'none',
            strokeWidth: 1
          }}
        >
          <rect x="20" y="20" width="60" height="60" rx="10" />
        </svg>
        {/* Emoji number */}
        <div
          style={{
            fontSize: size * 0.5,
            position: 'relative',
            zIndex: 1
          }}
        >
          {emoji}
        </div>
      </div>
    );
  }

  // Default SVG variant
  if (!SVGComponent) {
    // Fallback to emoji if SVG not available
    return (
      <div
        className={`tone-svg-fallback ${className}`}
        style={{
          fontSize: size * 0.7,
          width: size,
          height: size,
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
        title="SVG not available - showing emoji fallback"
      >
        {emoji}
      </div>
    );
  }

  return (
    <div
      className={`tone-svg ${className}`}
      style={{
        fontSize: size,
        color: color,
        width: size,
        height: size,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      <SVGComponent />
    </div>
  );
};

// Export individual components for direct access if needed
export {
  Imox, Iq, Aqabal, Kat, Kan, Kame, Kej, Qanil, Toj, Tzi, Batz, E, Aj, Ix, Tzikin, Ajmaq, Noj, Tijax, Kawoq, Ajpu,
  Tone1, Tone2, Tone3, Tone4, Tone5, Tone6, Tone7, Tone8, Tone9, Tone10, Tone11, Tone12, Tone13
};