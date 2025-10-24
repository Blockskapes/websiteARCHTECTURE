
import React from 'react';

interface LogoProps {
  className?: string;
}

const Logo: React.FC<LogoProps> = ({ className }) => {
  return (
    <div className={`flex items-center ${className}`}>
      <svg width="32" height="32" viewBox="0 0 100 100" className="mr-2">
        <rect width="100" height="100" rx="20" className="fill-emerald-500" />
        <path d="M30 70 V 30 H 70 V 45 H 50 V 70 H 30 Z" fill="white" />
      </svg>
      <span className="font-poppins text-xl font-extrabold text-slate-900 dark:text-white">
        BLOCK-SKAPE <span className="text-emerald-500 font-bold">STUDIO</span>
      </span>
    </div>
  );
};

export default Logo;
