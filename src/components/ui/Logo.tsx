import React from 'react';

export function Logo({ className = "w-28", width, height }: { className?: string; width?: number | string; height?: number | string }) {
  return (
    <svg 
      viewBox="0 0 160 80" 
      className={className} 
      width={width} 
      height={height}
      preserveAspectRatio="xMidYMid meet"
    >
      <circle cx="50" cy="40" r="24" fill="#F4A7B9" />
      <circle cx="110" cy="35" r="20" fill="#E0EBF5" />
      <circle cx="80" cy="50" r="22" fill="#FDE8ED" />
      <text 
        x="80" y="50" 
        fontFamily="Nunito, system-ui, sans-serif" 
        fontWeight="900" 
        fontSize="34" 
        textAnchor="middle" 
        fill="#262626" 
        stroke="white" 
        strokeWidth="6" 
        strokeLinejoin="round"
        paintOrder="stroke fill"
      >
        Imagina
      </text>
    </svg>
  );
}
