import React from 'react';
import { useAppStore } from '../../stores/useAppStore';
import { useDrag } from '@use-gesture/react';
import { motion } from 'motion/react';
import { X } from 'lucide-react';

export function StickerOverlay() {
  const { stickers, updateSticker, removeSticker } = useAppStore();

  return (
    <div className="absolute inset-0 pointer-events-none z-[60] overflow-hidden rounded-[inherit]">
      {stickers.map((s) => (
        <DraggableSticker key={s.id} sticker={s} updateSticker={updateSticker} removeSticker={removeSticker} />
      ))}
    </div>
  );
}

function DraggableSticker({ sticker, updateSticker, removeSticker }: { sticker: any, updateSticker: any, removeSticker: any, key?: any }) {
  const [selected, setSelected] = React.useState(false);

  const bindPos: any = useDrag((params) => {
    updateSticker(sticker.id, {
      x: sticker.x + params.delta[0],
      y: sticker.y + params.delta[1]
    });
  });

  const toggleSelect = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSelected(!selected);
  };

  React.useEffect(() => {
    const handleClickOutside = () => setSelected(false);
    if (selected) {
      window.addEventListener('click', handleClickOutside);
    }
    return () => window.removeEventListener('click', handleClickOutside);
  }, [selected]);

  return (
    <motion.div
      {...(bindPos() as any)}
      onClick={toggleSelect}
      className="absolute flex items-center justify-center cursor-grab active:cursor-grabbing pointer-events-auto"
      style={{
        left: 0,
        top: 0,
        x: sticker.x,
        y: sticker.y,
        fontSize: `${40 * sticker.scale}px`,
        transformOrigin: "center center",
        touchAction: 'none' // required for use-gesture
      }}
    >
      <span className="drop-shadow-md select-none">{sticker.emoji}</span>
      
      {selected && (
        <button
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => { e.stopPropagation(); removeSticker(sticker.id); }}
          className="absolute -top-3 -right-3 bg-red-500 text-white rounded-full p-1 shadow-md hover:bg-red-600 transition-colors pointer-events-auto"
        >
          <X size={12} strokeWidth={3} />
        </button>
      )}
    </motion.div>
  );
}
