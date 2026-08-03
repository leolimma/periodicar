import { Config, Context } from '@netlify/functions';
import { GoogleGenAI } from '@google/genai';

export default async (req: Request, context: Context) => {
  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Método não permitido.' }), {
      status: 405,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  try {
    const body = await req.json().catch(() => ({}));
    const { prompt } = body;

    if (!prompt || typeof prompt !== 'string') {
      return new Response(JSON.stringify({ error: 'Prompt é obrigatório.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return new Response(
        JSON.stringify({
          reply:
            'A chave GEMINI_API_KEY não foi configurada no ambiente Netlify. Adicione a variável GEMINI_API_KEY nas configurações de ambiente do seu site no Netlify!',
        }),
        {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        }
      );
    }

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
    const model = 'gemini-3.6-flash';

    const systemInstruction =
      'Você é o Professor Quântico, um cientista amigável e especialista em Química Geral, Orgânica e Inorgânica. Responda em português do Brasil de forma concisa, empolgante, didática e cientificamente precisa. Explique reações, propriedades atômicas e curiosidades de forma simples.';

    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        systemInstruction,
      },
    });

    const reply = response.text || 'Desculpe, não consegui formular uma resposta para sua pergunta.';

    return new Response(JSON.stringify({ reply }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err: any) {
    console.error('Erro na Netlify Function Gemini:', err);
    return new Response(
      JSON.stringify({
        reply: 'Ocorreu um erro ao consultar o modelo de química. Tente novamente em instantes.',
      }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }
};

export const config: Config = {
  path: ['/api/ai/chemistry', '/.netlify/functions/api'],
};
