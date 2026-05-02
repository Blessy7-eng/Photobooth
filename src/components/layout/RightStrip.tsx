import React from 'react';
import { useCameraStore } from '../../stores/useCameraStore';

export function RightStrip() {
  const { capturedPhotos } = useCameraStore();
  const maxSlots = 3; // Typically 3 or 4 photos

  return (
    <div className="w-[100px] bg-white/30 border-l border-[#1a1a1a]/10 py-6 px-4 flex flex-col items-center gap-4 overflow-y-auto z-20">
      {Array.from({ length: maxSlots }).map((_, i) => (
        <div 
          key={i} 
          className={`w-[68px] h-[68px] rounded-xl flex items-center justify-center overflow-hidden transition-all ${
            capturedPhotos[i] 
              ? 'border-[2.5px] border-[#1a1a1a] shadow-[2px_2px_0px_#1a1a1a] bg-white' 
              : 'border-[2px] border-dashed border-gray-400 bg-white/20'
          }`}
        >
          {capturedPhotos[i] ? (
            <img src={capturedPhotos[i]} alt={`Shot ${i + 1}`} className="w-full h-full object-cover" />
          ) : (
            <span className="text-gray-300 text-xs font-bold">{i + 1}</span>
          )}
        </div>
      ))}
    </div>
  );
}
