import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { PoseItem } from '../../lib/poses';

interface Props {
  pose: PoseItem;
  onClose: () => void;
}

export function PoseGuideOverlay({ pose, onClose }: Props) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 12000); // auto-dismiss after 12 seconds
    return () => clearTimeout(timer);
  }, [pose, onClose]);

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }} 
      className="absolute inset-0 z-[60] pointer-events-none rounded-[inherit] overflow-hidden"
    >
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <StickFigure name={pose.name} />
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-[35%] bg-gradient-to-t from-black/65 to-transparent pointer-events-none" />
      
      <div className="absolute bottom-0 left-0 w-full p-4 flex flex-col pointer-events-auto">
         <div className="flex justify-between items-end gap-2">
            <div className="flex flex-col">
               <span className="text-white font-[700] text-[16px] leading-tight drop-shadow-md">
                 {pose.emoji} {pose.name}
               </span>
               <span className="text-white text-[13px] opacity-90 drop-shadow-md">
                 {pose.instruction}
               </span>
            </div>
            <button 
              onClick={onClose}
              className="mb-1 px-3 py-1.5 bg-[var(--theme-accent)] text-white text-[12px] font-bold rounded-full shadow-md active:scale-95 transition-transform shrink-0"
            >
              ✓ Got it!
            </button>
         </div>
      </div>
    </motion.div>
  );
}

function StickFigure({ name }: { name: string }) {
  // Simple stick figures based on keywords
  const n = name.toLowerCase();
  let d = "M50 20 A 10 10 0 1 1 50.01 20 M50 30 L 50 60 L 30 90 M 50 60 L 70 90 M 20 45 L 80 45"; // default standing
  
  if (n.includes('peace')) {
     d = "M50 20 A 10 10 0 1 1 50.01 20 M50 30 L 50 60 L 30 90 M 50 60 L 70 90 M 50 40 L 70 20 M 50 40 L 30 60";
  } else if (n.includes('lean') || n.includes('shoulder')) {
     d = "M40 20 A 10 10 0 1 1 40.01 20 M40 30 L 60 60 L 40 90 M 60 60 L 80 90 M 40 40 L 30 60 M 50 45 L 70 60";
  } else if (n.includes('sky') || n.includes('jump')) {
     d = "M50 15 A 10 10 0 1 1 50.01 15 M50 25 L 50 50 L 30 70 M 50 50 L 70 70 M 50 35 L 30 10 M 50 35 L 70 10";
  } else if (n.includes('cozy') || n.includes('hug')) {
     d = "M50 25 A 10 10 0 1 1 50.01 25 M50 35 L 50 70 L 35 90 M 50 70 L 65 90 M 50 45 C 30 50, 70 50, 50 45";
  }

  return (
    <svg viewBox="0 0 100 100" className="w-[120px] h-[120px] opacity-40">
       <path d={d} stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
}
