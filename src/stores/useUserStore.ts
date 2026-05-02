import { create } from 'zustand';
import { supabase } from '../lib/supabase';

interface UserState {
  name: string;
  userId: string | null;
  setName: (name: string) => Promise<void>;
  loadName: () => void;
}

export const useUserStore = create<UserState>((set) => ({
  name: '',
  userId: null,
  setName: async (name) => {
    set({ name });
    localStorage.setItem('imagina_name', name);
    // Attempt to save to Supabase. Ignore errors if not configured.
    try {
        if (import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY) {
            await supabase.from('profiles').upsert([{ name }]);
        }
    } catch(e) {
        console.warn('Supabase not configured or request failed', e);
    }
  },
  loadName: () => {
    const savedName = localStorage.getItem('imagina_name');
    if (savedName) {
      set({ name: savedName });
    }
  }
}));
