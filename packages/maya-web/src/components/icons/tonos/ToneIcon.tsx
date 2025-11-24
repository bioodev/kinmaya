import React from 'react';

interface ToneIconProps {
  tone: number;
  size?: number;
  className?: string;
  color?: string;
  showNumber?: boolean;
  id?: string;
}

export const ToneIcon: React.FC<ToneIconProps> = ({
  tone,
  size = 32,
  className = '',
  color = 'currentColor',
  showNumber = true,
  id: customId
}) => {
  // Maya dot-bar notation system
  const getDotBarPattern = (number: number) => {
    const bars = Math.floor(number / 5);
    const dots = number % 5;
    return { bars, dots };
  };

  const { bars, dots } = getDotBarPattern(tone);
  const baseId = customId || `tone-${tone}`;
  const svgId = `${baseId}-svg`;
  const patternId = `${baseId}-pattern`;

  return (
    <svg
      id={svgId}
      width={size}
      height={size}
      viewBox="0 0 60 60"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={`Maya tone ${tone} - ${bars} bars and ${dots} dots representing ${tone} in dot-bar notation`}
    >
      <g id={patternId} fill={color}>
        {/* Background circle */}
        <circle 
          cx="30" 
          cy="30" 
          r="28" 
          fill="none" 
          stroke={color} 
          strokeWidth="2" 
          strokeOpacity="0.3"
        />
        
        {/* Draw bars (each represents 5) */}
        {Array.from({ length: bars }, (_, i) => (
          <rect
            key={`bar-${i}`}
            x="20"
            y={15 + i * 8}
            width="20"
            height="4"
            rx="2"
            fillOpacity="0.8"
          />
        ))}
        
        {/* Draw dots (each represents 1) */}
        {Array.from({ length: dots }, (_, i) => (
          <circle
            key={`dot-${i}`}
            cx={22 + i * 4}
            cy={45 - bars * 8}
            r="2"
            fillOpacity="0.8"
          />
        ))}
        
        {/* Number display if enabled */}
        {showNumber && (
          <text
            x="30"
            y="52"
            textAnchor="middle"
            fontSize="8"
            fill={color}
            fillOpacity="0.6"
          >
            {tone}
          </text>
        )}
      </g>
    </svg>
  );
};

// Individual tone components
export const Tone1: React.FC<Omit<ToneIconProps, 'tone'>> = (props) => 
  <ToneIcon tone={1} {...props} />;

export const Tone2: React.FC<Omit<ToneIconProps, 'tone'>> = (props) => 
  <ToneIcon tone={2} {...props} />;

export const Tone3: React.FC<Omit<ToneIconProps, 'tone'>> = (props) => 
  <ToneIcon tone={3} {...props} />;

export const Tone4: React.FC<Omit<ToneIconProps, 'tone'>> = (props) => 
  <ToneIcon tone={4} {...props} />;

export const Tone5: React.FC<Omit<ToneIconProps, 'tone'>> = (props) => 
  <ToneIcon tone={5} {...props} />;

export const Tone6: React.FC<Omit<ToneIconProps, 'tone'>> = (props) => 
  <ToneIcon tone={6} {...props} />;

export const Tone7: React.FC<Omit<ToneIconProps, 'tone'>> = (props) => 
  <ToneIcon tone={7} {...props} />;

export const Tone8: React.FC<Omit<ToneIconProps, 'tone'>> = (props) => 
  <ToneIcon tone={8} {...props} />;

export const Tone9: React.FC<Omit<ToneIconProps, 'tone'>> = (props) => 
  <ToneIcon tone={9} {...props} />;

export const Tone10: React.FC<Omit<ToneIconProps, 'tone'>> = (props) => 
  <ToneIcon tone={10} {...props} />;

export const Tone11: React.FC<Omit<ToneIconProps, 'tone'>> = (props) => 
  <ToneIcon tone={11} {...props} />;

export const Tone12: React.FC<Omit<ToneIconProps, 'tone'>> = (props) => 
  <ToneIcon tone={12} {...props} />;

export const Tone13: React.FC<Omit<ToneIconProps, 'tone'>> = (props) => 
  <ToneIcon tone={13} {...props} />;

export default ToneIcon;