import React, { useEffect, useState } from 'react';
import { ChemicalElement } from './types';
import { Header } from './components/Header';
import { PeriodicTable } from './components/PeriodicTable';
import { ElementDetailModal } from './components/ElementDetailModal';
import { ARScanner } from './components/ARScanner';
import { QRGalleryModal } from './components/QRGalleryModal';
import { AIChemistModal } from './components/AIChemistModal';
import { AboutModal } from './components/AboutModal';
import { MobileBottomNav } from './components/MobileBottomNav';
import { Atom, ShieldCheck } from 'lucide-react';

export default function App() {
  const [selectedElement, setSelectedElement] = useState<ChemicalElement | null>(null);
  const [showARScanner, setShowARScanner] = useState<boolean>(false);
  const [arTargetElement, setArTargetElement] = useState<ChemicalElement | undefined>(undefined);
  const [showQRGallery, setShowQRGallery] = useState<boolean>(false);
  const [showAIChemist, setShowAIChemist] = useState<boolean>(false);
  const [showAbout, setShowAbout] = useState<boolean>(false);

  // PWA install prompt state
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isInstalled, setIsInstalled] = useState<boolean>(false);

  useEffect(() => {
    if (window.matchMedia('(display-mode: standalone)').matches || (navigator as any).standalone) {
      setIsInstalled(true);
    }

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const handleInstallPWA = async () => {
    if (isInstalled) {
      alert('O aplicativo PWA já está instalado no seu dispositivo!');
      return;
    }
    if (!deferredPrompt) {
      alert(
        'Para instalar este App PWA no seu dispositivo:\n\n' +
        '• No Android/Chrome: toque nos 3 pontos superiores e escolha "Instalar aplicativo".\n' +
        '• No iOS/Safari: toque no botão Compartilhar e escolha "Adicionar à Tela de Início".'
      );
      return;
    }
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setIsInstalled(true);
    }
    setDeferredPrompt(null);
  };

  // Active bottom nav tab state for mobile
  const [activeNavTab, setActiveNavTab] = useState<'table' | 'ar' | 'qr' | 'ai'>('table');

  const handleOpenARWithElement = (element: ChemicalElement) => {
    setSelectedElement(null);
    setArTargetElement(element);
    setShowARScanner(true);
    setActiveNavTab('ar');
  };

  const handleOpenARCamera = () => {
    setArTargetElement(undefined);
    setShowARScanner(true);
    setActiveNavTab('ar');
  };

  const handleOpenQRGallery = () => {
    setShowQRGallery(true);
    setActiveNavTab('qr');
  };

  const handleOpenAIChemist = () => {
    setShowAIChemist(true);
    setActiveNavTab('ai');
  };

  const handleSelectNavTab = (tab: 'table' | 'ar' | 'qr' | 'ai') => {
    setActiveNavTab(tab);
    if (tab === 'table') {
      setShowARScanner(false);
      setShowQRGallery(false);
      setShowAIChemist(false);
    } else if (tab === 'ar') {
      setShowQRGallery(false);
      setShowAIChemist(false);
      handleOpenARCamera();
    } else if (tab === 'qr') {
      setShowARScanner(false);
      setShowAIChemist(false);
      handleOpenQRGallery();
    } else if (tab === 'ai') {
      setShowARScanner(false);
      setShowQRGallery(false);
      handleOpenAIChemist();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-indigo-50/40 to-sky-50 text-slate-900 font-sans selection:bg-indigo-600 selection:text-white flex flex-col justify-between pb-20 md:pb-0">
      {/* Navigation Header */}
      <Header
        onOpenAR={handleOpenARCamera}
        onOpenQRGallery={handleOpenQRGallery}
        onOpenAIChemist={handleOpenAIChemist}
      />

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-3 sm:px-4 py-4 sm:py-6 flex flex-col items-center gap-4 sm:gap-6">
        {/* The Interactive Periodic Table */}
        <section className="w-full flex flex-col items-center gap-2">
          <div className="w-full flex items-center justify-between px-1">
            <h3 className="text-xs font-bold text-slate-700 uppercase tracking-widest flex items-center gap-1.5 font-mono">
              <Atom className="w-4 h-4 text-indigo-600" /> Tabela Periódica dos Elementos
            </h3>
            <span className="text-[11px] text-slate-500 font-mono font-semibold">118 Elementos</span>
          </div>

          <PeriodicTable onSelectElement={elem => setSelectedElement(elem)} />
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full bg-white border-t border-slate-200 py-4 px-4 mt-6 text-center text-xs text-slate-600 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2.5 font-sans">
          <p className="flex items-center gap-1.5 font-mono text-xs text-slate-700 font-semibold">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            ELEMENTAL<span className="text-indigo-600">PRO</span> • PWA & Realidade Aumentada
          </p>

          <div className="flex items-center gap-3 text-slate-500 font-mono text-[11px]">
            <button onClick={handleOpenARCamera} className="hover:text-indigo-600 transition-colors">
              Câmera RA
            </button>
            <span>•</span>
            <button onClick={handleOpenAIChemist} className="hover:text-indigo-600 transition-colors">
              Professor IA
            </button>
            <span>•</span>
            <button
              onClick={() => setShowAbout(true)}
              className="text-slate-400 hover:text-slate-600 transition-colors text-[10px] underline decoration-slate-300 underline-offset-2"
              title="Informações sobre o aplicativo"
            >
              Sobre
            </button>
            <span>•</span>
            <button
              onClick={handleOpenQRGallery}
              className="text-slate-400 hover:text-slate-600 transition-colors text-[10px] underline decoration-slate-300 underline-offset-2"
              title="Acessar Galeria de Cartas QR Codes"
            >
              Cartas QR
            </button>
            <span>•</span>
            <button
              onClick={handleInstallPWA}
              className="text-slate-400 hover:text-slate-600 transition-colors text-[10px] underline decoration-slate-300 underline-offset-2"
              title="Instalar como aplicativo no dispositivo (PWA)"
            >
              {isInstalled ? 'App Instalado' : 'Instalar App PWA'}
            </button>
          </div>
        </div>
      </footer>

      {/* Mobile App Bottom Navigation Bar */}
      <MobileBottomNav
        activeTab={activeNavTab}
        onSelectTab={handleSelectNavTab}
      />

      {/* Modals & Overlays */}
      {showAbout && (
        <AboutModal onClose={() => setShowAbout(false)} />
      )}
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
            setActiveNavTab('table');
          }}
          initialElement={arTargetElement}
        />
      )}

      {showQRGallery && (
        <QRGalleryModal
          onClose={() => {
            setShowQRGallery(false);
            setActiveNavTab('table');
          }}
          onOpenARWithElement={handleOpenARWithElement}
        />
      )}

      {showAIChemist && (
        <AIChemistModal
          onClose={() => {
            setShowAIChemist(false);
            setActiveNavTab('table');
          }}
        />
      )}
    </div>
  );
}
