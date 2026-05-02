import { create } from 'zustand';

interface AppState {
  theme: string;
  layout: string;
  filter: string;
  pose: string;
  activePanel: 'themes' | 'layouts' | 'filters' | 'poses' | 'gallery' | 'settings' | null;
  activePoseData: any | null;
  stickers: any[];
  watermarkEnabled: boolean;
  soundEnabled: boolean;
  autoSaveEnabled: boolean;
  setTheme: (theme: string) => void;
  setLayout: (layout: string) => void;
  setFilter: (filter: string) => void;
  setPose: (pose: string) => void;
  setActivePoseData: (data: any | null) => void;
  setActivePanel: (panel: 'themes' | 'layouts' | 'filters' | 'poses' | 'gallery' | 'settings' | null) => void;
  addSticker: (emoji: string) => void;
  removeSticker: (id: string) => void;
  updateSticker: (id: string, data: any) => void;
  setWatermarkEnabled: (val: boolean) => void;
  setSoundEnabled: (val: boolean) => void;
  setAutoSaveEnabled: (val: boolean) => void;
}

export const useAppStore = create<AppState>((set) => ({
  theme: localStorage.getItem('imagina_theme') || 'pink-dream',
  layout: localStorage.getItem('imagina_layout') || 'single',
  filter: 'none',
  pose: 'none',
  activePanel: null,
  activePoseData: null,
  stickers: [],
  watermarkEnabled: localStorage.getItem('imagina_watermark') !== 'false',
  soundEnabled: localStorage.getItem('imagina_sound') !== 'false',
  autoSaveEnabled: localStorage.getItem('imagina_autosave') !== 'false',
  setTheme: (theme) => {
    localStorage.setItem('imagina_theme', theme);
    document.body.setAttribute('data-theme', theme);
    set({ theme });
  },
  setLayout: (layout) => {
    localStorage.setItem('imagina_layout', layout);
    set({ layout });
  },
  setFilter: (filter) => set({ filter }),
  setPose: (pose) => set({ pose }),
  setActivePoseData: (data) => set({ activePoseData: data }),
  setActivePanel: (activePanel) => set({ activePanel }),
  addSticker: (emoji) => set((s) => {
    if (s.stickers.length >= 6) return s;
    return { stickers: [...s.stickers, { id: crypto.randomUUID(), emoji, x: 100, y: 100, scale: 1, angle: 0 }] };
  }),
  removeSticker: (id) => set((s) => ({ stickers: s.stickers.filter(st => st.id !== id) })),
  updateSticker: (id, data) => set((s) => ({ stickers: s.stickers.map(st => st.id === id ? { ...st, ...data } : st) })),
  setWatermarkEnabled: (val) => { localStorage.setItem('imagina_watermark', String(val)); set({ watermarkEnabled: val }); },
  setSoundEnabled: (val) => { localStorage.setItem('imagina_sound', String(val)); set({ soundEnabled: val }); },
  setAutoSaveEnabled: (val) => { localStorage.setItem('imagina_autosave', String(val)); set({ autoSaveEnabled: val }); },
}));
