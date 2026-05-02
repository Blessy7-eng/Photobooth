import React, { useState } from 'react';
import { useAppStore } from '../../stores/useAppStore';
import { useUserStore } from '../../stores/useUserStore';
import { SlidePanel } from './SlidePanel';
import { Settings, Volume2, Stamp, DownloadCloud, Image as ImageIcon, Palette, Trash2, LogOut } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { useNavigate } from 'react-router-dom';

export function SettingsPanel() {
  const { setActivePanel, soundEnabled, setSoundEnabled, watermarkEnabled, setWatermarkEnabled, autoSaveEnabled, setAutoSaveEnabled, layout, setLayout, theme, setTheme } = useAppStore();
  const { name, setName } = useUserStore();
  const [localName, setLocalName] = useState(name || '');
  const navigate = useNavigate();

  const handleSaveName = () => {
     setName(localName);
  };

  const clearAllData = async () => {
     if (!confirm("Are you sure you want to clear all local data? You will lose saved photos not synced to the cloud.")) return;
     localStorage.clear();
     window.location.reload();
  };

  return (
    <SlidePanel title="Settings ⚙️" onClose={() => setActivePanel(null)}>
      <div className="flex flex-col gap-6 pb-20">
        
        {/* Profile */}
        <section className="bg-gray-50 p-4 rounded-xl border border-gray-200">
           <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Profile</h4>
           <div className="flex gap-2">
             <input 
               type="text" 
               value={localName} 
               onChange={(e) => setLocalName(e.target.value)} 
               className="flex-1 bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-[var(--theme-accent)] transition-colors"
             />
             <button onClick={handleSaveName} className="bg-[var(--theme-accent)] text-white px-3 py-2 rounded-lg text-sm font-bold shadow-sm hover:brightness-110 active:scale-95 transition-all">Save</button>
           </div>
        </section>

        {/* Preferences */}
        <section className="bg-gray-50 p-4 rounded-xl border border-gray-200">
           <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Preferences</h4>
           
           <label className="flex items-center justify-between py-2 cursor-pointer group">
              <div className="flex items-center gap-3">
                 <Volume2 size={16} className="text-gray-500 group-hover:text-[var(--theme-accent)] transition-colors" />
                 <span className="text-sm font-medium">Shutter sounds</span>
              </div>
              <input type="checkbox" checked={soundEnabled} onChange={(e) => setSoundEnabled(e.target.checked)} className="accent-[var(--theme-accent)] w-4 h-4 cursor-pointer" />
           </label>

           <label className="flex items-center justify-between py-2 cursor-pointer group border-t border-gray-200">
              <div className="flex items-center gap-3">
                 <Stamp size={16} className="text-gray-500 group-hover:text-[var(--theme-accent)] transition-colors" />
                 <span className="text-sm font-medium">Name watermark</span>
              </div>
              <input type="checkbox" checked={watermarkEnabled} onChange={(e) => setWatermarkEnabled(e.target.checked)} className="accent-[var(--theme-accent)] w-4 h-4 cursor-pointer" />
           </label>

           <label className="flex items-center justify-between py-2 cursor-pointer group border-t border-gray-200">
              <div className="flex items-center gap-3">
                 <DownloadCloud size={16} className="text-gray-500 group-hover:text-[var(--theme-accent)] transition-colors" />
                 <span className="text-sm font-medium">Auto-save gallery</span>
              </div>
              <input type="checkbox" checked={autoSaveEnabled} onChange={(e) => setAutoSaveEnabled(e.target.checked)} className="accent-[var(--theme-accent)] w-4 h-4 cursor-pointer" />
           </label>
        </section>

        {/* Defaults */}
        <section className="bg-gray-50 p-4 rounded-xl border border-gray-200">
           <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Defaults</h4>
           
           <div className="flex items-center justify-between py-2">
              <div className="flex items-center gap-3">
                 <ImageIcon size={16} className="text-gray-500" />
                 <span className="text-sm font-medium">Layout</span>
              </div>
              <select value={layout} onChange={(e) => setLayout(e.target.value)} className="bg-white border border-gray-300 rounded-lg text-sm px-2 py-1 outline-none">
                 <option value="single">Single</option>
                 <option value="duo">Duo Split</option>
                 <option value="strip">Film Strip</option>
                 <option value="quad">Quad Grid</option>
                 <option value="polaroid">Polaroid</option>
              </select>
           </div>
           
           <div className="flex items-center justify-between py-2 border-t border-gray-200">
              <div className="flex items-center gap-3">
                 <Palette size={16} className="text-gray-500" />
                 <span className="text-sm font-medium">Theme</span>
              </div>
              <select value={theme} onChange={(e) => setTheme(e.target.value)} className="bg-white border border-gray-300 rounded-lg text-sm px-2 py-1 outline-none">
                 <option value="pink-dream">Pink Dream</option>
                 <option value="monochrome">Monochrome</option>
                 <option value="blueprint">Blueprint</option>
                 <option value="neon-nights">Neon Nights</option>
                 <option value="y2k-pop">Y2K Pop</option>
                 <option value="vintage-film">Vintage Film</option>
              </select>
           </div>
        </section>

        {/* Danger Zone */}
        <section className="bg-red-50 p-4 rounded-xl border border-red-100 flex flex-col gap-3">
           <button onClick={clearAllData} className="w-full flex items-center justify-center gap-2 py-2.5 bg-red-100 text-red-600 hover:bg-red-200 rounded-lg text-sm font-bold transition-colors">
              <Trash2 size={16} /> Clear all local data
           </button>
           <button onClick={async () => { await supabase.auth.signOut(); window.location.reload(); }} className="w-full flex items-center justify-center gap-2 py-2.5 bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 rounded-lg text-sm font-bold transition-colors">
              <LogOut size={16} /> Log Out
           </button>
        </section>
      </div>
    </SlidePanel>
  );
}
