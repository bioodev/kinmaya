import React from 'react';

interface SVGProps {
  className?: string;
  style?: React.CSSProperties;
  [key: string]: any;
}

const Tone13: React.FC<SVGProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 200 200"
    width="1em"
    height="1em"
    {...props}
  >
    <circle fill="currentColor" r={15} cx={50} cy={77} />
    <circle fill="currentColor" r={15} cx={100} cy={77} />
    <circle fill="currentColor" r={15} cx={150} cy={77} />
    <path fill="currentColor" d="M25 108h150v30H25zm0 47h150v30H25z" />
  </svg>
);

export default Tone13;