import React from 'react';

interface IconProps {
  size?: number;
  className?: string;
  color?: string;
}

export const ImixIcon: React.FC<IconProps> = ({ 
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
      {/* Imix - Dragón/Cocodrilo - Elemento primordial */}
      <g fill={color}>
        {/* Cuerpo del dragón */}
        <path d="M20 50 Q30 30, 50 40 Q70 30, 80 50 Q70 70, 50 60 Q30 70, 20 50 Z" 
              fillOpacity="0.8"/>
        
        {/* Cabeza del dragón */}
        <circle cx="15" cy="45" r="8" />
        
        {/* Ojos */}
        <circle cx="13" cy="43" r="2" fill="white"/>
        <circle cx="17" cy="47" r="2" fill="white"/>
        
        {/* Escamas/puntos energéticos */}
        <circle cx="35" cy="45" r="3" fillOpacity="0.6"/>
        <circle cx="50" cy="40" r="3" fillOpacity="0.6"/>
        <circle cx="65" cy="45" r="3" fillOpacity="0.6"/>
        
        {/* Cola */}
        <path d="M80 50 Q85 45, 90 50 Q85 55, 80 50" fillOpacity="0.6"/>
        
        {/* Elementos de agua (círculos concéntricos) */}
        <circle cx="50" cy="65" r="8" fillOpacity="0.3"/>
        <circle cx="50" cy="65" r="5" fillOpacity="0.4"/>
        <circle cx="50" cy="65" r="2" fillOpacity="0.6"/>
      </g>
    </svg>
  );
};

export default ImixIcon;