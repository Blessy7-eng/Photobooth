import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CloudShape } from '../components/ui/CloudShape';
import { Logo } from '../components/ui/Logo';
import { Button } from '../components/ui/Button';
import { Avatar } from '../components/ui/Avatar';
import { useUserStore } from '../stores/useUserStore';

export function WelcomePage() {
  const navigate = useNavigate();
  const { name, loadName } = useUserStore();

  useEffect(() => {
    loadName();
  }, [loadName]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 relative">
      <div className="absolute top-6 left-6">
        <Logo className="w-28" />
      </div>

      <div className="absolute top-6 right-6">
        {name ? <Avatar name={name} /> : <div className="w-12 h-12 rounded-full bg-[var(--theme-accent)] text-white flex items-center justify-center font-bold text-xl border-[2.5px] border-[var(--theme-frame)]">?</div>}
      </div>

      <div className="flex flex-col items-center max-w-lg w-full text-center">
        <h2 className="text-[28px] font-semibold mb-2 z-10 relative">Welcome to</h2>
        
        <CloudShape className="mb-10 mt-4">
          <h1 className="text-[#1a1a1a] text-[52px] font-[900] tracking-tight font-sans" style={{ textShadow: "0 2px 0px white, 0 0 10px rgba(255,255,255,0.8)" }}>Imagina</h1>
        </CloudShape>

        <Button onClick={() => navigate('/name')} className="text-lg">
          Enter Into the World of Imagination →
        </Button>
      </div>
    </div>
  );
}
