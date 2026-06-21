import React from 'react';

interface TaneLeafLogoProps {
  className?: string;
  fill?: string;
}

export default function TaneLeafLogo({ className = "w-10 h-10", fill = "currentColor" }: TaneLeafLogoProps) {
  return (
    <svg viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
      {/* Left Curve and Bottom Tail Sweep */}
      <path 
        d="M 50 10 
           C 15 35, 15 75, 50 95 
           C 60 88, 70 76, 75 68
           C 68 76, 55 85, 50 86
           C 25 70, 25 35, 50 14 Z" 
        fill={fill} 
      />
      {/* Right Curve Hooking Inward */}
      <path 
        d="M 50 10 
           C 70 25, 80 50, 65 70
           C 60 76, 52 82, 45 85
           C 50 75, 50 65, 55 55
           C 65 48, 60 25, 50 14 Z" 
        fill={fill} 
      />
    </svg>
  );
}
