import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '../lib/supabase';
import { Cloud, Download, AlertCircle, Camera } from 'lucide-react';
import { Logo } from '../components/ui/Logo';

export function SharePage() {
  const { code } = useParams<{ code: string }>();

  const { data: photo, isLoading, error } = useQuery({
    queryKey: ['shared-photo', code],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('photos')
        .select('*')
        .eq('share_code', code)
        .eq('is_public', true)
        .single();
      
      if (error) throw error;
      return data;
    },
    enabled: !!code,
  });

  const handleDownload = async () => {
     if (!photo) return;
     try {
       const { data, error } = await supabase.storage.from('imagina-photos').download(photo.image_url);
       if (error) throw error;
       const url = URL.createObjectURL(data);
       const a = document.createElement('a');
       a.href = url;
       a.download = `imagina_${photo.display_name.replace(/\s+/g, '_')}.jpg`;
       a.click();
       URL.revokeObjectURL(url);
     } catch (err) {
       console.error("Download failed", err);
     }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#FFF5F3] flex items-center justify-center">
         <div className="animate-pulse flex flex-col items-center gap-4 opacity-50">
           <Cloud size={64} className="text-[#1A1A1A]" />
           <p className="font-bold font-nunito tracking-widest uppercase">Loading...</p>
         </div>
      </div>
    );
  }

  if (error || !photo) {
    return (
      <div className="min-h-screen bg-[#FFF5F3] flex flex-col items-center justify-center p-6 text-center">
         <AlertCircle size={80} className="text-red-400 mb-6" strokeWidth={1.5} />
         <h1 className="font-nunito font-black text-3xl text-[#1A1A1A] tracking-tight mb-3">Photo Not Found</h1>
         <p className="text-lg opacity-70 mb-8 max-w-sm">This link might be expired, invalid, or the photo was made private.</p>
         <Link to="/" className="bg-[#1A1A1A] text-white px-8 py-3.5 rounded-full font-bold shadow-[4px_4px_0px_#FF5C77] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all border-[2px] border-[#1A1A1A]">
            Go to Homepage
         </Link>
      </div>
    );
  }

  React.useEffect(() => {
    if (photo) {
      document.title = `${photo.display_name}'s Imagina Photo`;
      
      let metaImage = document.querySelector('meta[property="og:image"]');
      if (!metaImage) {
        metaImage = document.createElement('meta');
        metaImage.setAttribute('property', 'og:image');
        document.head.appendChild(metaImage);
      }
      metaImage.setAttribute('content', supabase.storage.from('imagina-photos').getPublicUrl(photo.image_url).data.publicUrl);
    }
  }, [photo]);

  const dateStr = new Date(photo.created_at).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' });

  return (
    <div className="min-h-screen relative overflow-hidden bg-[#FFF5F3] font-inter text-[#1A1A1A] flex flex-col pt-12 pb-24 px-4">
      {/* Background blobs */}
      <div className="fixed top-[-10%] left-[-10%] w-[50%] h-[50%] bg-[#FF5C77] rounded-full mix-blend-multiply filter blur-[150px] opacity-20 pointer-events-none" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#FFB800] rounded-full mix-blend-multiply filter blur-[150px] opacity-20 pointer-events-none" />
      
      <div className="relative z-10 max-w-2xl mx-auto w-full flex flex-col items-center">
        {/* Header */}
        <div className="flex flex-col items-center gap-4 mb-8 text-center">
           <Link to="/" className="flex items-center justify-center group hover:scale-105 transition-transform active:scale-95">
             <Logo className="w-32" />
           </Link>
           <div className="flex items-center gap-3 mt-2">
             <div className="w-10 h-10 rounded-full bg-[#FF5C77] text-white flex items-center justify-center font-bold text-lg border-[2px] border-[#1A1A1A]">
                {photo.display_name.charAt(0).toUpperCase()}
             </div>
             <div className="text-left leading-tight">
               <p className="font-bold">{photo.display_name} <span className="opacity-60 font-normal">shared a photo</span></p>
               <p className="text-xs opacity-60 font-medium">{dateStr}</p>
             </div>
           </div>
        </div>

        {/* Photo Display */}
        <div className="w-full max-w-[600px] bg-white p-3 sm:p-4 rounded-2xl shadow-[8px_8px_0px_#1A1A1A] border-[3px] border-[#1A1A1A] transform -rotate-1 hover:rotate-0 transition-transform duration-300">
           <div className="relative rounded-xl overflow-hidden bg-gray-100">
             <img src={supabase.storage.from('imagina-photos').getPublicUrl(photo.image_url).data.publicUrl} alt="Shared Photo" className="w-full h-auto object-contain block" />
           </div>
        </div>

        {/* Actions */}
        <div className="mt-12 flex flex-col sm:flex-row items-center gap-4">
           <button 
             onClick={handleDownload}
             className="w-full sm:w-auto px-8 py-3.5 bg-white text-[#1A1A1A] border-[2px] border-[#1A1A1A] font-bold rounded-full flex justify-center items-center gap-2 shadow-[2px_2px_0px_#1A1A1A] hover:bg-gray-50 active:translate-y-0.5 active:translate-x-0.5 active:shadow-none transition-all"
           >
             <Download size={18} strokeWidth={2.5} /> Download Full Image
           </button>
           
           <Link 
             to="/"
             className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3.5 bg-[#FF5C77] text-white font-bold rounded-full shadow-[4px_4px_0px_#1A1A1A] border-[2px] border-[#1A1A1A] hover:bg-[#ff4766] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all"
           >
             <Camera size={18} strokeWidth={2.5} /> Try Imagina
           </Link>
        </div>
      </div>
    </div>
  );
}
