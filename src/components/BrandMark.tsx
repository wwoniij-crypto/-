import React from 'react';

interface BrandMarkProps {
  size?: number;
  className?: string;
}

export const BrandMark: React.FC<BrandMarkProps> = ({ size = 32, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect width="64" height="64" rx="14" fill="#283D2D" />
    <path
      d="M32 12L49 17.5V31.5C49 41.8 41.6 50.2 32 53.5C22.4 50.2 15 41.8 15 31.5V17.5L32 12Z"
      stroke="#FFFFFF"
      strokeWidth="3.2"
      strokeLinejoin="round"
    />
    <rect x="28.5" y="23" width="7" height="19" rx="1.4" fill="#FFFFFF" />
    <rect x="22.5" y="29" width="19" height="7" rx="1.4" fill="#FFFFFF" />
  </svg>
);
