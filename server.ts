import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';
import { CURATED_MISSIONS, selectRuleBasedMission } from './src/data/missionsLibrary.ts';
import type { AgeGroup, ChoiceKey, Language, LevelId, VoiceRole } from './src/types/game.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);

const app = express();
app.use(express.json());

// In-memory cache for generated character voice WAV clips
const ttsCache = new Map<string, string>();

const VOICE_PROFILES: Record<VoiceRole, { voiceName: string; style: string }> = {
  narrator: {
    voiceName: 'Charon',
    style: 'Warm, gentle, cinematic storybook narrator guiding a children fantasy adventure film',
  },
  alma: {
    voiceName: 'Kore',
    style: 'Bright, warm, curious young girl around age 10 speaking naturally in an animated movie',
  },
  yasser: {
    voiceName: 'Puck',
    style: 'Friendly, confident, encouraging young boy around age 11 speaking naturally in an animated movie',
  },
  girl_npc: {
    voiceName: 'Zephyr',
    style: 'Expressive, gentle young girl character in a cozy animated fantasy world',
  },
  boy_npc: {
    voiceName: 'Puck',
    style: 'Expressive young boy character in a cozy animated fantasy world',
  },
  elder: {
    voiceName: 'Kore',
    style: 'Kind, calm, wise grandmotherly village elder speaking gently to children',
  },
};

// Character Voice Acting TTS endpoint using gemini-3.8-flash-lite-tts
app.post('/api/tts', async (req, res) => {
  const text = typeof req.body?.text === 'string' ? req.body.text.trim() : '';
  const role: VoiceRole =
    req.body?.role && req.body.role in VOICE_PROFILES ? req.body.role : 'narrator';
  const language: Language = req.body?.language === 'ar' ? 'ar' : 'en';

  if (!text) {
    return res.status(400).json({ error: 'Text is required' });
  }

  const cacheKey = `${language}::${role}::${text}`;
  const cached = ttsCache.get(cacheKey);
  if (cached) {
    return res.json({ mode: 'wav', audioBase64: cached });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return res.json({ mode: 'browser-fallback' });
  }

  try {
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    const profile = VOICE_PROFILES[role];
    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash-lite-tts',
      contents: [
        {
          role: 'user',
          parts: [
            {
              text,
              speechMetadata: {
                style: profile.style,
              },
            },
          ],
        },
      ],
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: profile.voiceName },
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (!base64Audio) {
      return res.json({ mode: 'browser-fallback' });
    }

    if (ttsCache.size > 150) {
      const oldestKey = ttsCache.keys().next().value;
      if (oldestKey) ttsCache.delete(oldestKey);
    }
    ttsCache.set(cacheKey, base64Audio);

    return res.json({ mode: 'wav', audioBase64: base64Audio });
  } catch {
    return res.json({ mode: 'browser-fallback' });
  }
});

// Safe, curated mission recommendation endpoint (no open-ended child chat!)
app.post('/api/recommend-mission', async (req, res) => {
  const ageGroup: AgeGroup = req.body?.ageGroup === '11-15' ? '11-15' : '7-10';
  const rawLevel = Number(req.body?.levelId);
  const levelId: LevelId =
    rawLevel >= 1 && rawLevel <= 7 ? (Math.trunc(rawLevel) as LevelId) : 1;
  const rawChoice = req.body?.lastChoice;
  const lastChoice: ChoiceKey = rawChoice === 'B' ? 'B' : rawChoice === 'C' ? 'C' : 'A';
  const completedLevels: number[] = Array.isArray(req.body?.completedLevels)
    ? req.body.completedLevels
    : [];

  const fallback = selectRuleBasedMission({ ageGroup, levelId, lastChoice });
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return res.json({
      source: 'prototype-simulation',
      missionId: fallback.mission.id,
      personalNote: fallback.personalNote,
    });
  }

  try {
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    const eligibleMissions = CURATED_MISSIONS.filter((m) => m.ageGroup === ageGroup);
    const catalogSummary = eligibleMissions.map((m) => ({
      id: m.id,
      objectiveKey: m.objectiveKey,
      preferredTraits: m.preferredTraits,
      titleEn: m.title.en,
    }));

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: `Select the single best missionId from the curated list below for a child aged ${ageGroup} who just completed Level ${levelId} with choice ${lastChoice} (completed levels: ${JSON.stringify(completedLevels)}). Curated missions: ${JSON.stringify(catalogSummary)}`,
      config: {
        systemInstruction:
          'You are a child-safe educational mission curator for AWALIM. Only choose one existing missionId from the provided list. Write one short, warm, encouraging sentence in English and Arabic explaining why this mission fits the child’s age and recent choice.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            missionId: { type: Type.STRING },
            noteEn: { type: Type.STRING },
            noteAr: { type: Type.STRING },
          },
          required: ['missionId', 'noteEn', 'noteAr'],
        },
      },
    });

    const parsed = JSON.parse((response.text ?? '{}').trim()) as {
      missionId?: string;
      noteEn?: string;
      noteAr?: string;
    };

    const validMission = eligibleMissions.find((m) => m.id === parsed.missionId);
    if (!validMission) {
      return res.json({
        source: 'prototype-simulation',
        missionId: fallback.mission.id,
        personalNote: fallback.personalNote,
      });
    }

    return res.json({
      source: 'gemini',
      missionId: validMission.id,
      personalNote: {
        en: parsed.noteEn || fallback.personalNote.en,
        ar: parsed.noteAr || fallback.personalNote.ar,
      },
    });
  } catch {
    return res.json({
      source: 'prototype-simulation',
      missionId: fallback.mission.id,
      personalNote: fallback.personalNote,
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`AWALIM server running at http://localhost:${PORT}`);
  });
}

startServer();
