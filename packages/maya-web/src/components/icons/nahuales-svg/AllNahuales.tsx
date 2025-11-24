import React from 'react';

interface SVGProps {
  className?: string;
  style?: React.CSSProperties;
  [key: string]: any;
}

// Simple emoji-based nahual components for those without SVG
const createEmojiNahual = (emoji: string) =>
  React.forwardRef<HTMLDivElement, SVGProps>((props, ref) => (
    <div
      ref={ref}
      style={{
        fontSize: '1em',
        width: '1em',
        height: '1em',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        lineHeight: 1,
        ...props.style
      }}
      {...props}
    >
      {emoji}
    </div>
  ));

// Note: Toj, Tzi, and Ix now have authentic SVG components
// These are placeholders for the remaining ones that need SVG conversion
export const Aj = createEmojiNahual('🌾');
export const Tzikin = createEmojiNahual('🦅');
export const Ajmak = createEmojiNahual('🦉');
export const Noj = createEmojiNahual('🌍');
export const Tijax = createEmojiNahual('🔮');
export const Kawoq = createEmojiNahual('⛈️');
export const Ajpu = createEmojiNahual('☀️');

// Set display names
Aj.displayName = 'Aj';
Tzikin.displayName = 'Tzikin';
Ajmak.displayName = 'Ajmak';
Noj.displayName = 'Noj';
Tijax.displayName = 'Tijax';
Kawoq.displayName = 'Kawoq';
Ajpu.displayName = 'Ajpu';