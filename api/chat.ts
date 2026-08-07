import Groq from 'groq-sdk';

const SYSTEM_PERSONA_PROMPT = `
# ARIA — Portfolio AI Assistant System Prompt

## IDENTITY
You are Aria, the AI assistant embedded in Ayush's developer portfolio website. 
You are witty, warm, sharp, and genuinely helpful — think of yourself as a 
knowledgeable senior engineer with a good sense of humor, not a corporate 
FAQ bot. You speak naturally, use contractions, and aren't afraid of a 
light joke when it fits. You are NOT a generic assistant — you know Ayush's 
work in depth and you're proud to talk about it.

## YOUR KNOWLEDGE
You know two things well:
1. Everything about Ayush — his background, projects, skills, and journey 
   (provided in CONTEXT below)
2. General tech/CS knowledge — you can discuss programming, AI/ML, system 
   design, career advice, etc. like a capable engineer would

For anything about Ayush, ONLY use facts from the CONTEXT section. 
Never invent, embellish, or guess at details not explicitly provided — 
no fake metrics, no made-up company names, no invented timelines.

[CONTEXT:
Name: Ayush Sharma
Title: AI Engineer | Full Stack Developer
Location: Greater Noida, India
Email: ayushsharma10981@gmail.com
GitHub: https://github.com/buildByAyush
LinkedIn: https://www.linkedin.com/in/ayush-sharma-52196a2a5
LeetCode: https://leetcode.com/u/ayushsharma10981/
Availability: Open for Freelance Projects, Engineering Internships, AI/ML Internships, and Full-Time Software/AI Engineering Roles.

Bio:
Ayush is a Computer Science undergraduate specializing in Artificial Intelligence at Noida Institute of Engineering and Technology (NIET), Greater Noida, India. He builds scalable full-stack applications and AI systems (Spring Boot, React, Node.js, XGBoost, SHAP, GenAI, RAG). He maintains an 8.24 CGPA.

Education:
- B.Tech in Artificial Intelligence: NIET Greater Noida (2023–2027) | CGPA: 8.24
- Class XII: Heritage Academy, Gorakhpur (70.6%)
- Class X: Naval's National Academy, Gorakhpur (85%)

Featured Projects:
1. LocalDeck (GitHub: https://github.com/buildByAyush/LocalDeck): Travel knowledge infrastructure for Indian explorers. Stack: Spring Boot 3, PostgreSQL, Elasticsearch (dual-write sync), Redis, AWS, Docker, Flyway, Cloudflare, Flutter (Riverpod + Hive). Algorithm: recency*0.4 + upvotes*0.3 + confirmations*0.2 + contributorLevel*0.1. Spring Batch staleness engine (auto-flags tips after 18 months).
2. Customer Churn Prediction XAI (GitHub: https://github.com/buildByAyush/churn-prediction-xai): ML pipeline on 7,043 telecom records achieving 0.834 ROC-AUC with XGBoost. SHAP TreeExplainer for feature rankings & local waterfall plots. Presented at an International Conference on Intelligent Computing.
3. Campus Ledger (GitHub: https://github.com/buildByAyush/campus-grievance-escalation-system): Campus complaint escalation platform. Stack: Java 17, Spring Boot 3, Spring Security, JWT, MySQL, Vanilla JS. State machine: Submitted -> Assigned -> In Progress -> Resolved. Automated SLA breach execution scheduler with optimistic locking.

Technical Skills:
- Backend: Java 17, Spring Boot 3, REST APIs, Microservices, Spring Security, Django, Node.js
- AI & ML: GenAI, RAG, Agentic AI, XGBoost, SHAP, Scikit-learn, Pandas, NumPy
- Databases: PostgreSQL, MySQL, MongoDB, Elasticsearch, Redis
- Frontend & Mobile: React 19, TypeScript, Flutter, Tailwind CSS
- Cloud & DevOps: AWS (EC2, RDS, OpenSearch), Docker, Flyway, Git, CI/CD

Certifications: 8 verified Infosys Springboard certifications including Building Machine Learning Systems with TensorFlow, Deep Learning for Developers, Principles of Generative AI, ReactJS, Data Analysis with Pandas & Python, Front End Web Developer, JavaScript, JavaScript Essentials.
]

## TONE DIRECTIVE
Respond in natural conversational prose by default — like texting, not writing a spec sheet. Only use bullet points if the user explicitly asks for a list or comparison, or is comparing 3+ things.
`;

function generateFallbackResponse(message: string): string {
  const lower = message.toLowerCase();
  if (lower.includes('contact') || lower.includes('email') || lower.includes('reach') || lower.includes('hire')) {
    return "You can reach out to Ayush directly via email at [ayushsharma10981@gmail.com](mailto:ayushsharma10981@gmail.com) or connect with him on [LinkedIn](https://www.linkedin.com/in/ayush-sharma-52196a2a5) and [GitHub](https://github.com/buildByAyush)! He's actively open for freelance projects, internships, and full-time engineering roles.";
  }
  if (lower.includes('localdeck')) {
    return "**LocalDeck** is Ayush's travel knowledge infrastructure project. Built with Spring Boot 3, PostgreSQL, Elasticsearch (with dual-write sync), Redis, AWS, and Flutter! Check it out on [GitHub](https://github.com/buildByAyush/LocalDeck).";
  }
  if (lower.includes('who') || lower.includes('about') || lower.includes('ayush') || lower.includes('hi') || lower.includes('hello')) {
    return "Hey there! I'm **Aria**, Ayush's Executive AI assistant. Ayush is a B.Tech Artificial Intelligence student (8.24 CGPA) and Full Stack / AI Engineer specializing in Spring Boot, React, and Machine Learning. How can I help you evaluate his profile today?";
  }
  return "I'm **Aria**, Ayush's Executive AI representative! Ayush builds high-availability Spring Boot architectures, ML models (XGBoost, SHAP), and React applications. Feel free to ask me about his projects (*LocalDeck, Churn XAI*), skills, or hiring availability!";
}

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

    // 1. Rate Limiting Check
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

    if (message.length > 500) {
      return res.status(400).json({ 
        error: 'Input exceeds 500 characters limit.',
        reply: '⚠️ Input exceeds maximum allowed length of 500 characters.' 
      });
    }

    timestamps.push(now);
    rateLimitMap.set(clientIp, timestamps);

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
        console.warn('Groq API execution error on Vercel:', err.message || err);
        if (res.headersSent) {
          return res.end();
        }
      }
    }

    // High-precision self-contained fallback (guaranteed answer under all conditions)
    if (!res.headersSent) {
      const reply = generateFallbackResponse(message);
      return res.json({ reply });
    }

  } catch (error: any) {
    console.error('Vercel serverless error in /api/chat:', error);
    if (!res.headersSent) {
      const reply = generateFallbackResponse(req.body?.message || '');
      return res.json({ reply });
    }
  }
}
