import { create } from 'zustand';
import { playBeep, playSnap } from '../lib/audio';

interface CameraState {
  capturedPhotos: string[];
  currentSlot: number;
  isCountingDown: boolean;
  countdownValue: number;
  flash: boolean;
  timerSetting: number;
  capturePhotoFunc: (() => Promise<string | null> | string | null) | null;
  
  setCapturePhotoFunc: (fn: () => Promise<string | null> | string | null) => void;
  addPhoto: (dataUri: string) => void;
  removeLastPhoto: () => void;
  clearPhotos: () => void;
  setTimerSetting: (val: number) => void;
  
  startCaptureSequence: (totalSlots: number) => void;
  triggerFlash: () => void;
}

export const useCameraStore = create<CameraState>((set, get) => ({
  capturedPhotos: [],
  currentSlot: 0,
  isCountingDown: false,
  countdownValue: 3,
  flash: false,
  timerSetting: 0,
  capturePhotoFunc: null,
  
  setCapturePhotoFunc: (fn) => set({ capturePhotoFunc: fn }),
  setTimerSetting: (val) => set({ timerSetting: val }),
  
  addPhoto: (dataUri) => set((state) => ({
    capturedPhotos: [...state.capturedPhotos, dataUri],
    currentSlot: state.currentSlot + 1
  })),
  
  removeLastPhoto: () => set((state) => ({
      capturedPhotos: state.capturedPhotos.slice(0, -1),
      currentSlot: Math.max(0, state.currentSlot - 1)
  })),
  
  clearPhotos: () => set({ capturedPhotos: [], currentSlot: 0 }),
  
  triggerFlash: () => {
    playSnap();
    set({ flash: true });
    setTimeout(() => set({ flash: false }), 150);
  },
  
  startCaptureSequence: (totalSlots: number) => {
    const { capturePhotoFunc, timerSetting } = get();
    if (!capturePhotoFunc) return;
    
    // reset timer setting after reading it for the first sequence shot
    let timerForThisShot = get().currentSlot === 0 && timerSetting > 0 ? timerSetting : 3;
    set({ timerSetting: 0 }); // reset after 1 session

    const captureNext = (duration: number) => {
      const state = get();
      if (state.currentSlot >= totalSlots) {
         set({ isCountingDown: false });
         return;
      }
      
      set({ isCountingDown: true, countdownValue: duration });
      playBeep();
      
      let count = duration;
      const interval = setInterval(() => {
        count -= 1;
        if (count > 0) {
          set({ countdownValue: count });
          if (count <= 3) playBeep();
        } else {
          clearInterval(interval);
          get().triggerFlash();
          setTimeout(async () => {
             const photo = await get().capturePhotoFunc?.();
             if (photo) get().addPhoto(photo);
             
             setTimeout(() => {
                 captureNext(3); // subsequent shots always 3s
             }, 800);
          }, 50);
        }
      }, 1000);
    };

    captureNext(timerForThisShot);
  }
}));
