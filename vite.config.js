import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// Optional, local-only demo endpoint. The secret stays on the server.
function geminiLocal(env) {
  const endpoint = async (req, res) => {
    const reply = (code, body) => {
      res.statusCode = code;
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.setHeader('Cache-Control', 'no-store');
      res.end(JSON.stringify(body));
    };
    if (req.method !== 'POST') return reply(405, { error: 'method' });
    if (!['127.0.0.1','::1','::ffff:127.0.0.1'].includes(req.socket.remoteAddress)) return reply(403, { error: 'local_only' });
    if (!env.GEMINI_API_KEY) return reply(503, { error: 'demo_mode' });
    const model = env.GEMINI_MODEL;
    if (!model || !/^[a-zA-Z0-9._-]+$/.test(model)) return reply(503, { error: 'configure_model' });
    try {
      let data = '';
      for await (const chunk of req) {
        data += chunk;
        if (data.length > 16000) return reply(413, { error: 'too_large' });
      }
      const { prompt, systemInstruction } = JSON.parse(data);
      if (typeof prompt !== 'string' || typeof systemInstruction !== 'string') return reply(400, { error: 'invalid_input' });
      const result = await fetch('https://generativelanguage.googleapis.com/v1beta/models/' + model + ':generateContent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': env.GEMINI_API_KEY },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          systemInstruction: { parts: [{ text: systemInstruction + '\nاستخدم بيانات افتراضية فقط. لا تدع إرسال تنبيه أو تنفيذ إجراء حقيقي.' }] },
          generationConfig: { maxOutputTokens: 450 }
        }),
        signal: AbortSignal.timeout(16000)
      });
      if (!result.ok) return reply(502, { error: 'provider_unavailable' });
      const json = await result.json();
      const text = json.candidates?.[0]?.content?.parts?.filter(p => !p.thought && p.text).map(p => p.text).join('\n');
      return text ? reply(200, { text }) : reply(502, { error: 'empty_result' });
    } catch { return reply(502, { error: 'provider_unavailable' }); }
  };
  return {
    name: 'gol-local-gemini',
    configureServer(server) { server.middlewares.use('/api/gemini', endpoint); },
    configurePreviewServer(server) { server.middlewares.use('/api/gemini', endpoint); }
  };
}

export default defineConfig(({ mode }) => {
  const env = { ...loadEnv(mode, process.cwd(), ''), ...process.env };
  return {
    plugins: [react(), geminiLocal(env)],
    server: { host: '127.0.0.1' },
    preview: { host: '127.0.0.1' },
  };
});
