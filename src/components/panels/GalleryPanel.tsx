import React, { useState } from 'react';
import { useAppStore } from '../../stores/useAppStore';
import { SlidePanel } from './SlidePanel';
import { supabase } from '../../lib/supabase';
import { Download, ExternalLink, Trash2, Cloud, ZoomIn } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { PhotoDetailModal } from '../modals/PhotoDetailModal';

export function GalleryPanel() {
  const { setActivePanel } = useAppStore();
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);

  const { data: photos, isLoading, refetch } = useQuery({
    queryKey: ['photos'],
    queryFn: async () => {
      const sessionId = localStorage.getItem('imagina_session_id');
      const { data: authData } = await supabase.auth.getUser();
      const userId = authData?.user?.id;

      if (!userId && !sessionId) return [];

      let query = supabase.from('photos').select('*').order('created_at', { ascending: false }).limit(50);
      
      if (userId) {
         query = query.or(`user_id.eq.${userId},guest_session_id.eq.${sessionId}`);
      } else {
         query = query.eq('guest_session_id', sessionId);
      }

      const { data, error } = await query;
      if (error) throw error;
      return data || [];
    }
  });

  const handleDelete = async (e: React.MouseEvent, photoId: string) => {
     e.stopPropagation();
     if (!confirm("Are you sure you want to delete this photo?")) return;
     await supabase.from('photos').delete().eq('id', photoId);
     refetch();
  };

  const handleDownload = async (e: React.MouseEvent, path: string, displayName: string, date: string) => {
    e.stopPropagation();
    try {
      const { data, error } = await supabase.storage.from('imagina-photos').download(path);
      if (error) throw error;
      const url = URL.createObjectURL(data);
      const a = document.createElement('a');
      a.href = url;
      a.download = `imagina_${displayName.replace(/\s+/g, '_')}_${new Date(date).getTime()}.jpg`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (e) {
      console.error(e);
      alert('Error downloading photo');
    }
  };

  return (
    <>
      <SlidePanel title="Your Photos 🖼" onClose={() => setActivePanel(null)}>
        {isLoading ? (
          <div className="grid grid-cols-2 gap-3 pb-8">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="w-full aspect-[3/4] bg-gray-100 rounded-xl animate-pulse border-[1.5px] border-transparent" />
            ))}
          </div>
        ) : !photos || photos.length === 0 ? (
          <div className="flex flex-col items-center justify-center text-center mt-20 opacity-80 gap-3 px-4">
            <Cloud size={120} strokeWidth={1} className="text-[var(--theme-frame)] opacity-50" />
            <h3 className="font-bold text-[18px] text-[var(--theme-text)] font-nunito tracking-tight">No memories yet! 💭</h3>
            <p className="text-[14px] text-[var(--theme-text)] opacity-70">Take your first photo to fill your gallery</p>
            <button 
              onClick={() => setActivePanel(null)}
              className="mt-4 px-6 py-3 bg-[var(--theme-accent)] text-white font-bold rounded-full shadow-[2px_2px_0px_var(--theme-frame)] border-[2px] border-[var(--theme-frame)] active:translate-y-0.5 active:translate-x-0.5 active:shadow-none transition-all"
            >
              Start Shooting 📸
            </button>
          </div>
        ) : (
          <div className="columns-2 gap-3 pb-10 space-y-3">
            {photos.map((photo, index) => (
               <div 
                 key={photo.id} 
                 onClick={() => setSelectedPhotoIndex(index)}
                 className="relative group bg-white border-[1.5px] border-[var(--theme-frame)] rounded-xl shadow-[2px_2px_0px_var(--theme-frame)] overflow-hidden cursor-pointer"
               >
                  <img src={photo.thumbnail_url} alt="Saved" className="w-full h-auto object-cover" />
                  
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                     <ZoomIn color="white" size={32} strokeWidth={1.5} />
                  </div>

                  <div className="absolute bottom-2 right-2 flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0">
                     <button 
                       onClick={(e) => handleDelete(e, photo.id)} 
                       className="w-8 h-8 bg-red-500 hover:bg-red-600 text-white rounded-full flex justify-center items-center shadow-md transition-colors"
                       title="Delete"
                     >
                        <Trash2 size={14} strokeWidth={2.5} />
                     </button>
                     <button 
                       onClick={(e) => handleDownload(e, photo.image_url, photo.display_name, photo.created_at)} 
                       className="w-8 h-8 bg-[var(--theme-accent)] hover:brightness-110 text-white rounded-full flex justify-center items-center shadow-md transition-all"
                       title="Download"
                     >
                        <Download size={14} strokeWidth={2.5} />
                     </button>
                  </div>
               </div>
            ))}
          </div>
        )}
      </SlidePanel>

      {selectedPhotoIndex !== null && photos && photos[selectedPhotoIndex] && (
        <PhotoDetailModal 
          photos={photos} 
          currentIndex={selectedPhotoIndex} 
          onClose={() => setSelectedPhotoIndex(null)}
          onNavigate={(idx) => setSelectedPhotoIndex(idx)}
        />
      )}
    </>
  );
}
