import React from 'react';
import { QrCode, ScanLine, Bot, Atom } from 'lucide-react';

interface HeaderProps {
  onOpenQRScanner: () => void;
  onOpenQRGallery: () => void;
  onOpenAIChemist: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenQRScanner,
  onOpenQRGallery,
  onOpenAIChemist
}) => {
  return (
    <header className="w-full bg-white/90 backdrop-blur-md border-b border-slate-200 sticky top-0 z-30 px-4 py-3 shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        {/* Brand Logo & Title */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white shadow-md shadow-indigo-500/20 flex items-center justify-center shrink-0">
            <Atom className="w-6 h-6 animate-spin-slow" />
          </div>

          <div>
            <h1 className="text-xl font-black text-slate-900 tracking-tighter flex items-center gap-2 font-sans">
              ELEMENTAL<span className="text-indigo-600">PRO</span>
              <span className="bg-indigo-100 text-indigo-700 border border-indigo-300 text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded">
                PWA • QR Code
              </span>
            </h1>
            <p className="text-[10px] text-slate-500 uppercase tracking-widest font-mono font-medium">
              Tabela Periódica Interativa & QR Code
            </p>
          </div>
        </div>

        {/* Action Buttons (Desktop only - Mobile uses bottom nav bar) */}
        <div className="hidden md:flex items-center gap-2 justify-end">
          <button
            onClick={onOpenQRScanner}
            className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-mono font-bold text-xs rounded-xl shadow-md shadow-indigo-500/20 flex items-center gap-2 transition-all hover:scale-105 shrink-0"
          >
            <ScanLine className="w-4 h-4" />
            Ler QR Code
          </button>

          <button
            onClick={onOpenQRGallery}
            className="px-3.5 py-2 bg-amber-50 hover:bg-amber-100 text-amber-900 font-mono font-bold text-xs rounded-xl border border-amber-300 flex items-center gap-2 transition-all hover:scale-105 shrink-0"
          >
            <QrCode className="w-4 h-4 text-amber-600" />
            Cartas QR
          </button>

          <button
            onClick={onOpenAIChemist}
            className="px-3.5 py-2 bg-cyan-50 hover:bg-cyan-100 text-cyan-900 font-mono font-bold text-xs rounded-xl border border-cyan-300 flex items-center gap-2 transition-all hover:scale-105 shrink-0"
          >
            <Bot className="w-4 h-4 text-cyan-600" />
            Professor IA
          </button>
        </div>
      </div>
    </header>
  );
};
