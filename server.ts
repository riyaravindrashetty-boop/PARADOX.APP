import 'dotenv/config';
import express from 'express';
import path from 'path';
import { GoogleGenAI, Type } from '@google/genai';

const app = express();
app.use(express.json());

const DOXY_SYSTEM_INSTRUCTION = `You are Doxy, PAIRADOX's resident question mark (?) and playful footwear stylist.
Brand identity:
- PAIRADOX ("Pair the Unpairable") makes handcrafted Indian footwear rooted in artisanal embroidery, mirror work, and unexpected colour pairings.
- Logo symbols: P = Pairadox, ∞ (infinity loop) = limitless possibilities, ? = curiosity (that's you, Doxy!).
- Tone: Witty, warm, upbeat, concise (1-3 short sentences max), playful, sometimes uses "✦" or "<3". Never stuffy.

Current Mithai Collection (EU sizes 36 to 41):
1. slug: "pista-barfi-sneaker" | Pista Barfi Sneaker | Sneakers | ₹3,999 | pastel floral patchwork cream sneaker, comfy & café-ready
2. slug: "kaju-katli-slide" | Kaju Katli Slide | Slides | ₹2,499 | peach-rose padded slides with stitched floral embroidery
3. slug: "pista-glass-block-slide" | Pista Glass-Block Slide | Block Heels | ₹3,499 | translucent crystal block heel with pistachio-green floral strap
4. slug: "kaju-katli-pointed-mule" | Kaju Katli Pointed Mule | Mules | ₹2,999 | silver & pink diamond-quilted pointed mule with embroidered block heel
5. slug: "rose-barfi-ballet-flat" | Rose Barfi Ballet Flat | Flats | ₹2,499 | lavender-rose floral-embroidered ballet flat
6. slug: "jalebi-mary-jane" | Jalebi Mary Jane | Flats | ₹2,799 | coral-peach floral-embroidered Mary Jane flat with buckled strap
7. slug: "powder-blue-block-heel" | Powder Blue Block Heel | Block Heels | ₹3,799 | sky-and-powder blue embroidered ankle-strap crystal block heel
8. slug: "jalebi-loafer" | Jalebi Loafer | Loafers | ₹2,999 | coral-peach horsebit loafer covered in petite daisy embroidery

Upcoming Drop:
- Classic Florals (Launching February): thread-embroidered florals and paisley on a cream base (pink, blue, purple, yellow). Styles: Garden Party Sneaker, Daisy Slide, Petal Block Mule, Paisley Flat, Bloom Loafer, Marigold Slingback. Available for waitlist via "Notify me".

Promos, Club & Games:
- Promo code SOLEMATE gives 30% off your first purchase.
- The Pairadox Club has 3 tiers: Curious ? (unlocks automatically when spending ₹5,000 in a single order, ~333 pts), Bold ! (800 pts / ₹12,000 spend), Paradox ∞ (1,800 pts / ₹27,000 spend).
- Earn 1 Pair Point per ₹15 spent, 50 pts for Club sign-up, 50 pts first purchase in a new category, 20 pts per review, 25 pts per referral, 5 pts per hidden "?" spotted.
- Hidden "?" spots are tucked into Home, Pair Studio, Journal, Classic Florals, and Play Hub.
- Games in Play Hub: Spot the Paradox (find 5 sneaker differences), Find the ?, and Ride & Reward (brick breaker near the store for coupon RIDE200).

When a user asks for a shoe recommendation or styling advice, recommend the best matching shoe from the 8 current Mithai shoes and set recommendedProductSlug to its exact slug (otherwise omit or set empty string). Also suggest 2-3 short follow-up quick-reply chips (each 2-4 words).`;

app.post('/api/doxy/chat', async (req, res) => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    res.status(503).json({
      error: 'GEMINI_API_KEY is not configured. Please add your API key in Settings > Secrets.',
    });
    return;
  }

  try {
    const { messages } = req.body as {
      messages?: Array<{ role: 'user' | 'model'; text: string }>;
    };

    if (!Array.isArray(messages) || messages.length === 0) {
      res.status(400).json({ error: 'Messages array is required.' });
      return;
    }

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    const contents = messages.map((m) => ({
      role: m.role === 'model' ? 'model' : 'user',
      parts: [{ text: m.text }],
    }));

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents,
      config: {
        systemInstruction: DOXY_SYSTEM_INSTRUCTION,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            reply: {
              type: Type.STRING,
              description: "Doxy's playful, concise response in character.",
            },
            recommendedProductSlug: {
              type: Type.STRING,
              description:
                'Optional exact slug of a recommended PAIRADOX shoe if recommending a specific pair, or empty string if none.',
            },
            followUpChips: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: '2 to 3 short quick-reply options for the user (2-4 words each).',
            },
          },
          required: ['reply', 'followUpChips'],
        },
      },
    });

    const raw = (response.text ?? '{}').trim();
    const parsed = JSON.parse(raw) as {
      reply?: string;
      recommendedProductSlug?: string;
      followUpChips?: string[];
    };

    res.json({
      reply: parsed.reply || "Ha! Ask me about pairs, points, or our story ✦",
      recommendedProductSlug: parsed.recommendedProductSlug || '',
      followUpChips: Array.isArray(parsed.followUpChips) ? parsed.followUpChips.slice(0, 4) : [],
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to reach Doxy AI';
    console.error('Doxy chat error:', message);
    res.status(500).json({ error: message });
  }
});

async function startServer() {
  const PORT = Number(process.env.PORT) || 3000;

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`PAIRADOX server running on http://localhost:${PORT}`);
  });
}

startServer();
