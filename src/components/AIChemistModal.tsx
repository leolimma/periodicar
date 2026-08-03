import React, { useState } from 'react';
import { X, Send, Bot, Sparkles, Atom, Flame, BookOpen, AlertCircle } from 'lucide-react';

interface AIChemistModalProps {
  onClose: () => void;
}

export const AIChemistModal: React.FC<AIChemistModalProps> = ({ onClose }) => {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Array<{ role: 'user' | 'assistant'; text: string }>>([
    {
      role: 'assistant',
      text: 'Olá! Sou o Professor Quântico 🧪, seu assistente de química com Inteligência Artificial. Pode me perguntar sobre reações químicas, ligações atômicas, propriedades dos elementos ou experimentos!'
    }
  ]);

  const handleAsk = async (questionText?: string) => {
    const q = questionText || prompt;
    if (!q.trim() || loading) return;

    setMessages(prev => [...prev, { role: 'user', text: q }]);
    if (!questionText) setPrompt('');
    setLoading(true);

    try {
      const response = await fetch('/api/ai/chemistry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: q })
      });

      if (!response.ok) {
        throw new Error('Falha na resposta do assistente.');
      }

      const data = await response.json();
      setMessages(prev => [...prev, { role: 'assistant', text: data.reply || 'Não consegui processar essa dúvida no momento.' }]);
    } catch (err) {
      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          text: 'Ocorreu um erro ao conectar com a Inteligência Artificial. Por favor, tente novamente.'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const sampleQuestions = [
    'O que acontece quando o Sódio (Na) reage com a Água (H₂O)?',
    'Por que os Gases Nobres raramente reagem com outros elementos?',
    'Qual a diferença entre diamante e grafite, se ambos são de Carbono?',
    'O que torna o Flúor o elemento mais eletronegativo?'
  ];

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-white border border-slate-200 rounded-3xl shadow-2xl flex flex-col h-[600px] overflow-hidden animate-scale-up text-slate-900">
        {/* Header */}
        <div className="p-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-indigo-100 text-indigo-600 border border-indigo-200">
              <Bot className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h3 className="text-sm font-black text-slate-900 flex items-center gap-2">
                Professor Quântico IA <span className="text-[10px] bg-indigo-100 text-indigo-700 font-mono font-bold px-2 py-0.5 rounded-full border border-indigo-200">Gemini AI</span>
              </h3>
              <p className="text-xs text-slate-600 font-medium">Tire dúvidas de química e simule reações em tempo real</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl border border-slate-300"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 p-4 overflow-y-auto space-y-3 font-sans bg-slate-50/50">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {msg.role === 'assistant' && (
                <div className="w-8 h-8 rounded-xl bg-indigo-100 text-indigo-700 border border-indigo-200 flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4" />
                </div>
              )}

              <div
                className={`max-w-[80%] p-3.5 rounded-2xl text-xs leading-relaxed font-medium shadow-sm ${
                  msg.role === 'user'
                    ? 'bg-indigo-600 text-white rounded-tr-none'
                    : 'bg-white border border-slate-200 text-slate-800 rounded-tl-none'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-2 text-indigo-700 text-xs font-mono font-bold p-2.5 bg-indigo-50 rounded-xl border border-indigo-200 w-fit">
              <Sparkles className="w-4 h-4 animate-spin text-indigo-600" /> Analisando reação atômica...
            </div>
          )}
        </div>

        {/* Suggested Questions */}
        <div className="p-3 bg-slate-100 border-t border-slate-200 flex items-center gap-2 overflow-x-auto">
          {sampleQuestions.map((sq, i) => (
            <button
              key={i}
              onClick={() => handleAsk(sq)}
              className="px-2.5 py-1 bg-white hover:bg-indigo-50 text-slate-800 hover:text-indigo-700 rounded-lg text-[11px] font-mono font-semibold whitespace-nowrap border border-slate-300 transition-all shrink-0 shadow-sm"
            >
              {sq}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="p-3 border-t border-slate-200 bg-white flex items-center gap-2">
          <input
            type="text"
            placeholder="Pergunte algo sobre química..."
            value={prompt}
            onChange={e => setPrompt(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleAsk()}
            className="flex-1 bg-slate-50 border border-slate-300 text-xs text-slate-900 px-3 py-2.5 rounded-xl focus:outline-none focus:border-indigo-500 font-mono"
          />
          <button
            onClick={() => handleAsk()}
            disabled={loading || !prompt.trim()}
            className="p-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-bold rounded-xl transition-all shadow-md shadow-indigo-500/20"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
