import React from 'react';
import { useAppStore } from '../../stores/useAppStore';

export function LayoutFrame() {
  const { layout } = useAppStore();
  
  // Depending on the layout (e.g., 1x3, 2x2), we overlay grid lines
  return (
    <div className="absolute inset-x-0 inset-y-0 h-full w-full pointer-events-none z-10 mx-auto max-w-2xl aspect-[4/3]">
      {/* Simple border frame is handled by the CameraView's shadow and borders. We can add inner decorative overlays here. */}
      {layout === '2x2' && (
        <>
          <div className="absolute top-1/2 left-0 w-full h-[2px] bg-white opacity-50"></div>
          <div className="absolute top-0 left-1/2 w-[2px] h-full bg-white opacity-50"></div>
        </>
      )}
    </div>
  );
}
