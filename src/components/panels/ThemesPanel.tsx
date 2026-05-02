import React from 'react';
import { useAppStore } from '../../stores/useAppStore';
import { SlidePanel } from './SlidePanel';

export const THEMES = [
  { id: 'pink-dream', name: 'Pink Dream', color: '#FFF0F2' },
  { id: 'space', name: 'Space', color: '#0D0B24' },
  { id: 'jungle', name: 'Jungle', color: '#E8F5E0' },
  { id: 'flower', name: 'Flower', color: '#FFF5F8' },
  { id: 'beach', name: 'Beach', color: '#F5DEB3' }, // Simplified preview color
  { id: 'under-sea', name: 'Under Sea', color: '#0A3D62' },
];

export function ThemesPanel() {
  const { theme, setTheme, setActivePanel } = useAppStore();

  return (
    <SlidePanel title="Choose a Theme 🎨" onClose={() => setActivePanel(null)}>
      <div className="flex flex-col gap-3">
        {THEMES.map(t => {
          const isActive = theme === t.id;
          return (
             <button
               key={t.id}
               onClick={() => setTheme(t.id)}
               className={`w-full h-[72px] rounded-xl flex items-center p-3 border-[2.5px] transition-all bg-white shadow-sm ${
                 isActive 
                   ? 'border-l-[6px] border-[var(--theme-accent)] border-y-[2.5px] border-r-[2.5px] border-y-[#1a1a1a]/10 border-r-[#1a1a1a]/10 bg-[var(--theme-accent)]/10' 
                   : 'border-transparent hover:border-[#1a1a1a]/20'
               }`}
             >
               <div className="w-12 h-12 rounded-full shadow-inner border border-black/10 shrink-0" style={{ background: t.color }}></div>
               <span className="ml-4 font-[700] text-[#1a1a1a] flex-1 text-left">{t.name}</span>
               <span className={`text-xs font-bold px-3 py-1.5 rounded-full ${isActive ? 'bg-[var(--theme-accent)] text-white' : 'bg-gray-100 text-gray-500'}`}>
                  {isActive ? 'Active' : 'Apply'}
               </span>
             </button>
          )
        })}
      </div>
    </SlidePanel>
  );
}
