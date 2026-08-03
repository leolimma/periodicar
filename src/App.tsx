import React, { useState } from 'react';
import { ChemicalElement } from './types';
import { Header } from './components/Header';
import { PeriodicTable } from './components/PeriodicTable';
import { ElementDetailModal } from './components/ElementDetailModal';
import { ARScanner } from './components/ARScanner';
import { QRGalleryModal } from './components/QRGalleryModal';
import { AIChemistModal } from './components/AIChemistModal';
import { Sparkles, Camera, QrCode, Bot, Atom, Layers, Youtube, ShieldCheck } from 'lucide-react';

export default function App() {
  const [selectedElement, setSelectedElement] = useState<ChemicalElement | null>(null);
  const [showARScanner, setShowARScanner] = useState<boolean>(false);
  const [arTargetElement, setArTargetElement] = useState<ChemicalElement | undefined>(undefined);
  const [showQRGallery, setShowQRGallery] = useState<boolean>(false);
  const [showAIChemist, setShowAIChemist] = useState<boolean>(false);

  const handleOpenARWithElement = (element: ChemicalElement) => {
    setSelectedElement(null);
    setArTargetElement(element);
    setShowARScanner(true);
  };

  const handleOpenARCamera = () => {
    setArTargetElement(undefined);
    setShowARScanner(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-indigo-50/50 to-sky-50 text-slate-900 font-sans selection:bg-indigo-600 selection:text-white flex flex-col justify-between">
      {/* Navigation Header */}
      <Header
        onOpenAR={handleOpenARCamera}
        onOpenQRGallery={() => setShowQRGallery(true)}
        onOpenAIChemist={() => setShowAIChemist(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 py-6 flex flex-col items-center gap-6">
        {/* Intro Hero Banner - Bright Light styling */}
        <section className="w-full bg-white border border-slate-200/80 p-5 sm:p-6 rounded-2xl shadow-xl shadow-indigo-100/50 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-indigo-100 text-indigo-700 border border-indigo-200 text-xs font-mono font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-indigo-600 animate-pulse" /> Plataforma Química Interativa RA 3D
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight font-sans">
              Visualização de Elementos em Realidade Aumentada
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
              Selecione um elemento para inspecionar a <strong>massa atômica</strong>, <strong>densidade</strong>, <strong>pontos de fusão/ebulição</strong>, assistir ao <strong>vídeo do YouTube</strong> dedicado ou escanear o <strong>QR Code</strong> para projetar o modelo 3D em tempo real.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 z-10 w-full md:w-auto justify-start md:justify-end">
            <button
              onClick={handleOpenARCamera}
              className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-mono font-bold text-xs rounded-xl shadow-lg shadow-indigo-500/25 flex items-center gap-2 transition-all hover:scale-105"
            >
              <Camera className="w-4 h-4" /> Acessar Câmera RA
            </button>

            <button
              onClick={() => setShowQRGallery(true)}
              className="px-4 py-2.5 bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300 font-mono font-bold text-xs rounded-xl shadow-md flex items-center gap-2 transition-all hover:scale-105"
            >
              <QrCode className="w-4 h-4 text-amber-600" /> Cartas QR Codes
            </button>
          </div>

          {/* Background Ambient Glow */}
          <div className="absolute -right-16 -top-16 w-64 h-64 bg-indigo-200/40 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -left-16 -bottom-16 w-64 h-64 bg-cyan-200/40 rounded-full blur-3xl pointer-events-none" />
        </section>

        {/* The Interactive Periodic Table */}
        <section className="w-full flex flex-col items-center gap-2.5">
          <div className="w-full flex items-center justify-between px-1">
            <h3 className="text-xs font-bold text-slate-700 uppercase tracking-widest flex items-center gap-2 font-mono">
              <Atom className="w-4 h-4 text-indigo-600" /> Tabela Periódica dos Elementos
            </h3>
            <span className="text-xs text-slate-500 font-mono font-semibold">118 Elementos Químicos</span>
          </div>

          <PeriodicTable onSelectElement={elem => setSelectedElement(elem)} />
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full bg-white border-t border-slate-200 py-5 px-4 mt-8 text-center text-xs text-slate-600 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 font-sans">
          <p className="flex items-center gap-1.5 font-mono text-xs text-slate-700 font-semibold">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            ELEMENTAL<span className="text-indigo-600">PRO</span> • Plataforma Química 3D & RA
          </p>

          <div className="flex items-center gap-4 text-slate-600 font-mono text-[11px]">
            <button onClick={() => setShowQRGallery(true)} className="hover:text-indigo-600 transition-colors">
              Galeria de QR Codes
            </button>
            <span>•</span>
            <button onClick={handleOpenARCamera} className="hover:text-indigo-600 transition-colors">
              Câmera RA 3D
            </button>
            <span>•</span>
            <button onClick={() => setShowAIChemist(true)} className="hover:text-indigo-600 transition-colors">
              Professor Quântico
            </button>
          </div>
        </div>
      </footer>

      {/* Modals & Overlays */}
      {selectedElement && (
        <ElementDetailModal
          element={selectedElement}
          onClose={() => setSelectedElement(null)}
          onOpenARWithElement={handleOpenARWithElement}
        />
      )}

      {showARScanner && (
        <ARScanner
          onClose={() => {
            setShowARScanner(false);
            setArTargetElement(undefined);
          }}
          initialElement={arTargetElement}
        />
      )}

      {showQRGallery && (
        <QRGalleryModal
          onClose={() => setShowQRGallery(false)}
          onOpenARWithElement={handleOpenARWithElement}
        />
      )}

      {showAIChemist && <AIChemistModal onClose={() => setShowAIChemist(false)} />}
    </div>
  );
}
