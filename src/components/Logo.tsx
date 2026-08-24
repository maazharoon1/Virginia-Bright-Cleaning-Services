import React from 'react';
import logo from '../assets/images/logo.jpg';
interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'full' | 'compact' | 'badge';
  onClick?: () => void;
}

export const Logo: React.FC<LogoProps> = ({
  className = '',
  size = 'md',
  variant = 'full',
  onClick,
}) => {
  const sizeStyles = {
    sm: 'h-10 w-10',
    md: 'h-14 w-14',
    lg: 'h-24 w-24',
    xl: 'h-36 w-36',
  };

  return (
    <div 
      className={`inline-flex items-center gap-3 select-none cursor-pointer group ${className}`}
      onClick={onClick}
      id="brand-logo-container"
    >
      <div className="relative overflow-hidden rounded-2xl bg-white p-1 shadow-sm border border-slate-200/80 group-hover:border-pink-300 transition-colors">
        <img
          src={logo}
          alt="Virginia Bright Cleaning Service"
          referrerPolicy="no-referrer"
          className={`${sizeStyles[size]} object-contain rounded-xl transition-transform duration-300 group-hover:scale-105`}
        />
      </div>

      {variant === 'compact' && (
        <div className="hidden sm:flex flex-col">
          <div className="flex items-center gap-1.5 leading-tight">
            <span className="text-lg font-black text-slate-900 tracking-tight font-heading">Virginia</span>
            <span className="text-lg font-black text-pink-600 tracking-tight font-heading">Bright</span>
          </div>
          <span className="text-[10px] font-bold text-sky-700 tracking-widest uppercase">
            Cleaning Service • Miami, FL
          </span>
        </div>
      )}
    </div>
  );
};

