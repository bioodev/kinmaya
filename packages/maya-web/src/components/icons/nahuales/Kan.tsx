import React from 'react';

interface IconProps {
  size?: number;
  className?: string;
  color?: string;
}

export const KanIcon: React.FC<IconProps> = ({ 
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
      {/* Kan - Serpiente - Fuerza vital, sabiduría */}
      <g fill={color}>
        {/* Cuerpo serpenteante de la serpiente */}
        <path d="M20 30 Q35 20, 50 35 Q65 50, 80 35 Q75 45, 60 50 Q45 55, 30 45 Q25 40, 20 30" 
              fillOpacity="0.8"/>
        
        {/* Cabeza de la serpiente */}
        <ellipse cx="85" cy="35" rx="8" ry="6" fillOpacity="0.9"/>
        
        {/* Ojo de la serpiente */}
        <circle cx="85" cy="33" r="2.5" fill="white"/>
        <circle cx="86" cy="32" r="1" fill="black"/>
        
        {/* Lengua bífida */}
        <path d="M93 35 L97 33 M93 35 L97 37" stroke={color} strokeWidth="1.5" fill="none"/>
        
        {/* Escamas/patrones en el cuerpo */}
        <circle cx="30" cy="35" r="2.5" fillOpacity="0.6"/>
        <circle cx="45" cy="40" r="2.5" fillOpacity="0.6"/>
        <circle cx="60" cy="45" r="2.5" fillOpacity="0.6"/>
        <circle cx="40" cy="50" r="2.5" fillOpacity="0.6"/>
        
        {/* Cola en espiral */}
        <path d="M20 30 Q15 25, 20 20 Q25 25, 20 30" fillOpacity="0.7"/>
        
        {/* Elementos de sabiduría - puntos de conocimiento */}
        <circle cx="25" cy="60" r="1.5" fillOpacity="0.5"/>
        <circle cx="35" cy="65" r="1.5" fillOpacity="0.5"/>
        <circle cx="45" cy="70" r="1.5" fillOpacity="0.5"/>
        <circle cx="55" cy="65" r="1.5" fillOpacity="0.5"/>
        <circle cx="65" cy="60" r="1.5" fillOpacity="0.5"/>
        
        {/* Patrón diamante en la parte inferior */}
        <path d="M50 75 L55 80 L50 85 L45 80 Z" fillOpacity="0.4"/>
      </g>
    </svg>
  );
};

export default KanIcon;