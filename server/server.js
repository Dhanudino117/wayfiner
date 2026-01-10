// server.js


import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import authRoutes from './routes/auth.js';
import tripRoutes from './routes/trips.js';
import { GoogleGenerativeAI } from '@google/generative-ai';
const allowedOrigins = [
  "http://localhost:5173",
  "https://wayfiner.vercel.app",
  process.env.VITE_API_FRONTEND
].filter(Boolean);

const app = express();
app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
     methods: ['GET', 'POST', 'PUT', 'DELETE'], 
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);
app.use(express.json());

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb+srv://dinotech117_db_user:PHXCoDWIp8fPmrJU@wayfiner.easedkf.mongodb.net/';
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Connect DB
mongoose.connect(MONGO_URI)
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.error('❌ MongoDB error:', err));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/trips', tripRoutes);

// Basic input guard
function validate(body) {
  const errors = [];
  const required = ['destination', 'startDate', 'endDate'];
  required.forEach((k) => !body[k] && errors.push(`${k} is required`));

  // crude date check
  if (body.startDate && body.endDate) {
    const s = new Date(body.startDate);
    const e = new Date(body.endDate);
    if (isNaN(s) || isNaN(e) || e < s) errors.push('Invalid date range');
  }
  return errors;
}

// Health
app.get('/', (_req, res) => {
  res.json({ ok: true, name: 'AI Trip Planner API', time: new Date().toISOString() });
});

// Plan endpoint
app.post('/api/plan', async (req, res) => {
  const errors = validate(req.body || {});
  if (errors.length) {
    return res.status(400).json({ ok: false, errors });
  }

  const {
    destination,
    startDate,
    endDate,
    travelers = 1,
    interests = [],
    budgetLevel = 'medium',
    pace = 'balanced',
    extras = '',
  } = req.body;

  // 🔒 Hard stop if API key is missing
  if (!process.env.GEMINI_API_KEY) {
    return res.status(500).json({
      ok: false,
      message: 'AI service unavailable. GEMINI_API_KEY not configured.',
    });
  }

  try {
    const model = genAI.getGenerativeModel({
      model: 'gemini-3-flash-preview',
    });

    const prompt = `
You are an expert travel planner.

Create a REALISTIC, UP-TO-DATE travel itinerary for ${destination}.

Trip details:
- Dates: ${startDate} to ${endDate}
- Travelers: ${travelers}
- Interests: ${interests.join(', ') || 'general sightseeing'}
- Budget: ${budgetLevel}
- Pace: ${pace}
- Extras: ${extras || 'none'}

STRICT RULES:
1. Use ONLY real, currently existing places.
2. Use Google Search to verify restaurants, attractions, and landmarks.
3. DO NOT invent names.
4. DO NOT repeat any place across days.
5. Include neighborhoods and logical travel flow.
6. Return ONLY valid JSON.
`;

    const generationConfig = {
      temperature: 0.6,
      maxOutputTokens: 4000,
      responseMimeType: 'application/json',
      responseSchema: {
        type: 'object',
        properties: {
          destination: { type: 'string' },
          startDate: { type: 'string' },
          endDate: { type: 'string' },
          days: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                date: { type: 'string' },
                title: { type: 'string' },
                summary: { type: 'string' },
                morning: { type: 'string' },
                afternoon: { type: 'string' },
                evening: { type: 'string' },
                foodSuggestions: {
                  type: 'array',
                  items: { type: 'string' },
                },
                tips: {
                  type: 'array',
                  items: { type: 'string' },
                },
              },
              required: [
                'date',
                'title',
                'summary',
                'morning',
                'afternoon',
                'evening',
                'foodSuggestions',
                'tips',
              ],
            },
          },
          budgetLevel: { type: 'string' },
          pace: { type: 'string' },
        },
        required: [
          'destination',
          'startDate',
          'endDate',
          'days',
          'budgetLevel',
          'pace',
        ],
      },
    };

    // Try with Google Search grounding first
    const tools = [{ googleSearch: {} }];

    let result;
    let data;
    
    try {
      result = await model.generateContent({
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        tools,
        generationConfig,
      });

      const text = result?.response?.text?.();
      if (text) {
        data = JSON.parse(text);
      }
    } catch (searchErr) {
      console.warn('Google Search grounding failed, trying without:', searchErr.message);
      
      // Fallback: try without Google Search
      try {
        result = await model.generateContent({
          contents: [{ role: 'user', parts: [{ text: prompt }] }],
          generationConfig,
        });

        const text = result?.response?.text?.();
        if (text) {
          data = JSON.parse(text);
        }
      } catch (fallbackErr) {
        console.error('Both AI attempts failed:', fallbackErr);
        throw fallbackErr;
      }
    }

    // Validate the response
    if (!data || !Array.isArray(data.days) || data.days.length === 0) {
      console.warn('Invalid AI response structure, using mock data');
      const mock = buildMockPlan({ destination, startDate, endDate, travelers, interests, budgetLevel, pace });
      return res.json({ ok: true, source: 'mock-fallback', ...mock });
    }

    return res.json({
      ok: true,
      source: 'gemini',
      ...data,
    });
  } catch (err) {
    console.error('AI generation failed completely:', err);

    // Final fallback to mock data
    const mock = buildMockPlan({ destination, startDate, endDate, travelers, interests, budgetLevel, pace });
    return res.json({ ok: true, source: 'error-fallback', ...mock });
  }
});

app.listen(PORT, () => {
  console.log(`API running on http://localhost:${PORT}`);
});

// -------- helpers --------
function safeParseJSON(s) {
  try { return JSON.parse(s); } catch { return null; }
}

function buildMockPlan({ destination, startDate, endDate, budgetLevel, pace }) {
  const isJapan = destination.toLowerCase().includes('tokyo') || destination.toLowerCase().includes('japan');
  
  const days = enumerateDates(startDate, endDate).map((d, i) => {
    // Simple rotation of activities for mock data variety
    const dayMod = i % 3;
    
    let morning, afternoon, evening, food;
    
    if (dayMod === 0) {
      // Day 1 type activities (Landmarks)
      morning = isJapan 
        ? "09:00 – Visit Senso-ji Temple in Asakusa. Walk through Nakamise Shopping Street for traditional snacks."
        : "09:00 – Start with a visit to the city's most iconic central landmark and surrounding plaza.";
      afternoon = isJapan 
        ? "13:00 – Head to Ueno Park for the National Museum and a relaxing walk by the pond."
        : "13:00 – Explore the main museum district followed by a walk through the historic quarter.";
      evening = isJapan 
        ? "18:00 – Dinner in Asakusa followed by a view of the Skytree from Sumida Park."
        : "18:00 – Sunset views from the city observatory, followed by dinner at a lively local bistro.";
      food = isJapan 
        ? ["Ichiran Ramen (Classic Tonkotsu)", "Asakusa Menchi (Street Food)", "Musashi (Sushi)"]
        : ["The Local Kitchen (Traditional)", "City Grill (Modern Fusion)", "Street Food Market (Snacks)"];
    } else if (dayMod === 1) {
      // Day 2 type activities (Culture/Shopping)
      morning = isJapan 
        ? "10:00 – Explore Meiji Shrine in Harajuku, a peaceful forest in the city center."
        : "10:00 – Visit the botanical gardens or main city park for a morning walk.";
      afternoon = isJapan 
        ? "14:00 – Walk down Takeshita Street for quirky fashion, then Omotesando for luxury architecture."
        : "14:00 – Shopping in the design district or visiting local artisan workshops.";
      evening = isJapan 
        ? "19:00 – Shibuya Crossing chaos and nightlife. Visit the Hachiko statue."
        : "19:00 – Evening performance at the theater or a live music venue detour.";
      food = isJapan 
        ? ["Harajuku Gyoza Lou (Dumplings)", "Maisen Tonkatsu (Pork Cutlet)", "Afuri Ramen (Yuzu Ramen)"]
        : ["Bistro Corner (French inspired)", "The Green Table (Vegetarian)", "Night Market Stalls"];
    } else {
      // Day 3 type activities (Modern/Tech or Nature)
      morning = isJapan 
        ? "09:30 – Visit TeamLab Planets in Toyosu for an immersive digital art experience."
        : "09:30 – Take a ferry to a nearby island or visit a waterfront district.";
      afternoon = isJapan 
        ? "13:00 – Explore Odaiba's futuristic architecture and see the Unicorn Gundam statue."
        : "13:00 – Rent bikes and ride along the river path or coast.";
      evening = isJapan 
        ? "18:00 – Relax at Oedo Onsen Monogatari (hot springs theme park) before heading back."
        : "18:00 – Rooftop dinner with panoramic views of the skyline.";
      food = isJapan 
        ? ["Tsukiji Outer Market (Seafood)", "Gonpachi (Izakaya from Kill Bill)", "Kua Aina (Burgers)"]
        : ["Sea Salt (Seafood)", "Sky Lounge (Cocktails & Bites)", "Pasta Fresca (Italian)"];
    }

    return {
      date: d,
      title: `Day ${i + 1}: ${isJapan ? 'Tokyo Adventure' : 'Exploring ' + destination}`,
      summary: `Day ${i + 1} of your trip, focusing on ${dayMod === 0 ? 'landmarks' : dayMod === 1 ? 'culture' : 'leisure'}.`,
      morning,
      afternoon,
      evening,
      foodSuggestions: food,
      tips: [
        "Wear comfortable walking shoes today.",
        "Check opening times for specific venues.",
        "Keep your camera ready!"
      ],
    };
  });

  return {
    destination,
    startDate,
    endDate,
    days,
    budgetLevel,
    pace,
  };
}

function enumerateDates(isoStart, isoEnd) {
  const s = new Date(isoStart);
  const e = new Date(isoEnd);
  const out = [];
  if (isNaN(s) || isNaN(e) || e < s) return out;
  for (let d = new Date(s); d <= e; d.setDate(d.getDate() + 1)) {
    out.push(d.toISOString().slice(0, 10));
  }
  return out;
}
