import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'icon' | 'circle' | 'capture';
  children: React.ReactNode;
  className?: string;
  type?: 'submit' | 'reset' | 'button';
  onClick?: any;
}

export function Button({ variant = 'primary', className = '', children, ...props }: ButtonProps) {
  const baseClasses = "flex items-center justify-center font-semibold transition-all active:translate-y-1 active:translate-x-1 outline-none";
  
  const variants = {
    primary: "bg-[#F07B84] border-[2.5px] border-[#1a1a1a] shadow-[4px_4px_0px_#1a1a1a] active:shadow-none text-white rounded-full px-8 py-3.5 hover:bg-opacity-90",
    icon: "bg-white border-[2.5px] border-[#1a1a1a] shadow-[3px_3px_0px_#1a1a1a] active:shadow-none rounded-xl text-gray-500 hover:text-[#1a1a1a]",
    circle: "bg-white border-[2.5px] border-[#1a1a1a] shadow-[4px_4px_0px_#1a1a1a] active:shadow-none rounded-full text-[#1a1a1a] hover:bg-gray-50",
    capture: "bg-[#E53935] rounded-full text-white w-[60px] h-[60px] border-[3px] border-white ring-[1.5px] ring-[#1a1a1a]"
  };

  return (
    <button className={`${baseClasses} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
