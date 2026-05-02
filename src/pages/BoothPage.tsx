import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sidebar } from '../components/layout/Sidebar';
import { RightStrip } from '../components/layout/RightStrip';
import { CameraView } from '../components/camera/CameraView';
import { LayoutFrame } from '../components/camera/LayoutFrame';
import { ShutterControls } from '../components/camera/ShutterControls';
import { useUserStore } from '../stores/useUserStore';
import { useAppStore } from '../stores/useAppStore';
import { AnimatePresence } from 'motion/react';
import { Avatar } from '../components/ui/Avatar';
import { Logo } from '../components/ui/Logo';

// Panels
import { ThemesPanel } from '../components/panels/ThemesPanel';
import { LayoutsPanel } from '../components/panels/LayoutsPanel';
import { FiltersPanel } from '../components/panels/FiltersPanel';
import { PosesPanel } from '../components/panels/PosesPanel';
import { GalleryPanel } from '../components/panels/GalleryPanel';
import { SettingsPanel } from '../components/panels/SettingsPanel';

export function BoothPage() {
  const { name } = useUserStore();
  const navigate = useNavigate();
  const { activePanel, setActivePanel } = useAppStore();

  useEffect(() => {
    if (!name) {
      navigate('/name');
    }
  }, [name, navigate]);

  const renderPanel = () => {
    switch (activePanel) {
      case 'themes': return <ThemesPanel key="themes" />;
      case 'layouts': return <LayoutsPanel key="layouts" />;
      case 'filters': return <FiltersPanel key="filters" />;
      case 'poses': return <PosesPanel key="poses" />;
      case 'gallery': return <GalleryPanel key="gallery" />;
      case 'settings': return <SettingsPanel key="settings" />;
      default: return null;
    }
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden text-[var(--theme-text)]">
      {/* Header */}
      <header className="h-20 px-8 flex items-center justify-between z-10 shrink-0">
        <div>
          <Logo className="w-28" />
        </div>
        <div className="flex items-center gap-4 cursor-pointer group" onClick={() => setActivePanel(activePanel === 'settings' ? null : 'settings')}>
          <div className="text-right group-hover:opacity-80 transition-opacity">
            <p className="text-xs font-semibold opacity-60 uppercase tracking-widest">Artist</p>
            <p className="text-sm font-bold">{name}</p>
          </div>
          <div className="group-hover:scale-105 active:scale-95 transition-transform"><Avatar name={name} /></div>
        </div>
      </header>

      {/* Main Area */}
      <main className="flex-1 flex overflow-hidden relative">
        {/* Sidebar */}
        <Sidebar />

        {/* Slide-in Panels layered above the rest of the UI but next to sidebar */}
        <AnimatePresence>
          {activePanel && renderPanel()}
        </AnimatePresence>

        {/* Main Content Area */}
        <section className="flex-1 flex flex-col p-6 items-center justify-center relative z-0">
          <div className="relative w-full max-w-2xl pt-4">
            <CameraView />
            <LayoutFrame />
          </div>

          <div className="mt-8">
            <ShutterControls />
          </div>
        </section>

        {/* Right Strip */}
        <RightStrip />
      </main>

      {/* Footer */}
      <footer className="h-12 px-8 flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.2em] opacity-40 shrink-0 pointer-events-none">
        <span>Imagina AI Engine v2.0</span>
        <span>Processing in 4K resolution</span>
        <span>Session: #8812-B</span>
      </footer>
    </div>
  );
}
