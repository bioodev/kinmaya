import React from 'react';

interface IconProps {
  size?: number;
  className?: string;
  color?: string;
}

export const IkIcon: React.FC<IconProps> = ({ 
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
      {/* Ik - Viento - Espíritu y comunicación */}
      <g fill={color}>
        {/* Forma en T característica del glifo Ik */}
        <rect x="45" y="20" width="10" height="40" fillOpacity="0.8"/>
        <rect x="25" y="25" width="50" height="10" fillOpacity="0.8"/>
        
        {/* Líneas de viento (elementos curvos) */}
        <path d="M20 45 Q35 35, 45 45" stroke={color} strokeWidth="3" fill="none" strokeOpacity="0.6"/>
        <path d="M55 45 Q65 35, 80 45" stroke={color} strokeWidth="3" fill="none" strokeOpacity="0.6"/>
        
        {/* Espirales de viento */}
        <path d="M30 60 Q35 55, 40 60 Q35 65, 30 60" fillOpacity="0.5"/>
        <path d="M60 60 Q65 55, 70 60 Q65 65, 60 60" fillOpacity="0.5"/>
        
        {/* Puntos de energía espiritual */}
        <circle cx="35" cy="40" r="2" fillOpacity="0.7"/>
        <circle cx="50" cy="35" r="2" fillOpacity="0.7"/>
        <circle cx="65" cy="40" r="2" fillOpacity="0.7"/>
        
        {/* Líneas de comunicación (ondas) */}
        <path d="M25 70 Q30 65, 35 70 Q40 75, 45 70" stroke={color} strokeWidth="2" fill="none" strokeOpacity="0.4"/>
        <path d="M55 70 Q60 65, 65 70 Q70 75, 75 70" stroke={color} strokeWidth="2" fill="none" strokeOpacity="0.4"/>
      </g>
    </svg>
  );
};

export default IkIcon;