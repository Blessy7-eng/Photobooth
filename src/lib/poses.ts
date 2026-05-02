export interface PoseItem {
  name: string;
  emoji: string;
  instruction: string;
  vibe: 'playful' | 'cute' | 'dramatic' | 'cool' | 'cozy' | string;
}

export const BUILT_IN_POSES: PoseItem[] = [
  { name: "Peace Sign", emoji: "✌️", instruction: "Hold up two fingers near your cheek and smile big!", vibe: "cute" },
  { name: "Lean & Laugh", emoji: "😂", instruction: "Look sideways like something is hilarious!", vibe: "playful" },
  { name: "Frame It", emoji: "🤳", instruction: "Make a rectangle with your hands and peek through!", vibe: "playful" },
  { name: "Over Shoulder", emoji: "💫", instruction: "Turn sideways and glance back at the camera.", vibe: "cool" },
  { name: "Sky Point", emoji: "☝️", instruction: "Point dramatically up to the sky!", vibe: "dramatic" },
  { name: "Cozy Hug", emoji: "🤗", instruction: "Wrap arms around yourself, close eyes, soft smile.", vibe: "cozy" },
  { name: "Wink & Gun", emoji: "😉", instruction: "Wink at the camera and make finger-guns!", vibe: "cool" },
  { name: "Big Jump", emoji: "⚡", instruction: "Jump! (Use 10-second timer mode for this one!)", vibe: "playful" },
  { name: "Hair Toss", emoji: "💁", instruction: "Toss hair to the side with a confident look.", vibe: "dramatic" },
  { name: "Soft Gaze", emoji: "🌸", instruction: "Look slightly off-camera with a gentle smile.", vibe: "cute" }
];

export const getAIPoses = async (imageBase64: string, theme: string): Promise<PoseItem[]> => {
  const apiKey = import.meta.env.VITE_OPENAI_API_KEY;
  if (!apiKey) {
    throw new Error('OPENAI_API_KEY is not set');
  }

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: { 
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json' 
    },
    body: JSON.stringify({
      model: 'gpt-4o',
      max_tokens: 600,
      messages: [{
        role: 'system',
        content: "You are a fun, encouraging photobooth assistant for Imagina. Suggest cute, fun photo poses based on what you see in the camera frame. Be playful and encouraging."
      }, {
        role: 'user',
        content: [
          { type: 'image_url', image_url: { url: `data:image/jpeg;base64,${imageBase64}` } },
          { type: 'text', text: `Look at this scene/background. The user's current app theme is: ${theme}. Suggest exactly 5 fun photo poses perfect for this setting. Respond ONLY with a JSON array (no markdown, no explanation): [{ name: string (2-4 words), emoji: string (1-2 emojis), instruction: string (one fun encouraging sentence, max 12 words), vibe: 'playful'|'cute'|'dramatic'|'cool'|'cozy' }]` }
        ]
      }]
    })
  });

  if (!response.ok) {
     const text = await response.text();
     throw new Error(`OpenAI API Error: ${text}`);
  }

  const data = await response.json();
  let content = data.choices[0].message.content.trim();
  
  if (content.startsWith('```json')) {
      content = content.replace(/^```json/, '').replace(/```$/, '').trim();
  } else if (content.startsWith('```')) {
      content = content.replace(/^```/, '').replace(/```$/, '').trim();
  }
  
  const poses = JSON.parse(content);
  return poses;
};
