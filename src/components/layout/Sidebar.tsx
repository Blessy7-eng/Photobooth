import React from 'react';
import { Palette, LayoutTemplate, Sparkles, Smile, Image } from 'lucide-react';
import { useAppStore } from '../../stores/useAppStore';
import { motion } from 'motion/react';

const NAV_ITEMS = [
  { id: 'themes', icon: Palette, label: 'Themes' },
  { id: 'layouts', icon: LayoutTemplate, label: 'Layouts' },
  { id: 'filters', icon: Sparkles, label: 'Filters' },
  { id: 'poses', icon: Smile, label: 'Poses' },
  { id: 'gallery', icon: Image, label: 'Saved' },
] as const;

export function Sidebar() {
  const { activePanel, setActivePanel } = useAppStore();

  return (
    <nav className="w-[72px] bg-[var(--theme-sidebar-bg)] border-r border-[#1a1a1a]/10 flex flex-col items-center py-6 gap-3 z-20 transition-colors duration-300">
      {NAV_ITEMS.map(({ id, icon: Icon, label }) => {
        const isActive = activePanel === id;
        return (
          <motion.button
            key={id}
            whileTap={{ scale: [1, 0.92, 1.05, 1], transition: { duration: 0.2 } }}
            onClick={() => setActivePanel(isActive ? null : id)}
            className={`w-[52px] h-[52px] rounded-xl border-[2.5px] border-[var(--theme-frame)] flex flex-col items-center justify-center gap-0.5 transition-colors shadow-[3px_3px_0px_var(--theme-frame)] ${
              isActive 
                ? 'bg-[var(--theme-accent)] text-white' 
                : 'bg-white text-[var(--theme-text)] opacity-60 hover:opacity-100 hover:bg-gray-50'
            }`}
          >
            <Icon size={20} strokeWidth={isActive ? 2.5 : 2} />
            <span className={`text-[9px] font-bold ${isActive ? 'text-white' : 'text-inherit'}`}>{label}</span>
          </motion.button>
        );
      })}
    </nav>
  );
}
