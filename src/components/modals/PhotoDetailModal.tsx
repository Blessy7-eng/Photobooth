import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, Download, Share2, Globe, Trash2, Calendar, Layout, Sparkles, Wand2 } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { useQueryClient } from '@tanstack/react-query';
import { ShareModal } from './ShareModal';

interface Props {
  photos: any[];
  currentIndex: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export function PhotoDetailModal({ photos, currentIndex, onClose, onNavigate }: Props) {
  const photo = photos[currentIndex];
  const queryClient = useQueryClient();
  const [showShareModal, setShowShareModal] = useState(false);

  if (!photo) return null;

  const handleDownload = async () => {
    try {
      const { data, error } = await supabase.storage.from('imagina-photos').download(photo.image_url);
      if (error) throw error;
      const url = URL.createObjectURL(data);
      const a = document.createElement('a');
      a.href = url;
      a.download = `imagina_hd_${new Date(photo.created_at).getTime()}.jpg`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (e) {
      console.error(e);
      alert('Error downloading HD photo');
    }
  };

  const handleDelete = async () => {
     if (!confirm("Delete this photo permanently?")) return;
     await supabase.from('photos').delete().eq('id', photo.id);
     queryClient.invalidateQueries({ queryKey: ['photos'] });
     if (photos.length <= 1) {
       onClose();
     } else if (currentIndex >= photos.length - 1) {
       onNavigate(currentIndex - 1);
     } else {
       // stays at current index, but length reduces
     }
  };

  const dateStr = new Date(photo.created_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });

  return (
    <>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6" onClick={onClose}>
        <motion.div 
           initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
           className="absolute inset-0 bg-black/90 backdrop-blur-sm"
        />
        
        <button onClick={onClose} className="absolute top-4 right-4 z-50 text-white/50 hover:text-white transition-colors bg-white/10 p-2 rounded-full backdrop-blur-md">
           <X size={24} />
        </button>

        {photos.length > 1 && (
          <>
             <button 
                onClick={(e) => { e.stopPropagation(); onNavigate((currentIndex - 1 + photos.length) % photos.length); }}
                className="absolute left-4 z-50 text-white/50 hover:text-white bg-white/10 p-3 rounded-full backdrop-blur-md hover:scale-110 active:scale-95 transition-all"
             >
                <ChevronLeft size={32} />
             </button>
             <button 
                onClick={(e) => { e.stopPropagation(); onNavigate((currentIndex + 1) % photos.length); }}
                className="absolute right-4 z-50 text-white/50 hover:text-white bg-white/10 p-3 rounded-full backdrop-blur-md hover:scale-110 active:scale-95 transition-all"
             >
                <ChevronRight size={32} />
             </button>
          </>
        )}

        <motion.div 
           initial={{ opacity: 0, scale: 0.95, y: 10 }}
           animate={{ opacity: 1, scale: 1, y: 0 }}
           exit={{ opacity: 0, scale: 0.95, y: 10 }}
           transition={{ type: "spring", damping: 25, stiffness: 300 }}
           onClick={(e) => e.stopPropagation()}
           className="relative flex flex-col items-center max-h-full max-w-full z-10"
        >
          {/* Main HD Photo view */}
          <div className="relative rounded-2xl overflow-hidden shadow-[0_0_40px_rgba(0,0,0,0.5)] border-[1px] border-white/20" style={{ maxHeight: 'calc(90vh - 140px)' }}>
            <img 
               src={supabase.storage.from('imagina-photos').getPublicUrl(photo.image_url).data.publicUrl} 
               alt="HD Composite" 
               className="w-auto h-auto max-w-full max-h-[calc(90vh-140px)] object-contain"
            />
          </div>

          {/* Metadata Row */}
          <div className="mt-4 flex items-center justify-center gap-4 text-white/60 text-xs sm:text-sm font-medium font-nunito flex-wrap">
             <div className="flex items-center gap-1.5 bg-white/5 px-3 py-1.5 rounded-full backdrop-blur-sm"><Calendar size={14} /> {dateStr}</div>
             <div className="flex items-center gap-1.5 bg-white/5 px-3 py-1.5 rounded-full backdrop-blur-sm"><Layout size={14} /> {photo.layout_used}</div>
             <div className="flex items-center gap-1.5 bg-white/5 px-3 py-1.5 rounded-full backdrop-blur-sm"><Sparkles size={14} /> {photo.theme_used}</div>
             <div className="flex items-center gap-1.5 bg-white/5 px-3 py-1.5 rounded-full backdrop-blur-sm"><Wand2 size={14} /> {photo.filter_used}</div>
          </div>

          {/* Actions Row */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
             <button onClick={handleDownload} className="flex items-center gap-2 bg-white text-black px-5 py-2.5 rounded-full font-bold text-sm tracking-tight hover:scale-105 active:scale-95 transition-all shadow-lg">
                <Download size={16} strokeWidth={2.5} /> Download Full Quality
             </button>
             <button onClick={() => setShowShareModal(true)} className="flex items-center gap-2 bg-[#ff5c77] text-white px-5 py-2.5 rounded-full font-bold text-sm tracking-tight hover:scale-105 active:scale-95 transition-all shadow-lg shadow-[#ff5c77]/30">
                <Share2 size={16} strokeWidth={2.5} /> Share Link
             </button>
             <button onClick={handleDelete} className="flex items-center gap-2 bg-white/10 text-red-300 hover:text-red-400 hover:bg-white/20 px-5 py-2.5 rounded-full font-bold text-sm tracking-tight transition-colors">
                <Trash2 size={16} />
             </button>
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {showShareModal && (
          <ShareModal photo={photo} onClose={() => setShowShareModal(false)} />
        )}
      </AnimatePresence>
    </>
  );
}
