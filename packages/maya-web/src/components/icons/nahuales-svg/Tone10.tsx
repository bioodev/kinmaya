import React from 'react';

interface SVGProps {
  className?: string;
  style?: React.CSSProperties;
  [key: string]: any;
}

const Tone10: React.FC<SVGProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 200 200"
    width="1em"
    height="1em"
    {...props}
  >
    <path fill="currentColor" d="M25 108h150v30H25zm0 47h150v30H25z" />
  </svg>
);

export default Tone10;