import React from 'react';

interface IconProps {
  size?: number;
  className?: string;
  color?: string;
}

export const ChicchanIcon: React.FC<IconProps> = ({ 
  size = 24, 
  className = '', 
  color = 'currentColor' 
}) => {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 100 100" 
      className={className}
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Chicchan - Serpiente celestial - Kundalini, energía */}
      <g fill={color}>
        {/* Cuerpo principal ondulante */}
        <path d="M15 50 Q25 30, 40 45 Q55 60, 70 40 Q85 25, 95 45" 
              stroke={color} strokeWidth="8" fill="none" strokeOpacity="0.8"/>
        
        {/* Cabeza celestial */}
        <circle cx="95" cy="45" r="10" fillOpacity="0.9"/>
        
        {/* Ojos cósmicos */}
        <circle cx="92" cy="42" r="2" fill="white"/>
        <circle cx="98" cy="42" r="2" fill="white"/>
        <circle cx="92" cy="42" r="1" fill="black"/>
        <circle cx="98" cy="42" r="1" fill="black"/>
        
        {/* Corona/rayos celestiales */}
        <path d="M90 35 L88 30 M95 33 L95 28 M100 35 L102 30" 
              stroke={color} strokeWidth="2" fill="none"/>
        
        {/* Patrones de escamas celestiales */}
        <circle cx="25" cy="40" r="3" fillOpacity="0.6"/>
        <circle cx="40" cy="45" r="3" fillOpacity="0.6"/>
        <circle cx="55" cy="50" r="3" fillOpacity="0.6"/>
        <circle cx="70" cy="40" r="3" fillOpacity="0.6"/>
        
        {/* Energía kundalini (espirales) */}
        <path d="M20 65 Q25 60, 30 65 Q25 70, 20 65" fillOpacity="0.5"/>
        <path d="M45 70 Q50 65, 55 70 Q50 75, 45 70" fillOpacity="0.5"/>
        <path d="M70 60 Q75 55, 80 60 Q75 65, 70 60" fillOpacity="0.5"/>
        
        {/* Cola en espiral energética */}
        <path d="M15 50 Q10 45, 15 40 Q20 45, 15 50 Q10 55, 15 60" 
              fillOpacity="0.7" stroke={color} strokeWidth="2" fill="none"/>
        
        {/* Chakras/centros energéticos */}
        <circle cx="30" cy="25" r="2" fillOpacity="0.4"/>
        <circle cx="50" cy="20" r="2" fillOpacity="0.4"/>
        <circle cx="70" cy="25" r="2" fillOpacity="0.4"/>
      </g>
    </svg>
  );
};

export default ChicchanIcon;