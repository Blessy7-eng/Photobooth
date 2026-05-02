import React, { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { LogIn, LogOut, User } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function Avatar({ name }: { name: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (data.user) setUser(data.user);
    });

    const { data: authListener } = supabase.auth.onAuthStateChange(async (event, session) => {
      setUser(session?.user || null);
      
      if (event === 'SIGNED_IN' && session?.user) {
         const sessionId = localStorage.getItem('imagina_session_id');
         if (sessionId) {
            // Claim photos
            const { data, error } = await supabase
               .from('photos')
               .update({ user_id: session.user.id, guest_session_id: null })
               .eq('guest_session_id', sessionId)
               .select('id');
            
            if (!error && data && data.length > 0) {
               alert(`✨ We saved your ${data.length} guest photos to your account!`);
            }
         }
      }
    });

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  const handleLogin = async () => {
     try {
        const { error } = await supabase.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: window.location.origin }});
        if (error) console.error("Login Error:", error);
     } catch (err) {
        console.error("Login catch:", err);
     }
  };

  const handleLogout = async () => {
     await supabase.auth.signOut();
     setIsOpen(false);
  };

  const initial = user ? (user.user_metadata?.full_name?.charAt(0)?.toUpperCase() || 'U') : 'G';
  const label = user ? (user.user_metadata?.full_name || 'My Account') : 'Guest';

  return (
    <div className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-12 h-12 rounded-full bg-[var(--theme-accent)] text-white flex items-center justify-center font-bold text-xl border-[2.5px] border-[var(--theme-frame)] shadow-[2px_2px_0px_var(--theme-frame)] active:translate-y-0.5 active:translate-x-0.5 active:shadow-none transition-all"
      >
        {initial}
      </button>

      <AnimatePresence>
         {isOpen && (
            <motion.div 
               initial={{ opacity: 0, y: 10, scale: 0.95 }}
               animate={{ opacity: 1, y: 0, scale: 1 }}
               exit={{ opacity: 0, y: 10, scale: 0.95 }}
               className="absolute top-14 right-0 min-w-[200px] bg-white border-[2.5px] border-[var(--theme-frame)] rounded-xl shadow-[4px_4px_0px_var(--theme-frame)] overflow-hidden z-50 flex flex-col"
            >
               <div className="px-4 py-3 border-b-[1.5px] border-[var(--theme-frame)]/20 bg-gray-50 flex flex-col">
                  <span className="text-xs font-bold opacity-50 uppercase tracking-wider">{user ? 'Signed In' : 'Guest Mode'}</span>
                  <span className="text-sm font-bold truncate text-[var(--theme-text)]">{label}</span>
               </div>
               
               <div className="flex flex-col p-2 gap-1 text-[var(--theme-text)] font-semibold text-[13px]">
                  {!user ? (
                     <button onClick={handleLogin} className="flex items-center gap-2 w-full text-left p-2 rounded-lg hover:bg-gray-100 transition-colors">
                        <LogIn size={16} /> Login / Signup
                     </button>
                  ) : (
                     <>
                        <button className="flex items-center gap-2 w-full text-left p-2 rounded-lg hover:bg-gray-100 transition-colors">
                           <User size={16} /> My Account
                        </button>
                        <button onClick={handleLogout} className="flex items-center gap-2 w-full text-left p-2 rounded-lg hover:bg-red-50 text-red-600 transition-colors">
                           <LogOut size={16} /> Logout
                        </button>
                     </>
                  )}
               </div>
            </motion.div>
         )}
      </AnimatePresence>
    </div>
  );
}
