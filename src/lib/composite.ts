import { LayoutSpec } from './layouts';

export const generateComposite = async (
  layoutSpec: LayoutSpec, 
  photos: string[], 
  userName: string,
  stickers: any[] = [],
  watermarkEnabled: boolean = true
): Promise<Blob> => {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Could not get canvas context');
  
  const bottomMargin = 60;
  canvas.width = layoutSpec.width;
  canvas.height = layoutSpec.height + bottomMargin;
  
  // Fill background
  ctx.fillStyle = '#FFF0F2'; // overall brand background
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  
  // Render photos
  for (let i = 0; i < photos.length; i++) {
     const img = new Image();
     img.crossOrigin = 'anonymous';
     
     await new Promise((resolve) => {
        img.onload = resolve;
        img.src = photos[i];
     });
     
     const slot = layoutSpec.slots[i];
     ctx.save();
     
     // Draw mask (clip)
     ctx.beginPath();
     if (layoutSpec.isCircle) {
        ctx.arc(slot.x + slot.w/2, slot.y + slot.h/2, slot.w/2, 0, Math.PI * 2);
     } else {
        if (ctx.roundRect) {
            ctx.roundRect(slot.x, slot.y, slot.w, slot.h, slot.borderRadius);
        } else {
            ctx.rect(slot.x, slot.y, slot.w, slot.h);
        }
     }
     ctx.clip();
     
     // Object fit cover calculations
     const imageAspect = img.width / img.height;
     const slotAspect = slot.w / slot.h;
     let drawW = slot.w;
     let drawH = slot.h;
     let drawX = slot.x;
     let drawY = slot.y;
     
     if (imageAspect > slotAspect) {
        // Image is wider than slot
        drawW = slot.h * imageAspect;
        drawX = slot.x - (drawW - slot.w) / 2;
     } else {
        drawH = slot.w / imageAspect;
        drawY = slot.y - (drawH - slot.h) / 2;
     }
     
     ctx.drawImage(img, drawX, drawY, drawW, drawH);
     ctx.restore();
     
     // Draw thick black border inside the slot
     ctx.save();
     ctx.beginPath();
     if (layoutSpec.isCircle) {
        ctx.arc(slot.x + slot.w/2, slot.y + slot.h/2, slot.w/2, 0, Math.PI * 2);
     } else {
        if (ctx.roundRect) {
            ctx.roundRect(slot.x, slot.y, slot.w, slot.h, slot.borderRadius);
        } else {
            ctx.rect(slot.x, slot.y, slot.w, slot.h);
        }
     }
     ctx.lineWidth = 6;
     ctx.strokeStyle = '#1a1a1a';
     ctx.stroke();
     ctx.restore();
  }

  // Draw stickers
  for (const s of stickers) {
     ctx.save();
     ctx.translate(s.x, s.y);
     ctx.rotate(s.angle * Math.PI / 180);
     ctx.scale(s.scale, s.scale);
     ctx.font = '40px Arial';
     ctx.textAlign = 'center';
     ctx.textBaseline = 'middle';
     // approximate shadow
     ctx.shadowColor = 'rgba(0,0,0,0.2)';
     ctx.shadowBlur = 4;
     ctx.shadowOffsetY = 2;
     ctx.fillText(s.emoji, 0, 0);
     ctx.restore();
  }
  
  if (watermarkEnabled) {
    // Watermark bonus feature
    const wText = `✨ ${userName} · Imagina`;
    ctx.font = '700 11px Nunito, sans-serif';
    ctx.fillStyle = '#F07B84';
    const wMetrics = ctx.measureText(wText);
    const boxW = wMetrics.width + 20;
    const boxH = 22;
    const boxX = canvas.width - boxW - 10;
    const boxY = layoutSpec.height - boxH - 10; // place inside the image area at bottom right? Or bottom margin? Prompt says "bottom-right of composite" so layoutSpec.height + bottomMargin? Actually let's put it at the very bottom right.
    const actualBoxY = canvas.height - boxH - 10;
    
    ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(boxX, actualBoxY, boxW, boxH, 8) : ctx.rect(boxX, actualBoxY, boxW, boxH);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(wText, boxX + boxW / 2, actualBoxY + boxH / 2 + 1);
  } else {
    // Draw Branding Text centered at bottom
    ctx.fillStyle = '#F07B84';
    const text = `Imagina ✨ ${userName} · ${new Date().toLocaleDateString()}`;
    
    ctx.font = '600 14px Nunito, sans-serif';
    const textMetrics = ctx.measureText(text);
    const textW = textMetrics.width;
    const pillW = textW + 30;
    const pillH = 28;
    const pillX = (canvas.width - pillW) / 2;
    const pillY = layoutSpec.height + (bottomMargin - pillH) / 2;
    
    ctx.beginPath();
    if (ctx.roundRect) {
      ctx.roundRect(pillX, pillY, pillW, pillH, 14);
    } else {
      ctx.rect(pillX, pillY, pillW, pillH);
    }
    ctx.fill();
    
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, canvas.width / 2, pillY + pillH / 2 + 1);
  }
  
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) {
        resolve(blob);
      } else {
        reject(new Error('Failed to generate image blob'));
      }
    }, 'image/jpeg', 0.90);
  });
}

export const resizeToThumbnail = async (blob: Blob, maxWidth: number = 400): Promise<Blob> => {
  const img = new Image();
  const url = URL.createObjectURL(blob);
  
  await new Promise((resolve, reject) => {
    img.onload = resolve;
    img.onerror = reject;
    img.src = url;
  });
  URL.revokeObjectURL(url);
  
  const scale = maxWidth / img.width;
  const canvas = document.createElement('canvas');
  canvas.width = maxWidth;
  canvas.height = img.height * scale;
  
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Failed to get canvas context');
  
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  
  return new Promise((resolve, reject) => {
    canvas.toBlob((resizedBlob) => {
      if (resizedBlob) resolve(resizedBlob);
      else reject(new Error('Failed to create thumbnail blob'));
    }, 'image/jpeg', 0.8);
  });
}
