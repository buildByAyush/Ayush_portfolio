import Groq from 'groq-sdk';
import dotenv from 'dotenv';
import { SYSTEM_PERSONA_PROMPT, generateDynamicChatGPTResponse } from '../src/constants/aiAssistantKnowledge';

dotenv.config();
dotenv.config({ path: '.env.local' });

const rateLimitMap = new Map<string, number[]>();
const RATE_LIMIT_MAX = 15;
const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000; // 1 hour

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  try {
    const clientIp = (req.headers['x-forwarded-for'] as string || req.socket?.remoteAddress || '127.0.0.1').split(',')[0].trim();
    const now = Date.now();

    // 1. Rate Limiting Check (15 requests/hour per IP)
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
    })).filter((item: any) => item.content.trim().length > 0);

    // 3. Groq SDK Streaming (llama-3.3-70b-versatile)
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
        if (err?.status === 429) {
          return res.status(429).json({ 
            error: 'Rate limit reached on Groq API', 
            reply: "Aria's taking a short breather (rate limit). Please try again in a minute!" 
          });
        }
        console.warn('Groq SDK streaming error in Vercel function:', err.message || err);
      }
    }

    // 4. Fallback engine
    const reply = generateDynamicChatGPTResponse(message, formattedHistory);
    return res.json({ reply });

  } catch (error: any) {
    console.error('Vercel serverless error in /api/chat:', error);
    const reply = generateDynamicChatGPTResponse(req.body?.message || '');
    return res.json({ reply });
  }
}
