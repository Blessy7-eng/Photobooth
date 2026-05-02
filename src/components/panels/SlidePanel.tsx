import React from 'react';
import { motion } from 'motion/react';
import { X } from 'lucide-react';

interface SlidePanelProps {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}

export function SlidePanel({ title, onClose, children }: SlidePanelProps) {
  return (
    <motion.div
      initial={{ x: -300, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: -300, opacity: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 26 }}
      className="absolute top-0 left-[72px] h-full w-[280px] bg-white/95 backdrop-blur-md border-r border-[var(--theme-frame)] shadow-[4px_0_12px_rgba(0,0,0,0.1)] z-10 flex flex-col"
    >
      <div className="p-5 flex items-center justify-between border-b border-[#1a1a1a]/10">
        <h3 className="font-bold text-lg text-[#2D2D2D]">{title}</h3>
        <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-lg transition-colors">
          <X size={18} className="text-[#888]" />
        </button>
      </div>
      <div className="p-5 flex-1 overflow-y-auto">
        {children}
      </div>
    </motion.div>
  );
}
