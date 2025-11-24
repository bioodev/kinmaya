import React from 'react';

interface SVGProps {
  className?: string;
  style?: React.CSSProperties;
  [key: string]: any;
}

const Tone3: React.FC<SVGProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 200 200"
    width="1em"
    height="1em"
    {...props}
  >
    <circle fill="currentColor" r={15} cx={50} cy={170} />
    <circle fill="currentColor" r={15} cx={100} cy={170} />
    <circle fill="currentColor" r={15} cx={150} cy={170} />
  </svg>
);

export default Tone3;