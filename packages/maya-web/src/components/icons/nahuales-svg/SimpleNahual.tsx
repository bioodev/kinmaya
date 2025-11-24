import React from 'react';

interface SVGProps {
  className?: string;
  style?: React.CSSProperties;
  [key: string]: any;
}

// Simple placeholder for nahuales
export const createSimpleNahual = (name: string, symbol: string) =>
  React.forwardRef<SVGSVGElement, SVGProps>((props, ref) => (
    <svg
      ref={ref}
      viewBox="0 0 200 200"
      xmlns="http://www.w3.org/2000/svg"
      width="1em"
      height="1em"
      {...props}
    >
      <circle
        cx={100}
        cy={100}
        r={80}
        fill="none"
        stroke="currentColor"
        strokeWidth={8}
      />
      <text
        x={100}
        y={110}
        textAnchor="middle"
        fontSize={24}
        fill="currentColor"
        fontFamily="serif"
      >
        {symbol}
      </text>
    </svg>
  ));