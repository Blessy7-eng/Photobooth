import React, { useRef, useState, useEffect } from 'react';
import Webcam from 'react-webcam';
import { RefreshCcw } from 'lucide-react';
import { useCameraStore } from '../../stores/useCameraStore';
import { useAppStore } from '../../stores/useAppStore';
import { getLayoutSpec } from '../../lib/layouts';
import { motion, AnimatePresence } from 'motion/react';
import { ThemeOverlay } from './ThemeOverlay';
import { FILTERS, applyFilterToDataUrl } from '../../lib/filters';
import { PoseGuideOverlay } from './PoseGuideOverlay';
import { StickerOverlay } from './StickerOverlay';

export function CameraView() {
  const webcamRef = useRef<Webcam>(null);
  const [facingMode, setFacingMode] = useState<'user' | 'environment'>('user');
  const [cameraError, setCameraError] = useState(false);
  const { currentSlot, capturedPhotos, setCapturePhotoFunc, isCountingDown, countdownValue, flash } = useCameraStore();
  const { layout, filter, activePoseData, setActivePoseData } = useAppStore();

  const spec = getLayoutSpec(layout);
  const activeFilterDef = FILTERS.find(f => f.id === filter) || FILTERS[0];

  useEffect(() => {
    setCapturePhotoFunc(async () => {
        const raw = webcamRef.current?.getScreenshot();
        if (!raw) return null;
        return await applyFilterToDataUrl(raw, filter);
    });
  }, [setCapturePhotoFunc, filter]);

  const isDone = currentSlot >= spec.slots.length;
  const activeSlot = spec.slots[Math.min(currentSlot, spec.slots.length - 1)];

  return (
    <div className="relative flex items-center justify-center w-full h-[500px]">
       {cameraError && (
          <div className="absolute z-50 inset-0 flex flex-col items-center justify-center bg-white/90 rounded-3xl">
             <p className="font-bold text-lg text-[#1a1a1a]">Please allow camera access 📷</p>
             <button onClick={() => setCameraError(false)} className="mt-4 px-6 py-2 bg-[#F07B84] text-white font-bold rounded-full border-[2.5px] border-[#1a1a1a] shadow-[2px_2px_0px_#1a1a1a]">
               Retry
             </button>
          </div>
       )}

       <div 
         className="relative transition-all duration-300 pointer-events-none border-[3px] border-[var(--theme-frame)] shadow-[var(--theme-frame-shadow)]" 
         style={{ width: spec.width, height: spec.height, borderRadius: spec.isCircle ? '50%' : `${spec.borderRadius}px` }}
       >
          <div className="absolute inset-0 bg-transparent rounded-[inherit] pointer-events-auto overflow-hidden">
              {/* Live Camera Masked to Active Slot */}
              {/* @ts-ignore: Temporary ignore for WebcamProps missing optional fields */}
              <Webcam 
                 ref={webcamRef}
             audio={false}
             screenshotFormat="image/jpeg"
             screenshotQuality={0.95}
             videoConstraints={{ facingMode }}
             mirrored={facingMode === 'user'}
             onUserMediaError={() => setCameraError(true)}
             className={`absolute object-cover transition-none ${isDone ? 'opacity-0' : 'opacity-100'}`}
             style={{
                left: activeSlot.x,
                top: activeSlot.y,
                width: activeSlot.w,
                height: activeSlot.h,
                borderRadius: spec.isCircle && currentSlot < spec.slots.length ? '50%' : `${activeSlot.borderRadius}px`,
                border: '3px solid var(--theme-frame)',
                boxShadow: '0 0 0 3px var(--theme-accent)',
                zIndex: 15,
                filter: activeFilterDef.cssFilter
             }}
          />

          {/* Live Camera Filter Overlay */}
          {!isDone && activeFilterDef.overlayCss && (
             <div 
                className="absolute pointer-events-none transition-all duration-300"
                style={{
                   left: activeSlot.x, top: activeSlot.y, width: activeSlot.w, height: activeSlot.h,
                   borderRadius: spec.isCircle ? '50%' : `${activeSlot.borderRadius}px`,
                   zIndex: 16,
                   ...activeFilterDef.overlayCss
                }}
             />
          )}

          {/* Slots Overlay */}
          {spec.slots.map((s, i) => {
             const photo = capturedPhotos[i];
             const isActive = i === currentSlot;
             
             return (
               <div 
                 key={i}
                 className="absolute box-border bg-white transition-all duration-300"
                 style={{
                   left: s.x, top: s.y, width: s.w, height: s.h,
                   borderRadius: spec.isCircle ? '50%' : `${s.borderRadius}px`,
                   border: '3px solid var(--theme-frame)',
                   overflow: 'hidden',
                   zIndex: photo ? 20 : (isActive ? 0 : 10)
                 }}
               >
                 {photo ? (
                    <motion.img 
                      initial={{ scale: 0.85 }} 
                      animate={{ scale: 1 }} 
                      transition={{ duration: 0.3, type: 'spring' }} 
                      src={photo} 
                      className="w-full h-full object-cover" 
                    />
                 ) : (
                    <div className="w-full h-full bg-white opacity-40"></div>
                 )}
               </div>
             )
          })}
          
          {/* Flash Overlay */}
          <AnimatePresence>
            {flash && (
               <motion.div 
                 initial={{ opacity: 0 }} 
                 animate={{ opacity: 1 }} 
                 exit={{ opacity: 0 }} 
                 transition={{ duration: 0.05 }}
                 className="absolute inset-0 bg-white z-[100] pointer-events-none rounded-2xl"
               />
            )}
          </AnimatePresence>

          {/* Countdown Overlay */}
              <AnimatePresence>
            {isCountingDown && (
                <motion.div 
                   initial={{ opacity: 0, scale: 0.8 }}
                   animate={{ opacity: 1, scale: 1 }}
                   exit={{ opacity: 0, scale: 1.2 }}
                   className="absolute z-40 flex items-center justify-center text-[80px] font-bold text-[var(--theme-accent)]"
                   style={{
                      left: activeSlot.x, top: activeSlot.y, width: activeSlot.w, height: activeSlot.h,
                      textShadow: '0 4px 12px rgba(0, 0, 0, 0.4)'
                   }}
                >
                   {countdownValue}
                   <svg className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none" viewBox="0 0 100 100">
                      <motion.circle 
                        cx="50" cy="50" r="46" 
                        fill="none" 
                        stroke="var(--theme-accent)" 
                        strokeWidth="4"
                        strokeDasharray="289"
                        initial={{ strokeDashoffset: 0 }}
                        animate={{ strokeDashoffset: 289 }}
                        transition={{ duration: 3, ease: 'linear' }}
                      />
                   </svg>
                </motion.div>
            )}
          </AnimatePresence>

          <ThemeOverlay />
          
          <StickerOverlay />

          {/* Pose Guide Overlay */}
          <AnimatePresence>
            {activePoseData && !isDone && (
              <PoseGuideOverlay pose={activePoseData} onClose={() => setActivePoseData(null)} />
            )}
          </AnimatePresence>
       </div>
       </div>

       <button 
         onClick={() => setFacingMode(prev => prev === 'user' ? 'environment' : 'user')}
         className="absolute top-0 right-0 md:-right-4 p-3 bg-white border-[2.5px] border-[var(--theme-frame)] rounded-full shadow-[2px_2px_0px_var(--theme-frame)] active:translate-y-[2px] active:translate-x-[2px] active:shadow-none transition-all z-50 disabled:opacity-50"
       >
         <RefreshCcw size={20} className="text-[var(--theme-frame)]" strokeWidth={2.5} />
       </button>
    </div>
  );
}
