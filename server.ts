import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import dotenv from 'dotenv';
import Groq from 'groq-sdk';
import { GoogleGenAI } from '@google/genai';
import { SYSTEM_PERSONA_PROMPT, generateDynamicChatGPTResponse } from './src/constants/aiAssistantKnowledge';

// Load environment variables from .env and .env.local
dotenv.config();
dotenv.config({ path: '.env.local' });

const app = express();
const PORT = 3000;

app.use(express.json());

// In-memory rate limiting map: ip -> timestamps[]
const rateLimitMap = new Map<string, number[]>();
const RATE_LIMIT_MAX = 15;
const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000; // 1 hour

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Executive AI Assistant (Aria) Streaming Endpoint
app.post('/api/chat', async (req, res) => {
  try {
    const clientIp = (req.headers['x-forwarded-for'] as string || req.socket.remoteAddress || '127.0.0.1').split(',')[0].trim();
    const now = Date.now();

    // 1. Rate Limiting Check (15 requests per hour per IP)
    const timestamps = (rateLimitMap.get(clientIp) || []).filter(ts => now - ts < RATE_LIMIT_WINDOW_MS);
    if (timestamps.length >= RATE_LIMIT_MAX) {
      return res.status(429).json({ 
        error: 'Rate limit exceeded (15 requests/hour per IP).',
        reply: "Aria's taking a short breather (rate limit). Please try again in a minute!"
      });
    }

    const { message, history } = req.body || {};

    if (!message || typeof message !== 'string') {
      return res.status(400).json({ error: 'Message parameter is required.' });
    }

    // 2. Input Length Check (Cap input at 500 chars)
    if (message.length > 500) {
      return res.status(400).json({ 
        error: 'Input exceeds 500 characters limit.',
        reply: '⚠️ Input exceeds maximum allowed length of 500 characters.' 
      });
    }

    // Update IP rate limit timestamp
    timestamps.push(now);
    rateLimitMap.set(clientIp, timestamps);

    // Format full conversation history
    const formattedHistory = (history || []).map((h: any) => ({
      role: h.role || (h.sender === 'user' ? 'user' : 'assistant'),
      content: h.content || h.text || ''
    })).filter((item: any) => item.content && item.content.trim().length > 0);

    const groqApiKey = process.env.GROQ_API_KEY;

    if (groqApiKey && groqApiKey.trim() && groqApiKey !== 'your_groq_api_key_here') {
      try {
        const groq = new Groq({ apiKey: groqApiKey.trim() });
        const stream = await groq.chat.completions.create({
          model: 'llama-3.3-70b-versatile',
          messages: [
            { role: 'system', content: SYSTEM_PERSONA_PROMPT },
            ...formattedHistory,
            { role: 'user', content: message }
          ],
          temperature: 0.8,
          max_tokens: 400,
          stream: true,
        });

        res.setHeader('Content-Type', 'text/event-stream');
        res.setHeader('Cache-Control', 'no-cache');
        res.setHeader('Connection', 'keep-alive');

        for await (const chunk of stream) {
          const content = chunk.choices[0]?.delta?.content || '';
          if (content) {
            res.write(`data: ${JSON.stringify({ chunk: content })}\n\n`);
          }
        }

        res.write('data: [DONE]\n\n');
        return res.end();
      } catch (err: any) {
        console.warn('Groq SDK streaming failed, using fallback:', err.message || err);
        if (res.headersSent) {
          return res.end();
        }
        if (err?.status === 429) {
          return res.status(429).json({ 
            error: 'Rate limit reached on Groq API', 
            reply: "Aria's taking a short breather (rate limit). Please try again in a minute!" 
          });
        }
      }
    }

    // 4. Fallback to Gemini API if available
    const geminiApiKey = process.env.GEMINI_API_KEY;
    if (!res.headersSent && geminiApiKey && geminiApiKey.trim()) {
      try {
        const ai = new GoogleGenAI({ apiKey: geminiApiKey.trim() });
        const historyText = formattedHistory.map((h: any) => `${h.role.toUpperCase()}: ${h.content}`).join('\n');
        const fullPrompt = `${SYSTEM_PERSONA_PROMPT}\n\nCONVERSATION HISTORY:\n${historyText}\n\nUSER: ${message}\n\nARIA:`;

        const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash',
          contents: fullPrompt,
          config: { temperature: 0.8 }
        });

        if (response && response.text) {
          return res.json({ reply: response.text });
        }
      } catch (err: any) {
        console.warn('Gemini API call error:', err.message || err);
      }
    }

    // 5. Guaranteed dynamic engine fallback
    if (!res.headersSent) {
      const reply = generateDynamicChatGPTResponse(message, formattedHistory);
      return res.json({ reply });
    }

  } catch (error: any) {
    console.error('Error in /api/chat endpoint:', error);
    if (!res.headersSent) {
      const reply = generateDynamicChatGPTResponse(req.body?.message || '');
      return res.json({ reply });
    }
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
