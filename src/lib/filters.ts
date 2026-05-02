import React from 'react';

export interface FilterDef {
  id: string;
  defaultName: string;
  themeNames: Record<string, string>;
  cssFilter: string;
  renderOverlay?: (ctx: CanvasRenderingContext2D, width: number, height: number) => void;
  overlayCss?: React.CSSProperties;
}

export const FILTERS: FilterDef[] = [
  { id: 'none', defaultName: 'Natural', themeNames: {}, cssFilter: 'none' },
  { 
    id: 'dreamy', 
    defaultName: 'Dreamy Soft', 
    themeNames: { space: 'Nebula Haze', jungle: 'Canopy Glow', beach: 'Sea Mist' },
    cssFilter: 'brightness(1.06) saturate(0.82) contrast(0.90)',
    renderOverlay: (ctx, w, h) => {
        const cx = w/2, cy = h/2;
        const rad = Math.max(w, h) / 2;
        const gradient = ctx.createRadialGradient(cx, cy, rad * 0.55, cx, cy, rad);
        gradient.addColorStop(0, 'transparent');
        gradient.addColorStop(1, 'rgba(255,255,255,0.35)');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, w, h);
    },
    overlayCss: {
       background: 'radial-gradient(ellipse, transparent 55%, rgba(255,255,255,0.35) 100%)'
    }
  },
  {
    id: 'golden',
    defaultName: 'Golden Hour',
    themeNames: { space: 'Stardust', flower: 'Petal Sun', beach: 'Sunset Glow' },
    cssFilter: 'sepia(0.22) brightness(1.12) saturate(1.35) hue-rotate(-8deg)',
    renderOverlay: (ctx, w, h) => {
       ctx.fillStyle = 'rgba(255,195,80,0.10)';
       ctx.fillRect(0, 0, w, h);
    },
    overlayCss: {
       backgroundColor: 'rgba(255,195,80,0.10)'
    }
  },
  {
    id: 'cool',
    defaultName: 'Cool Edit',
    themeNames: { space: 'Galaxy Blue', 'under-sea': 'Deep Dive', jungle: 'Morning Mist' },
    cssFilter: 'hue-rotate(195deg) saturate(1.08) brightness(1.04) contrast(1.06)'
  },
  {
    id: 'bw',
    defaultName: 'B&W Film',
    themeNames: { space: 'Moonlight', jungle: 'Vintage Wild', beach: 'Film Sand' },
    cssFilter: 'grayscale(1) contrast(1.12) brightness(0.94)',
    renderOverlay: (ctx, w, h) => {
       try {
           const imgData = ctx.getImageData(0, 0, w, h);
           const d = imgData.data;
           for (let i = 0; i < d.length; i += 4) {
              const noise = (Math.random() - 0.5) * 40;
              d[i] += noise; d[i+1] += noise; d[i+2] += noise;
           }
           ctx.putImageData(imgData, 0, 0);
       } catch (e) {
           // Ignore CORS taint errors if local dev
       }
    },
    overlayCss: {
       backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")',
       opacity: 0.12,
       mixBlendMode: 'overlay' as React.CSSProperties['mixBlendMode']
    }
  },
  {
    id: 'rosy',
    defaultName: 'Rosy Pink',
    themeNames: { flower: 'Full Bloom', default: 'Rosy Glow' },
    cssFilter: 'hue-rotate(325deg) saturate(1.45) brightness(1.09)',
    renderOverlay: (ctx, w, h) => {
       ctx.fillStyle = 'rgba(255,155,175,0.12)';
       ctx.fillRect(0, 0, w, h);
    },
    overlayCss: {
       backgroundColor: 'rgba(255,155,175,0.12)'
    }
  }
];

export const getFilterName = (filterId: string, themeId: string) => {
  const f = FILTERS.find(f => f.id === filterId);
  if (!f) return 'Natural';
  return f.themeNames[themeId] || f.themeNames['default'] || f.defaultName;
};

export const applyFilterToDataUrl = async (dataUrl: string, filterId: string): Promise<string> => {
   if (filterId === 'none') return dataUrl;
   
   const filterDef = FILTERS.find(f => f.id === filterId) || FILTERS[0];
   
   return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
         const canvas = document.createElement('canvas');
         canvas.width = img.width;
         canvas.height = img.height;
         const ctx = canvas.getContext('2d');
         if (!ctx) return resolve(dataUrl);
         
         ctx.filter = filterDef.cssFilter;
         ctx.drawImage(img, 0, 0);
         ctx.filter = 'none';
         
         if (filterDef.renderOverlay) {
             filterDef.renderOverlay(ctx, canvas.width, canvas.height);
         }
         
         resolve(canvas.toDataURL('image/jpeg', 0.95));
      };
      img.src = dataUrl;
   });
}
