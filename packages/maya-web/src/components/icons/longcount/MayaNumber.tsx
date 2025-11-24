import React from 'react';

interface MayaNumberProps {
  number: number;
  size?: number;
  className?: string;
  color?: string;
  vertical?: boolean;
}

export const MayaNumber: React.FC<MayaNumberProps> = ({ 
  number, 
  size = 40, 
  className = '', 
  color = 'currentColor',
  vertical = true
}) => {
  // Convert number to Maya dot-bar system
  const getMayaDotBarSystem = (num: number) => {
    if (num === 0) {
      return { shell: true, bars: 0, dots: 0 };
    }
    
    const bars = Math.floor(num / 5);
    const dots = num % 5;
    return { shell: false, bars, dots };
  };

  const { shell, bars, dots } = getMayaDotBarSystem(number);

  const dotSize = size * 0.08;
  const barWidth = size * 0.4;
  const barHeight = size * 0.06;
  const spacing = size * 0.1;

  return (
    <svg 
      width={size} 
      height={size} 
      viewBox={`0 0 ${size} ${size}`}
      className={className}
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      <g fill={color}>
        {/* Shell for zero */}
        {shell && (
          <ellipse 
            cx={size / 2} 
            cy={size / 2} 
            rx={size * 0.2} 
            ry={size * 0.15}
            fill="none"
            stroke={color}
            strokeWidth="2"
          />
        )}
        
        {!shell && vertical && (
          <>
            {/* Bars (bottom to top) */}
            {Array.from({ length: bars }, (_, i) => (
              <rect
                key={`bar-${i}`}
                x={(size - barWidth) / 2}
                y={size * 0.7 - i * (barHeight + spacing)}
                width={barWidth}
                height={barHeight}
                rx={barHeight / 4}
                fillOpacity="0.9"
              />
            ))}
            
            {/* Dots (above bars) */}
            {Array.from({ length: dots }, (_, i) => (
              <circle
                key={`dot-${i}`}
                cx={size * 0.3 + i * (dotSize * 2.5)}
                cy={size * 0.3 - bars * (barHeight + spacing)}
                r={dotSize}
                fillOpacity="0.9"
              />
            ))}
          </>
        )}

        {!shell && !vertical && (
          <>
            {/* Bars (left to right) */}
            {Array.from({ length: bars }, (_, i) => (
              <rect
                key={`bar-${i}`}
                x={size * 0.2 + i * (barHeight + spacing)}
                y={(size - barWidth) / 2}
                width={barHeight}
                height={barWidth}
                rx={barHeight / 4}
                fillOpacity="0.9"
              />
            ))}
            
            {/* Dots (after bars) */}
            {Array.from({ length: dots }, (_, i) => (
              <circle
                key={`dot-${i}`}
                cx={size * 0.2 + bars * (barHeight + spacing) + spacing + i * (dotSize * 2.5)}
                cy={size / 2}
                r={dotSize}
                fillOpacity="0.9"
              />
            ))}
          </>
        )}
      </g>
    </svg>
  );
};

export default MayaNumber;