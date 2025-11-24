import React from 'react';

interface SVGProps {
  className?: string;
  style?: React.CSSProperties;
  [key: string]: any;
}

const Iq: React.FC<SVGProps> = (props) => (
  <svg
    viewBox="0 0 200 200"
    xmlns="http://www.w3.org/2000/svg"
    width="1em"
    height="1em"
    {...props}
  >
    <rect
      x={25}
      y={25}
      width={151.112}
      height={110}
      fill="none"
      strokeWidth={10}
      stroke="currentColor"
      rx={25.062}
      ry={25.062}
    />
    <path
      style={{
        stroke: "currentColor",
        fill: "none",
        strokeWidth: 5,
      }}
      d="M65.71 51.216h72.281c15.829-.025 14.576 20.339 0 20.331h-26.284v27.108c-.357 16.646-19.346 16.012-19.713 0V71.547H65.71c-13.592.943-18.548-19.092 0-20.331Z"
    />
  </svg>
);

export default Iq;