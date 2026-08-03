import React, { useState } from 'react';
import { ChemicalElement } from '../types';
import { CATEGORY_DETAILS } from '../data/elements';
import { BohrAtom3D } from './BohrAtom3D';
import { YouTubeElementVideo } from './YouTubeElementVideo';
import { QRCodeSVG } from 'qrcode.react';
import { X, Youtube, Camera, Info, Sparkles, Layers, ShieldAlert, Atom, QrCode } from 'lucide-react';

interface ElementDetailModalProps {
  element: ChemicalElement;
  onClose: () => void;
  onOpenARWithElement: (element: ChemicalElement) => void;
}

export const ElementDetailModal: React.FC<ElementDetailModalProps> = ({
  element,
  onClose,
  onOpenARWithElement
}) => {
  const [activeTab, setActiveTab] = useState<'info' | 'video' | 'ar'>('info');

  const catInfo = CATEGORY_DETAILS[element.category];

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="w-full max-w-4xl bg-white border border-slate-200 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh] text-slate-900 animate-scale-up">
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-3">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center font-black text-2xl text-white font-mono shadow-md border-2 border-white"
              style={{ backgroundColor: catInfo.color }}
            >
              {element.symbol}
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold text-slate-500">#{element.number}</span>
                <span
                  className="px-2 py-0.5 rounded text-[10px] font-mono font-extrabold tracking-wider uppercase border"
                  style={{ color: catInfo.color, borderColor: catInfo.color, backgroundColor: `${catInfo.color}15` }}
                >
                  {catInfo.name}
                </span>
              </div>
              <h2 className="text-xl font-black text-slate-900 tracking-tight flex items-center gap-2 font-sans">
                {element.name} <span className="text-sm text-slate-500 font-serif italic">({element.latinName || element.symbol})</span>
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 transition-all border border-slate-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Tabs Navigation */}
        <div className="px-6 border-b border-slate-200 bg-slate-100 flex items-center gap-2 overflow-x-auto">
          <button
            onClick={() => setActiveTab('info')}
            className={`py-3 px-4 text-xs font-mono font-bold flex items-center gap-2 border-b-2 transition-all ${
              activeTab === 'info'
                ? 'border-indigo-600 text-indigo-600'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <Info className="w-4 h-4" /> Propriedades & Estrutura
          </button>

          <button
            onClick={() => setActiveTab('video')}
            className={`py-3 px-4 text-xs font-mono font-bold flex items-center gap-2 border-b-2 transition-all ${
              activeTab === 'video'
                ? 'border-red-600 text-red-600'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <Youtube className="w-4 h-4" /> Vídeo do YouTube
          </button>

          <button
            onClick={() => setActiveTab('ar')}
            className={`py-3 px-4 text-xs font-mono font-bold flex items-center gap-2 border-b-2 transition-all ${
              activeTab === 'ar'
                ? 'border-amber-600 text-amber-600'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <Camera className="w-4 h-4" /> Realidade Aumentada (RA) & QR
          </button>
        </div>

        {/* Modal Body Content */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6 bg-white">
          {/* TAB 1: General Properties & 3D Bohr Atom */}
          {activeTab === 'info' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Left Column: 3D Bohr Model */}
              <div className="flex flex-col gap-4">
                <BohrAtom3D element={element} />

                {/* Metrics Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs">
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <p className="text-slate-500 uppercase text-[10px] font-mono font-bold">Massa Atômica</p>
                    <p className="text-slate-900 font-bold font-mono">{element.atomicMass} u</p>
                  </div>

                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <p className="text-slate-500 uppercase text-[10px] font-mono font-bold">Densidade</p>
                    <p className="text-slate-900 font-bold font-mono">{element.density ? `${element.density} g/cm³` : 'N/A'}</p>
                  </div>

                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <p className="text-slate-500 uppercase text-[10px] font-mono font-bold">Ponto de Fusão</p>
                    <p className="text-slate-900 font-bold font-mono">{element.meltingPoint ? `${element.meltingPoint} °C` : 'N/A'}</p>
                  </div>

                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <p className="text-slate-500 uppercase text-[10px] font-mono font-bold">Estado Físico</p>
                    <p className="text-slate-900 font-bold capitalize font-mono">{element.phase}</p>
                  </div>

                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <p className="text-slate-500 uppercase text-[10px] font-mono font-bold">Período / Grupo</p>
                    <p className="text-slate-900 font-bold font-mono">P{element.period} / G{element.group || 'F'}</p>
                  </div>

                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <p className="text-slate-500 uppercase text-[10px] font-mono font-bold">Eletronegatividade</p>
                    <p className="text-slate-900 font-bold font-mono">{element.electronegativity ?? 'N/A'}</p>
                  </div>
                </div>
              </div>

              {/* Right Column: Descriptions, History & Applications */}
              <div className="space-y-4">
                {/* Summary */}
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
                  <h4 className="text-xs font-bold font-mono text-indigo-700 uppercase tracking-widest mb-1 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-indigo-600" /> Descrição Geral
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed font-sans">{element.summary}</p>
                </div>

                {/* Configuration */}
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
                  <h4 className="text-xs font-bold font-mono text-purple-700 uppercase tracking-widest mb-1 flex items-center gap-1.5">
                    <Atom className="w-3.5 h-3.5 text-purple-600" /> Configuração Eletrônica
                  </h4>
                  <p className="text-sm font-mono text-purple-900 font-bold mb-1">{element.electronConfiguration}</p>
                  <p className="text-[11px] text-slate-600 font-mono">
                    Camadas: <span className="font-mono font-bold text-indigo-700">{element.electronsPerShell.join(', ')}</span>
                  </p>
                </div>

                {/* Discovery */}
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
                  <h4 className="text-xs font-bold font-mono text-amber-700 uppercase tracking-widest mb-1 flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-amber-600" /> Descoberta
                  </h4>
                  <p className="text-xs text-slate-700">
                    Descoberto em <strong>{element.discoveryYear || 'Antiguidade'}</strong> por{' '}
                    <strong>{element.discoveredBy || 'Desconhecido'}</strong>.
                  </p>
                </div>

                {/* Applications */}
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
                  <h4 className="text-xs font-bold font-mono text-emerald-700 uppercase tracking-widest mb-2">Aplicações Práticas</h4>
                  <ul className="space-y-1">
                    {element.applications.map((app, idx) => (
                      <li key={idx} className="text-xs text-slate-700 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0" />
                        {app}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Safety Info */}
                {element.safetyInfo && (
                  <div className="bg-red-50 border border-red-200 p-3 rounded-xl flex items-center gap-2.5 text-xs text-red-800 font-mono">
                    <ShieldAlert className="w-4 h-4 text-red-600 shrink-0" />
                    <span>{element.safetyInfo}</span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 2: YouTube Video Player */}
          {activeTab === 'video' && <YouTubeElementVideo element={element} />}

          {/* TAB 3: AR & QR Code */}
          {activeTab === 'ar' && (
            <div className="flex flex-col items-center justify-center gap-6 py-4 text-center">
              <div className="bg-white p-5 rounded-3xl shadow-xl border-4 border-amber-400">
                <QRCodeSVG value={`ELEMENT:${element.number}`} size={200} level="M" />
              </div>

              <div className="max-w-md">
                <h3 className="text-base font-black text-slate-900 mb-1 flex items-center justify-center gap-2">
                  <QrCode className="w-5 h-5 text-amber-600" /> QR Code de RA: {element.name} ({element.symbol})
                </h3>
                <p className="text-xs text-slate-600 mb-4">
                  Aponte a Câmera de Realidade Aumentada (RA) do aplicativo para este código para ver o personagem 3D{' '}
                  <strong className="text-indigo-600">{element.characterName}</strong> ganhar vida!
                </p>

                <button
                  onClick={() => onOpenARWithElement(element)}
                  className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-mono font-bold text-xs rounded-2xl shadow-lg shadow-indigo-500/20 flex items-center justify-center gap-2 transition-all hover:scale-[1.02]"
                >
                  <Camera className="w-4 h-4" /> Iniciar Câmera de RA com este Elemento
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
