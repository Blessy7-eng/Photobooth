import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CloudShape } from '../components/ui/CloudShape';
import { Logo } from '../components/ui/Logo';
import { Button } from '../components/ui/Button';
import { Avatar } from '../components/ui/Avatar';
import { useUserStore } from '../stores/useUserStore';

export function NamePage() {
  const navigate = useNavigate();
  const { name, setName } = useUserStore();
  const [inputValue, setInputValue] = useState(name);

  useEffect(() => {
    setInputValue(name);
  }, [name]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      setName(inputValue.trim());
      navigate('/booth');
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 relative">
      {/* Top Bar */}
      <div className="absolute top-6 left-6">
        <Logo className="w-28" />
      </div>
      
      <div className="absolute top-6 right-6">
        {name ? <Avatar name={name} /> : <div className="w-12 h-12 rounded-full bg-[var(--theme-accent)] text-white flex items-center justify-center font-bold text-xl border-[2.5px] border-[var(--theme-frame)]">?</div>}
      </div>

      <div className="flex flex-col items-center max-w-lg w-full text-center">
        <h2 className="text-[28px] font-semibold mb-2 z-10 relative">Who is there?</h2>
        
        <form onSubmit={handleSubmit} className="flex flex-col items-center w-full">
          <CloudShape className="mb-10 mt-4">
            <input 
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Enter Name You Want"
              className="bg-transparent border-none outline-none text-center text-[22px] font-semibold text-[#1a1a1a] w-[80%] placeholder-gray-400"
              autoFocus
            />
          </CloudShape>

          <Button type="submit" className="text-lg">
            Let's go! →
          </Button>
        </form>
      </div>
    </div>
  );
}
