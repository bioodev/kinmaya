import React from 'react';

interface ToneImageProps {
  tone: number;
  size?: number;
  className?: string;
  color?: string;
}

export const ToneImage: React.FC<ToneImageProps> = ({
  tone,
  size = 32,
  className = '',
  color
}) => {
  // Validate tone range
  if (tone < 1 || tone > 13) {
    return null;
  }

  return (
    <img
      src={`/images/tonos/tone${tone}.gif`}
      alt={`Tono Maya ${tone}`}
      width={size}
      height={size}
      className={`tone-image ${className}`}
      style={{
        filter: color ? `hue-rotate(${getHueRotationForColor(color)}deg)` : undefined,
        maxWidth: size,
        maxHeight: size,
        objectFit: 'contain'
      }}
    />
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

export default ToneImage;