import React, { useState } from 'react';
import { motion } from 'motion/react';
import { X, Copy, Check, Share, Link } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { useQueryClient } from '@tanstack/react-query';

interface Props {
  photo: any;
  onClose: () => void;
}

export function ShareModal({ photo, onClose }: Props) {
  const queryClient = useQueryClient();
  const [copied, setCopied] = useState(false);
  const [isGenerating, setIsGenerating] = useState(!photo.share_code);
  const [shareCode, setShareCode] = useState(photo.share_code || '');

  React.useEffect(() => {
    const initShare = async () => {
      if (!photo.share_code) {
        setIsGenerating(true);
        const code = Math.random().toString(36).slice(2,8).toUpperCase();
        const { error } = await supabase.from('photos').update({ share_code: code, is_public: true }).eq('id', photo.id);
        if (!error) {
           setShareCode(code);
           queryClient.invalidateQueries({ queryKey: ['photos'] });
        }
        setIsGenerating(false);
      }
    };
    initShare();
  }, [photo.id, photo.share_code, queryClient]);

  const shareUrl = `${window.location.origin}/share/${shareCode}`;

  const handleCopy = () => {
     navigator.clipboard.writeText(shareUrl);
     setCopied(true);
     setTimeout(() => setCopied(false), 2000);
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'My Imagina Photo',
          text: 'Check out the photo I took with Imagina!',
          url: shareUrl,
        });
      } catch (err) {
        console.log('Error sharing', err);
      }
    }
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={onClose}>
       <motion.div 
         initial={{ opacity: 0, scale: 0.95 }}
         animate={{ opacity: 1, scale: 1 }}
         exit={{ opacity: 0, scale: 0.95 }}
         onClick={(e) => e.stopPropagation()}
         className="bg-white rounded-3xl w-full max-w-sm overflow-hidden shadow-2xl border-[3px] border-[var(--theme-frame)]"
       >
          <div className="bg-[var(--theme-frame)] text-white px-5 py-4 flex items-center justify-between">
             <h3 className="font-bold text-lg flex items-center gap-2"><Link size={18} /> Share Photo</h3>
             <button onClick={onClose} className="hover:bg-white/20 p-1 rounded-full transition-colors"><X size={20} /></button>
          </div>

          <div className="p-6 flex flex-col items-center">
             {/* Thumbnail */}
             <div className="w-24 h-24 rounded-xl overflow-hidden border-[2px] border-[var(--theme-frame)] shadow-[4px_4px_0px_var(--theme-frame)] mb-6">
                <img src={photo.thumbnail_url} className="w-full h-full object-cover" alt="Preview" />
             </div>

             {isGenerating ? (
                <div className="flex flex-col items-center text-gray-500 gap-3 py-4">
                   <div className="w-6 h-6 border-2 border-t-[var(--theme-accent)] border-r-transparent border-b-transparent border-l-transparent rounded-full animate-spin"></div>
                   <span className="text-sm font-bold animate-pulse">Generating public link...</span>
                </div>
             ) : (
                <div className="w-full space-y-4">
                   <div className="relative">
                      <div className="absolute -top-2 left-3 bg-white px-1 text-[10px] font-bold text-gray-500 uppercase tracking-wider z-10">Public Link</div>
                      <div className="flex items-stretch bg-gray-50 border-[2px] border-gray-200 rounded-xl overflow-hidden group focus-within:border-[var(--theme-accent)] transition-colors">
                         <input 
                           type="text" 
                           readOnly 
                           value={shareUrl} 
                           className="flex-1 bg-transparent px-4 py-3 text-sm text-[var(--theme-text)] outline-none"
                         />
                         <button 
                           onClick={handleCopy}
                           className="px-4 flex items-center gap-1.5 bg-gray-200/50 hover:bg-gray-200 text-gray-700 font-bold text-sm transition-colors border-l-[2px] border-gray-200"
                         >
                           {copied ? <><Check size={16} className="text-green-600" /> <span className="text-green-600">Copied!</span></> : <><Copy size={16} /> Copy</>}
                         </button>
                      </div>
                   </div>

                   <button 
                     onClick={handleNativeShare}
                     className="w-full py-3.5 bg-[#ff5c77] text-white font-bold rounded-xl flex justify-center items-center gap-2 shadow-[0_4px_14px_rgba(255,92,119,0.4)] active:scale-[0.98] transition-transform text-[15px]"
                   >
                      <Share size={18} strokeWidth={2.5} /> Share via...
                   </button>

                   <a 
                     href={`https://wa.me/?text=${encodeURIComponent(`Check out my photo from Imagina! ✨ ${shareUrl}`)}`}
                     target="_blank"
                     rel="noreferrer"
                     className="w-full py-3.5 bg-[#25D366] text-white font-bold rounded-xl flex justify-center items-center gap-2 shadow-[0_4px_14px_rgba(37,211,102,0.4)] active:scale-[0.98] transition-transform text-[15px]"
                   >
                      Send on WhatsApp
                   </a>
                </div>
             )}
          </div>
       </motion.div>
    </div>
  );
}
