import React from 'react';
import { Atom, ScanLine, QrCode, Bot } from 'lucide-react';

interface MobileBottomNavProps {
  activeTab: 'table' | 'scanner' | 'qr' | 'ai';
  onSelectTab: (tab: 'table' | 'scanner' | 'qr' | 'ai') => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  activeTab,
  onSelectTab,
}) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-xl border-t border-slate-200/80 px-2 py-1.5 flex justify-around items-center shadow-[0_-4px_20px_rgba(0,0,0,0.08)] md:hidden select-none">
      {/* Tabela Tab */}
      <button
        onClick={() => onSelectTab('table')}
        className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-all ${
          activeTab === 'table'
            ? 'text-indigo-600 font-bold scale-105'
            : 'text-slate-600 hover:text-slate-900 font-medium'
        }`}
      >
        <div
          className={`p-1.5 rounded-xl transition-all ${
            activeTab === 'table' ? 'bg-indigo-100 text-indigo-600' : 'bg-transparent'
          }`}
        >
          <Atom className="w-5 h-5" />
        </div>
        <span className="text-[10px] font-mono mt-0.5">Tabela</span>
      </button>

      {/* Scanner QR Tab */}
      <button
        onClick={() => onSelectTab('scanner')}
        className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-all ${
          activeTab === 'scanner'
            ? 'text-indigo-600 font-bold scale-105'
            : 'text-slate-600 hover:text-slate-900 font-medium'
        }`}
      >
        <div
          className={`p-1.5 rounded-xl transition-all ${
            activeTab === 'scanner'
              ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/30'
              : 'bg-indigo-50 text-indigo-600'
          }`}
        >
          <ScanLine className="w-5 h-5" />
        </div>
        <span className="text-[10px] font-mono mt-0.5">Ler QR</span>
      </button>

      {/* Cartas QR Tab */}
      <button
        onClick={() => onSelectTab('qr')}
        className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-all ${
          activeTab === 'qr'
            ? 'text-amber-600 font-bold scale-105'
            : 'text-slate-600 hover:text-slate-900 font-medium'
        }`}
      >
        <div
          className={`p-1.5 rounded-xl transition-all ${
            activeTab === 'qr' ? 'bg-amber-100 text-amber-700' : 'bg-transparent'
          }`}
        >
          <QrCode className="w-5 h-5" />
        </div>
        <span className="text-[10px] font-mono mt-0.5">Cartas QR</span>
      </button>

      {/* Prof. IA Tab */}
      <button
        onClick={() => onSelectTab('ai')}
        className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-all ${
          activeTab === 'ai'
            ? 'text-cyan-600 font-bold scale-105'
            : 'text-slate-600 hover:text-slate-900 font-medium'
        }`}
      >
        <div
          className={`p-1.5 rounded-xl transition-all ${
            activeTab === 'ai' ? 'bg-cyan-100 text-cyan-700' : 'bg-transparent'
          }`}
        >
          <Bot className="w-5 h-5" />
        </div>
        <span className="text-[10px] font-mono mt-0.5">Prof. IA</span>
      </button>
    </nav>
  );
};
