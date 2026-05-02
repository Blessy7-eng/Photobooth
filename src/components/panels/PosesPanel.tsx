import React, { useState } from 'react';
import { useAppStore } from '../../stores/useAppStore';
import { SlidePanel } from './SlidePanel';
import { BUILT_IN_POSES, getAIPoses, PoseItem } from '../../lib/poses';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Camera } from 'lucide-react';

export function PosesPanel() {
  const { setActivePanel, setActivePoseData, theme } = useAppStore();
  const [poses, setPoses] = useState<PoseItem[]>(BUILT_IN_POSES);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyse = async () => {
     setLoading(true);
     setError(null);
     
     try {
       const video = document.querySelector('video');
       if (!video || video.readyState < 2) {
          throw new Error('Camera not ready');
       }
       
       const canvas = document.createElement('canvas');
       canvas.width = 512;
       canvas.height = Math.floor(512 * (video.videoHeight / video.videoWidth));
       const ctx = canvas.getContext('2d');
       if (!ctx) throw new Error('Canvas error');
       
       ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
       const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
       const base64 = dataUrl.split(',')[1];
       
       const aiPoses = await getAIPoses(base64, theme);
       setPoses(aiPoses);
       setSuccess(true);
       setTimeout(() => setSuccess(false), 2000);
     } catch (err: any) {
       console.error(err);
       setError('Failed to analyze scene. Ensure VITE_OPENAI_API_KEY is defined in .env for development. You can get an OpenAI API key from platform.openai.com. In AI Studio production, this would use a deployed backend edge function.');
     } finally {
       setLoading(false);
     }
  };

  return (
    <SlidePanel title="Pose Ideas 🤸" onClose={() => setActivePanel(null)}>
      <div className="flex flex-col gap-4">
         <button 
           onClick={handleAnalyse}
           disabled={loading}
           className="w-full bg-[var(--theme-accent)] text-white rounded-xl py-3 px-4 font-bold tracking-tight shadow-[0_4px_14px_rgba(0,0,0,0.1)] active:scale-[0.98] transition-all disabled:opacity-70 flex flex-col items-center justify-center border-[2px] border-[var(--theme-frame)]"
         >
            <span className="flex items-center gap-2 text-[15px]">
               <Sparkles size={16} /> Analyse My Scene
            </span>
            <span className="text-[10px] opacity-90 mt-0.5 font-normal text-center">AI will look at your background and suggest perfect poses</span>
         </button>
         
         {error && (
            <div className="text-[11px] text-red-600 bg-red-50 p-3 rounded-xl border border-red-200">
               <p className="font-bold mb-1">Oops!</p>
               {error}
            </div>
         )}
         
         {success && (
            <motion.div 
               initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
               className="text-xs bg-green-100 text-green-700 p-2 rounded-xl border border-green-200 font-bold flex items-center justify-center"
            >
               ✨ AI poses ready!
            </motion.div>
         )}

         <div className="flex items-center gap-3 opacity-50 mt-1">
            <div className="h-[1px] bg-black flex-1"></div>
            <span className="text-[10px] font-bold uppercase tracking-wider">— or choose a classic —</span>
            <div className="h-[1px] bg-black flex-1"></div>
         </div>
         
         {loading && (
            <div className="text-center text-sm font-bold opacity-50 mt-1 flex flex-col items-center gap-2">
               <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 2, ease: "linear" }}>
                  <Camera size={24} className="opacity-50 text-[var(--theme-frame)]" />
               </motion.div>
               Studying your vibe... 🔍
            </div>
         )}

         <div className="grid grid-cols-2 gap-3 pb-8">
            {loading ? (
               Array.from({length: 6}).map((_, i) => (
                  <div key={i} className="bg-gray-100 rounded-xl p-3 border-[1.5px] border-transparent h-[100px] animate-pulse"></div>
               ))
            ) : (
               <AnimatePresence>
                  {poses.map((pose, i) => (
                     <motion.button
                        key={`${pose.name}-${i}`}
                        initial={{ opacity: 0, scale: 0.9, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ delay: i * 0.05 }}
                        onClick={() => setActivePoseData(pose)}
                        className="bg-white border-[1.5px] border-[var(--theme-frame)] rounded-xl p-3 text-left shadow-[2px_2px_0px_var(--theme-frame)] hover:translate-y-[-2px] transition-all active:translate-y-[0px] active:shadow-none flex flex-col gap-1 items-start h-full"
                     >
                        <span className="text-2xl mb-1 leading-none">{pose.emoji}</span>
                        <span className="text-[13px] font-bold leading-tight text-[var(--theme-text)]">{pose.name}</span>
                        <span className="text-[11px] text-gray-500 leading-snug line-clamp-2">{pose.instruction}</span>
                     </motion.button>
                  ))}
               </AnimatePresence>
            )}
         </div>
         
      </div>
    </SlidePanel>
  );
}
