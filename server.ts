import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Server-side Gemini API Route
  app.post('/api/ai/chemistry', async (req, res) => {
    try {
      const { prompt } = req.body;
      if (!prompt || typeof prompt !== 'string') {
        return res.status(400).json({ error: 'Prompt é obrigatório.' });
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(200).json({
          reply: 'A chave GEMINI_API_KEY não foi configurada no ambiente. Adicione a chave nas configurações do AI Studio para habilitar a inteligência artificial completa!'
        });
      }

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build'
          }
        }
      });
      const model = 'gemini-3.6-flash';

      const systemInstruction =
        'Você é o Professor Quântico, um cientista amigável e especialista em Química Geral, Orgânica e Inorgânica. Responda em português do Brasil de forma concisa, empolgante, didática e cientificamente precisa. Explique reações, propriedades atômicas e curiosidades de forma simples.';

      const response = await ai.models.generateContent({
        model,
        contents: prompt,
        config: {
          systemInstruction
        }
      });

      const reply = response.text || 'Desculpe, não consegui formular uma resposta para sua pergunta.';
      return res.json({ reply });
    } catch (err: any) {
      console.error('Erro na API do Gemini:', err);
      return res.status(500).json({
        reply: 'Ocorreu um erro ao consultar o modelo de química. Tente novamente em instantes.'
      });
    }
  });

  // Vite middleware setup for Development & Static serving for Production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
  });
}

startServer();
