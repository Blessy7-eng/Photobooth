import React, { useEffect, useRef, useState } from 'react';
import { useAppStore } from '../../stores/useAppStore';
import { SlidePanel } from './SlidePanel';
import { FILTERS, getFilterName } from '../../lib/filters';

const STICKERS_LIST = ["⭐","💖","✨","🌈","🎀","☁️","🌸","🌙","🦋","🌷","🍓","🍒","🍭","🍦","🥂","🎈","🎉","🧸","👑","💎","💌","🪩","🎧","🧿"];

export function FiltersPanel() {
  const { filter, setFilter, theme, setActivePanel, stickers, addSticker, removeSticker } = useAppStore();
  const previewRefs = useRef<(HTMLCanvasElement | null)[]>([]);
  const [activeTab, setActiveTab] = useState<'filters' | 'stickers'>('filters');

  useEffect(() => {
     if (activeTab === 'stickers') return;
     const video = document.querySelector('video');
     
     const loop = () => {
        if (video && video.readyState >= 2) {
           previewRefs.current.forEach((canvas, i) => {
              if (canvas && FILTERS[i]) {
                 const ctx = canvas.getContext('2d');
                 if (ctx) {
                    ctx.filter = FILTERS[i].cssFilter;
                    
                    const w = canvas.width;
                    const h = canvas.height;
                    const vRatio = video.videoWidth / video.videoHeight;
                    const cRatio = w / h;
                    let dx = 0, dy = 0, dw = w, dh = h;
                    
                    if (vRatio > cRatio) {
                        dw = h * vRatio;
                        dx = (w - dw) / 2;
                    } else {
                        dh = w / vRatio;
                        dy = (h - dh) / 2;
                    }
                    
                    ctx.drawImage(video, dx, dy, dw, dh);
                    
                    if (FILTERS[i].renderOverlay) {
                        ctx.filter = 'none';
                        FILTERS[i].renderOverlay!(ctx, w, h);
                    }
                 }
              }
           });
        }
     };
     
     const intervalId = setInterval(loop, 250);
     return () => clearInterval(intervalId);
  }, [activeTab]);

  return (
    <SlidePanel title="Accessorize ✨" onClose={() => setActivePanel(null)}>
      <div className="flex bg-gray-100 rounded-full p-1 mb-6 border-[2px] border-[var(--theme-frame)] shadow-[inset_0_2px_4px_rgba(0,0,0,0.05)]">
        <button 
          onClick={() => setActiveTab('filters')} 
          className={`flex-1 py-1.5 text-sm font-bold rounded-full transition-all ${activeTab === 'filters' ? 'bg-white shadow-sm text-[var(--theme-accent)]' : 'text-gray-500 hover:text-gray-700'}`}
        >
          Filters
        </button>
        <button 
          onClick={() => setActiveTab('stickers')} 
          className={`flex-1 py-1.5 text-sm font-bold rounded-full transition-all ${activeTab === 'stickers' ? 'bg-white shadow-sm text-[var(--theme-accent)]' : 'text-gray-500 hover:text-gray-700'}`}
        >
          Stickers
        </button>
      </div>

      {activeTab === 'filters' ? (
        <div className="grid grid-cols-2 gap-4 pb-20">
          {FILTERS.map((f, index) => {
            const isActive = filter === f.id;
            return (
               <button
                 key={f.id}
                 onClick={() => setFilter(f.id)}
                 className="flex flex-col items-center gap-2 group outline-none"
               >
                 <div className={`relative w-[80px] h-[80px] rounded-full transition-all flex items-center justify-center p-[4px] ${
                    isActive ? 'bg-[var(--theme-accent)] shadow-[0_0_12px_var(--theme-accent)]' : 'bg-transparent hover:bg-gray-200'
                 }`}>
                    <canvas 
                      ref={el => previewRefs.current[index] = el}
                      width={80}
                      height={80}
                      className="w-full h-full rounded-full object-cover bg-gray-100"
                    />
                 </div>
                 <span className={`text-[12px] font-bold ${isActive ? 'text-[var(--theme-accent)]' : 'text-[var(--theme-text)] opacity-70 group-hover:opacity-100'}`}>
                    {getFilterName(f.id, theme)}
                 </span>
               </button>
            )
          })}
        </div>
      ) : (
        <div className="grid grid-cols-4 gap-3 pb-20">
          {STICKERS_LIST.map((emoji, index) => (
            <button
              key={index}
              onClick={() => addSticker(emoji)}
              disabled={stickers.length >= 6}
              className="aspect-square bg-gray-50 hover:bg-gray-100 border-[2px] border-transparent hover:border-[var(--theme-frame)] rounded-xl flex items-center justify-center text-3xl transition-all active:scale-95 disabled:opacity-50"
            >
              {emoji}
            </button>
          ))}
          <p className="col-span-4 text-xs text-center text-gray-500 font-medium mt-4">Tap to add • Max 6 stickers</p>
        </div>
      )}
    </SlidePanel>
  );
}
