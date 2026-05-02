import React from 'react';
import { useAppStore } from '../../stores/useAppStore';
import { useCameraStore } from '../../stores/useCameraStore';
import { SlidePanel } from './SlidePanel';
import { LAYOUTS } from '../../lib/layouts';

export function LayoutsPanel() {
  const { layout, setLayout, setActivePanel } = useAppStore();
  const { clearPhotos } = useCameraStore();

  return (
    <SlidePanel title="Layouts" onClose={() => setActivePanel(null)}>
      <div className="flex flex-col gap-3">
        {LAYOUTS.map(l => (
          <button
            key={l.id}
            onClick={() => {
              setLayout(l.id);
              clearPhotos();
            }}
            className={`p-4 rounded-xl border-[2.5px] font-semibold text-left transition-all ${
              layout === l.id
                ? 'border-[#1a1a1a] bg-[#F07B84]/10 text-[#F07B84]' 
                : 'border-[#1a1a1a]/20 hover:border-[#1a1a1a]/50 text-gray-600'
            }`}
          >
            {l.name}
          </button>
        ))}
      </div>
    </SlidePanel>
  );
}
