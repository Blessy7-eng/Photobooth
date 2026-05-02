import React from 'react';

interface CloudShapeProps {
    className?: string;
    children?: React.ReactNode;
}

export function CloudShape({ className = "", children }: CloudShapeProps) {
  return (
    <div className={`relative flex items-center justify-center w-[300px] max-w-full ${className}`}>
      <div className="relative w-full pb-[40%] flex items-center justify-center">
        <div className="absolute inset-0 flex items-center justify-center">
            {/* White backdrops to ensure inner color handles mix-blend-darken properly */}
            <div className="absolute top-[48%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[75%] h-[60%] bg-white rounded-[100px] blur-md pointer-events-none"></div>
            
            <img src="/cloud.png" alt="Cloud" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[450px] object-contain pointer-events-none mix-blend-darken" />
            
            {children && (
              <div className="relative z-10 w-full flex items-center justify-center mt-1">
                {children}
              </div>
            )}
        </div>
      </div>
    </div>
  );
}
