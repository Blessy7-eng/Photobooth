import React, { useState } from 'react';
import { X, Check, Loader2, Clock, AlertCircle } from 'lucide-react';
import { useCameraStore } from '../../stores/useCameraStore';
import { useAppStore } from '../../stores/useAppStore';
import { useUserStore } from '../../stores/useUserStore';
import { getLayoutSpec } from '../../lib/layouts';
import { generateComposite, resizeToThumbnail } from '../../lib/composite';
import { motion, AnimatePresence } from 'motion/react';
import { supabase } from '../../lib/supabase';
import confetti from 'canvas-confetti';
import { playSuccess } from '../../lib/audio';

export function ShutterControls() {
  const { capturedPhotos, clearPhotos, startCaptureSequence, isCountingDown, timerSetting, setTimerSetting } = useCameraStore();
  const { layout, theme, filter, pose, stickers, watermarkEnabled } = useAppStore();
  const { name } = useUserStore();
  
  const [isSaving, setIsSaving] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const layoutSpec = getLayoutSpec(layout);
  const isFull = capturedPhotos.length >= layoutSpec.slots.length;

  const handleCapture = () => {
    if (!isFull && !isCountingDown) {
      startCaptureSequence(layoutSpec.slots.length);
    }
  };

  const handleRetake = () => {
    if (isCountingDown || isSaving) return;
    clearPhotos();
  };

  const showToastMsg = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), type === 'error' ? 5000 : 3000);
  };

  const handleConfirm = async () => {
    if (isFull && !isSaving) {
      setIsSaving(true);
      try {
        const blob = await generateComposite(layoutSpec, capturedPhotos, name || 'Friend', stickers, watermarkEnabled);
        
        const isSupabaseConfigured = import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_URL !== 'https://placeholder.supabase.co';

        if (!isSupabaseConfigured) {
          // Fallback: Just trigger a download and show success!
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `imagina_${Date.now()}.jpg`;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          URL.revokeObjectURL(url);
          
          playSuccess();
          confetti({ particleCount: 80, spread: 70, origin: { y: 0.7 }, colors: ['#F07B84','#F4A7B9','#C8A8E9','#FFF0F2','#FBBF24'] });
          showToastMsg('✨ Downloaded to your device!', 'success');
          clearPhotos();
          setIsSaving(false);
          return;
        }

        const thumbBlob = await resizeToThumbnail(blob, 400);

        const sessionId = localStorage.getItem('imagina_session_id');
        const { data: authData } = await supabase.auth.getUser();
        const userId = authData?.user?.id;

        const fileName = `${Date.now()}_${Math.random().toString(36).slice(2)}.jpg`;
        const path = userId ? `${userId}/${fileName}` : `guest/${sessionId}/${fileName}`;

        // Upload Full Photo (Private)
        const { error: photoErr } = await supabase.storage
          .from('imagina-photos')
          .upload(path, blob, { contentType: 'image/jpeg' });
        if (photoErr) throw photoErr;

        // Upload Thumbnail (Public)
        const { error: thumbErr } = await supabase.storage
          .from('imagina-thumbs')
          .upload(path, thumbBlob, { contentType: 'image/jpeg' });
        if (thumbErr) throw thumbErr;

        const { data: publicUrlData } = supabase.storage
          .from('imagina-thumbs')
          .getPublicUrl(path);

        // Record in DB
        const { error: dbErr } = await supabase.from('photos').insert({
          user_id: userId || null,
          guest_session_id: userId ? null : sessionId,
          display_name: name || 'Friend',
          image_url: path,
          thumbnail_url: publicUrlData.publicUrl,
          layout_used: layout,
          theme_used: theme,
          filter_used: filter,
          pose_used: pose !== 'none' ? pose : null,
          is_public: false
        });
        
        if (dbErr) throw dbErr;

        playSuccess();
        confetti({ particleCount: 80, spread: 70, origin: { y: 0.7 }, colors: ['#F07B84','#F4A7B9','#C8A8E9','#FFF0F2','#FBBF24'] });
        showToastMsg('✨ Saved to your gallery!', 'success');
        clearPhotos();
      } catch (err) {
        console.error("Save error:", err);
        showToastMsg('Upload failed. Tap ✓ to try again.', 'error');
      } finally { setIsSaving(false); }
    }
  };

  const cycleTimer = () => {
     if (timerSetting === 0) setTimerSetting(3);
     else if (timerSetting === 3) setTimerSetting(5);
     else if (timerSetting === 5) setTimerSetting(10);
     else setTimerSetting(0);
  };

  return (
    <div className="flex items-center justify-center gap-6 py-6 w-full max-w-md mx-auto z-20 relative">
      <AnimatePresence>
        {toast && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: -20 }}
            exit={{ opacity: 0, y: -10 }}
            className={`absolute -top-10 text-[var(--theme-text)] border-[2.5px] border-[var(--theme-frame)] px-4 py-2 rounded-full font-bold z-50 text-sm whitespace-nowrap flex items-center gap-2 ${
              toast.type === 'error' ? 'bg-orange-100 border-orange-500 shadow-[4px_4px_0px_rgb(249,115,22)]' : 'bg-white shadow-[4px_4px_0px_var(--theme-frame)]'
            }`}
          >
            {toast.type === 'error' && <AlertCircle size={16} className="text-orange-600" />}
            <span>{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative">
         <button 
           onClick={cycleTimer}
           disabled={isCountingDown || isSaving}
           className="w-10 h-10 bg-white border-[2px] border-[var(--theme-frame)] rounded-full flex items-center justify-center shadow-[3px_3px_0px_var(--theme-frame)] active:translate-y-0.5 active:translate-x-0.5 active:shadow-none transition-all disabled:opacity-50 relative"
         >
           <Clock size={18} className="text-[var(--theme-text)]" />
           {timerSetting > 0 && (
              <span className="absolute -top-2 -right-2 bg-[var(--theme-accent)] text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">{timerSetting}s</span>
           )}
         </button>
      </div>

      <button 
        onClick={handleRetake}
        disabled={capturedPhotos.length === 0 || isCountingDown || isSaving}
        className="w-14 h-14 bg-[var(--theme-sidebar-bg)] border-[2.5px] border-[var(--theme-frame)] rounded-full flex items-center justify-center shadow-[4px_4px_0px_var(--theme-frame)] active:translate-y-1 active:translate-x-1 active:shadow-none transition-all disabled:opacity-50 disabled:active:translate-y-[0px] disabled:active:translate-x-[0px] disabled:active:shadow-[4px_4px_0px_var(--theme-frame)]"
      >
        <X size={24} className="text-[var(--theme-frame)]" />
      </button>

      <button 
        onClick={handleCapture}
        disabled={isFull || isCountingDown || isSaving}
        className="group relative w-24 h-24 border-[3px] border-[var(--theme-frame)] rounded-full flex items-center justify-center shadow-[6px_6px_0px_var(--theme-frame)] active:translate-y-1 active:translate-x-1 active:shadow-none transition-all disabled:opacity-50 disabled:active:translate-y-[0px] disabled:active:translate-x-[0px] disabled:active:shadow-[6px_6px_0px_var(--theme-frame)]"
        style={{ backgroundColor: 'var(--theme-accent)' }}
      >
        <div className="w-[80%] h-[80%] rounded-full border-[3px] border-white/50"></div>
      </button>

      <motion.button 
        onClick={handleConfirm}
        disabled={!isFull || isSaving}
        animate={isFull && !isSaving ? { scale: [1, 1.1, 1], filter: ['drop-shadow(0px 0px 0px rgba(0,0,0,0))', 'drop-shadow(0px 0px 10px var(--theme-accent))', 'drop-shadow(0px 0px 0px rgba(0,0,0,0))'] } : {}}
        transition={{ repeat: (isFull && !isSaving) ? Infinity : 0, duration: 2 }}
        className={`w-14 h-14 bg-[var(--theme-sidebar-bg)] border-[2.5px] border-[var(--theme-frame)] rounded-full flex items-center justify-center shadow-[4px_4px_0px_var(--theme-frame)] active:translate-y-1 active:translate-x-1 active:shadow-none transition-all disabled:opacity-50 disabled:active:translate-y-[0px] disabled:active:translate-x-[0px] disabled:active:shadow-[4px_4px_0px_var(--theme-frame)] ${isFull ? 'bg-white' : ''}`}
        style={ isFull ? { borderColor: 'var(--theme-accent)', boxShadow: '4px 4px 0px var(--theme-accent)' } : {} }
      >
        {isSaving ? <Loader2 size={24} className="text-[var(--theme-accent)] animate-spin" /> : <Check size={24} className={isFull ? "text-[var(--theme-accent)]" : "text-[var(--theme-frame)]"} strokeWidth={3} />}
      </motion.button>
      
      <div className="w-10 h-10 opacity-0 pointer-events-none"></div>
    </div>
  );
}
