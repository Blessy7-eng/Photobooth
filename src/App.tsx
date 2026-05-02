import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { WelcomePage } from './pages/WelcomePage';
import { NamePage } from './pages/NamePage';
import { BoothPage } from './pages/BoothPage';
import { SharePage } from './pages/SharePage';
import { useUserStore } from './stores/useUserStore';
import { useAppStore } from './stores/useAppStore';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Network } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

const queryClient = new QueryClient();

export default function App() {
  const { loadName } = useUserStore();
  const { theme } = useAppStore();
  const [isOffline, setIsOffline] = useState(!navigator.onLine);

  useEffect(() => {
    loadName();
  }, [loadName]);

  useEffect(() => {
     document.body.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    if (!localStorage.getItem('imagina_session_id')) {
      localStorage.setItem('imagina_session_id', crypto.randomUUID());
    }

    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AnimatePresence>
          {isOffline && (
            <motion.div 
              initial={{ y: -50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -50, opacity: 0 }}
              className="fixed top-0 left-0 right-0 bg-yellow-400 text-yellow-900 font-bold text-sm py-2 px-4 z-[9999] flex justify-center items-center gap-2 shadow-md"
            >
              <Network size={16} /> No internet — your photos will sync when you're back 🌐
            </motion.div>
          )}
        </AnimatePresence>
        <Routes>
          <Route path="/" element={<WelcomePage />} />
          <Route path="/name" element={<NamePage />} />
          <Route path="/booth" element={<BoothPage />} />
          <Route path="/share/:code" element={<SharePage />} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}
