import React from 'react';

interface TimeUnitProps {
  size?: number;
  className?: string;
  color?: string;
}

// Bak'tun glyph - Great Cycle
export const BaktunGlyph: React.FC<TimeUnitProps> = ({ 
  size = 32, 
  className = '', 
  color = 'currentColor' 
}) => {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 100 100" 
      className={className}
      fill={color}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Bak'tun - 144,000 days - Grande y majestuoso */}
      <g>
        {/* Base platform */}
        <rect x="20" y="70" width="60" height="8" rx="4" opacity="0.8"/>
        
        {/* Main stepped pyramid structure */}
        <rect x="25" y="60" width="50" height="10" rx="2" opacity="0.9"/>
        <rect x="30" y="50" width="40" height="10" rx="2" opacity="0.9"/>
        <rect x="35" y="40" width="30" height="10" rx="2" opacity="0.9"/>
        <rect x="40" y="30" width="20" height="10" rx="2" opacity="0.9"/>
        
        {/* Temple top */}
        <rect x="45" y="20" width="10" height="10" rx="1"/>
        
        {/* Sacred elements - dots representing cycles */}
        <circle cx="35" cy="15" r="2" opacity="0.6"/>
        <circle cx="50" cy="15" r="2" opacity="0.6"/>
        <circle cx="65" cy="15" r="2" opacity="0.6"/>
        
        {/* Decorative side elements */}
        <path d="M15 65 Q20 55, 25 65" stroke={color} strokeWidth="2" fill="none" opacity="0.4"/>
        <path d="M75 65 Q80 55, 85 65" stroke={color} strokeWidth="2" fill="none" opacity="0.4"/>
      </g>
    </svg>
  );
};

// K'atun glyph - 20 years
export const KatunGlyph: React.FC<TimeUnitProps> = ({ 
  size = 32, 
  className = '', 
  color = 'currentColor' 
}) => {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 100 100" 
      className={className}
      fill={color}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* K'atun - 7,200 days */}
      <g>
        {/* Central ceremonial structure */}
        <rect x="35" y="50" width="30" height="25" rx="3" opacity="0.8"/>
        
        {/* Top platform */}
        <rect x="30" y="45" width="40" height="8" rx="2" opacity="0.9"/>
        
        {/* Crown/headdress */}
        <path d="M40 35 Q50 25, 60 35 Q50 40, 40 35" opacity="0.7"/>
        
        {/* Eyes/windows */}
        <circle cx="42" cy="55" r="2.5" opacity="0.4"/>
        <circle cx="58" cy="55" r="2.5" opacity="0.4"/>
        
        {/* Mouth/entrance */}
        <rect x="47" y="60" width="6" height="8" rx="1" opacity="0.3"/>
        
        {/* Side decorations - 20 day cycles */}
        <circle cx="20" cy="40" r="1.5" opacity="0.5"/>
        <circle cx="20" cy="50" r="1.5" opacity="0.5"/>
        <circle cx="20" cy="60" r="1.5" opacity="0.5"/>
        <circle cx="80" cy="40" r="1.5" opacity="0.5"/>
        <circle cx="80" cy="50" r="1.5" opacity="0.5"/>
        <circle cx="80" cy="60" r="1.5" opacity="0.5"/>
        
        {/* Base */}
        <rect x="25" y="75" width="50" height="5" rx="2" opacity="0.6"/>
      </g>
    </svg>
  );
};

// Tun glyph - 1 year
export const TunGlyph: React.FC<TimeUnitProps> = ({ 
  size = 32, 
  className = '', 
  color = 'currentColor' 
}) => {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 100 100" 
      className={className}
      fill={color}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Tun - 360 days - Circular solar representation */}
      <g>
        {/* Main solar disk */}
        <circle cx="50" cy="50" r="25" opacity="0.8" fill="none" stroke={color} strokeWidth="4"/>
        
        {/* Inner solar face */}
        <circle cx="50" cy="50" r="15" opacity="0.6"/>
        
        {/* Solar rays */}
        <path d="M50 20 L50 10" stroke={color} strokeWidth="3" opacity="0.7"/>
        <path d="M50 90 L50 80" stroke={color} strokeWidth="3" opacity="0.7"/>
        <path d="M80 50 L90 50" stroke={color} strokeWidth="3" opacity="0.7"/>
        <path d="M20 50 L10 50" stroke={color} strokeWidth="3" opacity="0.7"/>
        
        {/* Diagonal rays */}
        <path d="M71 29 L78 22" stroke={color} strokeWidth="2" opacity="0.6"/>
        <path d="M71 71 L78 78" stroke={color} strokeWidth="2" opacity="0.6"/>
        <path d="M29 29 L22 22" stroke={color} strokeWidth="2" opacity="0.6"/>
        <path d="M29 71 L22 78" stroke={color} strokeWidth="2" opacity="0.6"/>
        
        {/* Eyes */}
        <circle cx="45" cy="45" r="2" opacity="0.8"/>
        <circle cx="55" cy="45" r="2" opacity="0.8"/>
        
        {/* Solar mouth */}
        <path d="M40 58 Q50 65, 60 58" stroke={color} strokeWidth="2" fill="none" opacity="0.6"/>
      </g>
    </svg>
  );
};

// Winal glyph - 20 days
export const WinalGlyph: React.FC<TimeUnitProps> = ({ 
  size = 32, 
  className = '', 
  color = 'currentColor' 
}) => {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 100 100" 
      className={className}
      fill={color}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Winal - 20 days - Month symbol */}
      <g>
        {/* Main lunar crescent */}
        <path d="M30 25 Q20 50, 30 75 Q40 65, 40 50 Q40 35, 30 25" opacity="0.8"/>
        
        {/* Inner crescent detail */}
        <path d="M32 35 Q25 50, 32 65" stroke={color} strokeWidth="2" fill="none" opacity="0.6"/>
        
        {/* 20 dots representing days */}
        <circle cx="55" cy="25" r="1.5" opacity="0.6"/>
        <circle cx="65" cy="28" r="1.5" opacity="0.6"/>
        <circle cx="75" cy="33" r="1.5" opacity="0.6"/>
        <circle cx="80" cy="40" r="1.5" opacity="0.6"/>
        <circle cx="82" cy="50" r="1.5" opacity="0.6"/>
        <circle cx="80" cy="60" r="1.5" opacity="0.6"/>
        <circle cx="75" cy="67" r="1.5" opacity="0.6"/>
        <circle cx="65" cy="72" r="1.5" opacity="0.6"/>
        <circle cx="55" cy="75" r="1.5" opacity="0.6"/>
        <circle cx="50" cy="70" r="1.5" opacity="0.6"/>
        
        {/* Additional dots */}
        <circle cx="48" cy="60" r="1.5" opacity="0.6"/>
        <circle cx="52" cy="50" r="1.5" opacity="0.6"/>
        <circle cx="48" cy="40" r="1.5" opacity="0.6"/>
        <circle cx="50" cy="30" r="1.5" opacity="0.6"/>
        <circle cx="60" cy="45" r="1.5" opacity="0.6"/>
        <circle cx="70" cy="50" r="1.5" opacity="0.6"/>
        <circle cx="65" cy="55" r="1.5" opacity="0.6"/>
        <circle cx="58" cy="58" r="1.5" opacity="0.6"/>
        <circle cx="62" cy="38" r="1.5" opacity="0.6"/>
        <circle cx="72" cy="42" r="1.5" opacity="0.6"/>
      </g>
    </svg>
  );
};

// K'in glyph - 1 day
export const KinGlyph: React.FC<TimeUnitProps> = ({ 
  size = 32, 
  className = '', 
  color = 'currentColor' 
}) => {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 100 100" 
      className={className}
      fill={color}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* K'in - 1 day - Sun/day symbol */}
      <g>
        {/* Central sun */}
        <circle cx="50" cy="50" r="18" opacity="0.8"/>
        
        {/* Sun face */}
        <circle cx="45" cy="45" r="2" opacity="0.9"/>
        <circle cx="55" cy="45" r="2" opacity="0.9"/>
        <path d="M40 55 Q50 62, 60 55" stroke={color} strokeWidth="2" fill="none" opacity="0.8"/>
        
        {/* Four directional petals */}
        <ellipse cx="50" cy="25" rx="4" ry="8" opacity="0.7"/>
        <ellipse cx="75" cy="50" rx="8" ry="4" opacity="0.7"/>
        <ellipse cx="50" cy="75" rx="4" ry="8" opacity="0.7"/>
        <ellipse cx="25" cy="50" rx="8" ry="4" opacity="0.7"/>
        
        {/* Smaller rays */}
        <ellipse cx="65" cy="35" rx="3" ry="6" opacity="0.5" 
                 transform="rotate(45 65 35)"/>
        <ellipse cx="65" cy="65" rx="3" ry="6" opacity="0.5" 
                 transform="rotate(-45 65 65)"/>
        <ellipse cx="35" cy="35" rx="3" ry="6" opacity="0.5" 
                 transform="rotate(-45 35 35)"/>
        <ellipse cx="35" cy="65" rx="3" ry="6" opacity="0.5" 
                 transform="rotate(45 35 65)"/>
      </g>
    </svg>
  );
};