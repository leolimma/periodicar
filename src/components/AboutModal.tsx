import React from 'react';
import { X, Sparkles, Atom, Bot, QrCode, Download, ShieldCheck } from 'lucide-react';

interface AboutModalProps {
  onClose: () => void;
}

export const AboutModal: React.FC<AboutModalProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="w-full max-w-lg bg-white border-t sm:border border-slate-200 rounded-t-3xl sm:rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-slide-up sm:animate-scale-up text-slate-900">
        
        {/* Mobile Handle */}
        <div className="w-12 h-1.5 bg-slate-300 rounded-full mx-auto my-2.5 sm:hidden" />

        {/* Header */}
        <div className="p-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white shadow-md flex items-center justify-center shrink-0">
              <Atom className="w-6 h-6 animate-spin-slow" />
            </div>
            <div>
              <div className="inline-flex items-center gap-1 text-[10px] font-mono font-bold uppercase tracking-wider text-indigo-700 bg-indigo-100 px-2 py-0.5 rounded border border-indigo-200">
                <Sparkles className="w-3 h-3 text-indigo-600" /> PWA • QR Code & Vídeo
              </div>
              <h3 className="text-base font-black text-slate-900 font-sans tracking-tight">
                Sobre o ElementalPro
              </h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl border border-slate-300 active:scale-95 transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-5 overflow-y-auto space-y-4 text-xs text-slate-700 leading-relaxed font-sans">
          <div className="bg-gradient-to-br from-indigo-50 to-sky-50 p-4 rounded-2xl border border-indigo-100/80 space-y-2">
            <h4 className="text-sm font-black text-indigo-950 font-sans">
              Explorador da Tabela Periódica
            </h4>
            <p className="text-slate-600">
              Toque em qualquer elemento para assistir a vídeos demonstrativos no YouTube, examinar propriedades atômicas ou escanear o <strong>QR Code do elemento</strong> para abrir sua página diretamente.
            </p>
          </div>

          <div className="space-y-2.5">
            <h5 className="text-xs font-bold font-mono text-slate-500 uppercase tracking-wider">
              Recursos Principais
            </h5>

            <div className="grid grid-cols-1 gap-2">
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex items-start gap-3">
                <div className="p-2 bg-indigo-100 text-indigo-600 rounded-lg shrink-0">
                  <Atom className="w-4 h-4" />
                </div>
                <div>
                  <h6 className="font-bold text-slate-900 text-xs">118 Elementos Químicos</h6>
                  <p className="text-[11px] text-slate-500">
                    Propriedades detalhadas, massa atômica, configuração eletrônica e modelos 3D de Bohr.
                  </p>
                </div>
              </div>

              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex items-start gap-3">
                <div className="p-2 bg-indigo-600 text-white rounded-lg shrink-0">
                  <QrCode className="w-4 h-4" />
                </div>
                <div>
                  <h6 className="font-bold text-slate-900 text-xs">Cartas e Leitor de QR Code</h6>
                  <p className="text-[11px] text-slate-500">
                    Escaneie o QR Code de qualquer carta para abrir diretamente a página do elemento com o vídeo em destaque.
                  </p>
                </div>
              </div>

              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex items-start gap-3">
                <div className="p-2 bg-cyan-100 text-cyan-700 rounded-lg shrink-0">
                  <Bot className="w-4 h-4" />
                </div>
                <div>
                  <h6 className="font-bold text-slate-900 text-xs">Professor Quântico IA</h6>
                  <p className="text-[11px] text-slate-500">
                    Assistente virtual baseado no Gemini AI para tirar dúvidas sobre reações e equações.
                  </p>
                </div>
              </div>

              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex items-start gap-3">
                <div className="p-2 bg-emerald-100 text-emerald-700 rounded-lg shrink-0">
                  <Download className="w-4 h-4" />
                </div>
                <div>
                  <h6 className="font-bold text-slate-900 text-xs">Tecnologia PWA</h6>
                  <p className="text-[11px] text-slate-500">
                    Instale diretamente no seu smartphone Android, iPhone ou computador para acesso offline.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-200 bg-slate-50 flex justify-between items-center text-[11px] font-mono text-slate-500">
          <span className="flex items-center gap-1 font-semibold text-slate-700">
            <ShieldCheck className="w-4 h-4 text-emerald-600" /> ElementalPro v2.0
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl active:scale-95 transition-all shadow-md shadow-indigo-500/20"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
};
