import React from 'react';

interface IconProps {
  size?: number;
  className?: string;
  color?: string;
}

export const AkbalIcon: React.FC<IconProps> = ({ 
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
      {/* Akbal - Noche/Oscuridad - Casa, introspección */}
      <g fill={color}>
        {/* Forma principal - casa/templo */}
        <path d="M30 70 L30 45 L50 25 L70 45 L70 70 Z" fillOpacity="0.8"/>
        
        {/* Techo triangular */}
        <path d="M25 50 L50 20 L75 50 L70 45 L50 25 L30 45 Z" fillOpacity="0.9"/>
        
        {/* Puerta/entrada */}
        <rect x="45" y="55" width="10" height="15" fillOpacity="0.3"/>
        
        {/* Ventanas - ojos de la casa */}
        <circle cx="40" cy="45" r="3" fillOpacity="0.4"/>
        <circle cx="60" cy="45" r="3" fillOpacity="0.4"/>
        
        {/* Elementos de noche - estrellas */}
        <circle cx="20" cy="30" r="1.5" fillOpacity="0.6"/>
        <circle cx="80" cy="25" r="1.5" fillOpacity="0.6"/>
        <circle cx="85" cy="40" r="1.5" fillOpacity="0.6"/>
        <circle cx="15" cy="45" r="1.5" fillOpacity="0.6"/>
        
        {/* Luna creciente */}
        <path d="M75 65 Q80 60, 80 65 Q80 70, 75 65" fillOpacity="0.5"/>
        
        {/* Base/plataforma */}
        <rect x="25" y="70" width="50" height="5" fillOpacity="0.6"/>
        
        {/* Decoraciones interiores - cruz maya */}
        <path d="M50 35 L50 50" stroke={color} strokeWidth="1.5" strokeOpacity="0.4"/>
        <path d="M42.5 42.5 L57.5 42.5" stroke={color} strokeWidth="1.5" strokeOpacity="0.4"/>
      </g>
    </svg>
  );
};

export default AkbalIcon;