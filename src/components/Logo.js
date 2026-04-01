import React from 'react';

const Logo = ({ size = 40 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 60 60"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="yb-logo-svg"
  >
    <defs>
      <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#6C63FF" />
        <stop offset="50%" stopColor="#A855F7" />
        <stop offset="100%" stopColor="#EC4899" />
      </linearGradient>
    </defs>
    {/* Hexagon background */}
    <path
      d="M30 3L54.25 17V45L30 57L5.75 45V17L30 3Z"
      fill="url(#logoGrad)"
      opacity="0.12"
      stroke="url(#logoGrad)"
      strokeWidth="2"
    />
    {/* Y letter */}
    <text
      x="15"
      y="40"
      fontFamily="Orbitron, sans-serif"
      fontWeight="900"
      fontSize="22"
      fill="url(#logoGrad)"
    >
      Y
    </text>
    {/* B letter */}
    <text
      x="32"
      y="40"
      fontFamily="Orbitron, sans-serif"
      fontWeight="900"
      fontSize="22"
      fill="url(#logoGrad)"
    >
      B
    </text>
  </svg>
);

export default Logo;
