import React from 'react';
import { useAppStore } from '../../stores/useAppStore';

export function ThemeOverlay() {
  const { theme } = useAppStore();

  if (theme === 'pink-dream' || !theme) return null;

  return (
    <div className="absolute inset-0 pointer-events-none z-[25] overflow-hidden rounded-[inherit]">
      {theme === 'space' && <SpaceTheme />}
      {theme === 'jungle' && <JungleTheme />}
      {theme === 'flower' && <FlowerTheme />}
      {theme === 'beach' && <BeachTheme />}
      {theme === 'under-sea' && <UnderSeaTheme />}
    </div>
  );
}

function SpaceTheme() {
  return (
    <>
      <svg className="absolute w-full h-full">
         {Array.from({length: 50}).map((_, i) => (
            <circle
               key={i}
               cx={`${Math.random() * 100}%`}
               cy={`${Math.random() * 100}%`}
               r={Math.random() * 1.5 + 0.5}
               fill="white"
               style={{
                 animation: `twinkle ${Math.random() * 4 + 2}s infinite ${Math.random() * 5}s`
               }}
            />
         ))}
      </svg>
      <svg className="absolute top-4 right-4 w-10 h-10 text-white fill-current" viewBox="0 0 24 24">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
      </svg>
      <svg className="absolute top-20 left-10 w-4 h-4 text-white fill-current" viewBox="0 0 24 24"><path d="M12 2L15 9L22 12L15 15L12 22L9 15L2 12L9 9L12 2Z"/></svg>
      <svg className="absolute bottom-1/4 right-1/4 w-6 h-6 text-white text-opacity-50 fill-current" viewBox="0 0 24 24"><path d="M12 2L15 9L22 12L15 15L12 22L9 15L2 12L9 9L12 2Z"/></svg>
      <svg className="absolute top-1/2 left-1/4 w-3 h-3 text-white text-opacity-70 fill-current" viewBox="0 0 24 24"><path d="M12 2L15 9L22 12L15 15L12 22L9 15L2 12L9 9L12 2Z"/></svg>
    </>
  );
}

function JungleTheme() {
  return (
    <>
      {/* Top Left Leaf */}
      <svg className="absolute top-0 left-0 w-32 h-32 text-[#2D5A27] fill-current opacity-80" viewBox="0 0 100 100">
        <path d="M0,0 Q60,10 80,40 Q90,70 100,100 T50,60 T0,0" />
        <path d="M0,0 Q30,50 10,90 Q-10,60 0,0" />
      </svg>
      {/* Bottom Right Leaf */}
      <svg className="absolute bottom-0 right-0 w-40 h-40 text-[#2D5A27] fill-current opacity-80 transform rotate-180" viewBox="0 0 100 100">
        <path d="M0,0 Q60,10 80,40 Q90,70 100,100 T50,60 T0,0" />
        <path d="M0,0 Q30,50 10,90 Q-10,60 0,0" />
      </svg>
      {/* Toucan Silhouette */}
      <svg className="absolute bottom-4 left-4 w-8 h-8 text-[#1A3A16] fill-current" viewBox="0 0 100 100">
         <path d="M30 60 Q 20 80 40 90 L 45 95 L 45 60 Z M 40 60 Q 50 30 70 30 Q 90 30 95 50 Q 80 55 60 55 Q 50 55 45 60 Z" />
         <circle cx="55" cy="40" r="3" fill="white" />
      </svg>
    </>
  );
}

function FlowerTheme() {
  return (
    <>
      {Array.from({length: 6}).map((_, i) => (
        <svg 
           key={i} 
           className="absolute bottom-[-20%] w-6 h-6 text-[#FF69B4] fill-current opacity-60" 
           viewBox="0 0 24 24"
           style={{
             left: `${Math.random() * 80 + 10}%`,
             animation: `drift ${Math.random() * 4 + 6}s infinite linear ${Math.random() * 6}s`
           }}
        >
          <path d="M12 2C12 2 15 8 15 12C15 16 12 20 12 20C12 20 9 16 9 12C9 8 12 2 12 2Z" />
        </svg>
      ))}
      <svg className="absolute top-0 left-0 w-full h-8 text-[#E91E8C] fill-none stroke-current" preserveAspectRatio="none" viewBox="0 0 400 20">
         <path d="M0,10 Q50,-10 100,10 T200,10 T300,10 T400,10" strokeWidth="2" />
         <circle cx="50" cy="8" r="4" fill="currentColor" />
         <circle cx="150" cy="12" r="4" fill="currentColor" />
         <circle cx="250" cy="8" r="4" fill="currentColor" />
         <circle cx="350" cy="12" r="4" fill="currentColor" />
      </svg>
    </>
  );
}

function BeachTheme() {
  return (
    <>
      {/* Palm Tree */}
      <svg className="absolute bottom-0 left-0 w-24 h-24 text-[#8B4513] fill-current" viewBox="0 0 100 100">
         <path d="M30 100 Q40 60 50 20 Q55 60 45 100 Z" />
         <path d="M50 20 Q20 10 10 30 Q30 25 50 20" fill="#2E8B57" />
         <path d="M50 20 Q80 10 90 30 Q70 25 50 20" fill="#2E8B57" />
         <path d="M50 20 Q10 40 5 60 Q30 40 50 20" fill="#2E8B57" />
         <path d="M50 20 Q90 40 95 60 Q70 40 50 20" fill="#2E8B57" />
         <circle cx="45" cy="25" r="4" fill="#654321" />
         <circle cx="55" cy="25" r="4" fill="#654321" />
      </svg>
      
      {/* Sun */}
      <svg className="absolute top-4 right-4 w-12 h-12 text-[#FFD700] fill-current" viewBox="0 0 100 100">
         <circle cx="50" cy="50" r="20" />
         {Array.from({length: 8}).map((_, i) => (
            <line 
              key={i} 
              x1="50" y1="20" x2="50" y2="5" 
              stroke="currentColor" strokeWidth="4" strokeLinecap="round" 
              transform={`rotate(${i * 45} 50 50)`} 
            />
         ))}
      </svg>
      
      {/* Seagulls */}
      <svg className="absolute top-12 left-1/4 w-8 h-4 text-white stroke-current fill-none" viewBox="0 0 100 50" strokeWidth="6" strokeLinecap="round">
         <path d="M10 20 Q 25 0 50 20 Q 75 0 90 20" />
      </svg>
      <svg className="absolute top-8 left-1/2 w-6 h-3 text-white stroke-current fill-none" viewBox="0 0 100 50" strokeWidth="6" strokeLinecap="round">
         <path d="M10 20 Q 25 0 50 20 Q 75 0 90 20" />
      </svg>
    </>
  );
}

function UnderSeaTheme() {
  return (
    <>
      <div className="absolute inset-0 z-0">
        {Array.from({length: 12}).map((_, i) => (
           <div 
             key={i}
             className="absolute bottom-[-10%] rounded-full border-2 border-white bg-white/20"
             style={{
               width: Math.random() * 10 + 5 + 'px',
               height: Math.random() * 10 + 5 + 'px',
               left: `${Math.random() * 100}%`,
               animation: `bubble ${Math.random() * 4 + 4}s infinite linear ${Math.random() * 4}s`
             }}
           />
        ))}
      </div>
      
      <svg className="absolute bottom-0 w-full h-20 text-[#00CED1] fill-current opacity-70" viewBox="0 0 100 20" preserveAspectRatio="none">
         <path d="M10,20 Q12,10 15,20 Z" />
         <path d="M30,20 Q35,5 40,20 Z" />
         <path d="M60,20 Q62,12 65,20 Z" fill="#FF7F50" />
         <path d="M80,20 Q85,0 90,20 Z" />
      </svg>
      
      <svg className="absolute top-10 w-10 h-6 text-[#20B2AA] fill-current" viewBox="0 0 100 60" style={{ animation: 'swim 12s infinite linear' }}>
         <path d="M20 30 Q40 10 80 30 Q40 50 20 30 Z" />
         <path d="M20 30 Q0 10 10 30 Q0 50 20 30 Z" />
      </svg>
      <svg className="absolute top-24 w-8 h-4 text-[#FFA07A] fill-current" viewBox="0 0 100 60" style={{ animation: 'swim 15s infinite linear 3s' }}>
         <path d="M20 30 Q40 10 80 30 Q40 50 20 30 Z" />
         <path d="M20 30 Q0 10 10 30 Q0 50 20 30 Z" />
      </svg>
    </>
  );
}
