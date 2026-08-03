import React, { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { getFullElementList, CATEGORY_DETAILS } from '../data/elements';
import { ChemicalElement, ElementCategory } from '../types';
import { X, Printer, Search, QrCode, Filter, Sparkles, Camera } from 'lucide-react';

interface QRGalleryModalProps {
  onClose: () => void;
  onOpenARWithElement: (element: ChemicalElement) => void;
}

export const QRGalleryModal: React.FC<QRGalleryModalProps> = ({ onClose, onOpenARWithElement }) => {
  const allElements = getFullElementList();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filteredElements = allElements.filter(elem => {
    const matchesSearch =
      elem.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      elem.symbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
      elem.number.toString().includes(searchTerm);

    const matchesCategory = selectedCategory === 'all' || elem.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-md flex flex-col items-center justify-between p-4 md:p-6 overflow-hidden">
      {/* Header Bar */}
      <div className="w-full max-w-6xl bg-white border border-slate-200 p-4 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-amber-100 text-amber-700 border border-amber-300">
            <QrCode className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
              Galeria de QR Codes Imprimíveis para Realidade Aumentada (RA)
            </h2>
            <p className="text-xs text-slate-600 font-medium">Imprima ou escaneie as cartas dos elementos para projetar os personagens 3D em RA</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handlePrint}
            className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white text-xs font-mono font-bold rounded-xl flex items-center gap-2 shadow-md transition-all"
          >
            <Printer className="w-4 h-4" /> Imprimir Cartas
          </button>

          <button
            onClick={onClose}
            className="p-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl border border-slate-300"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Filter and Search Toolbar */}
      <div className="w-full max-w-6xl my-3 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Buscar por nome, símbolo ou número..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full bg-white border border-slate-300 text-xs text-slate-900 pl-9 pr-3 py-2 rounded-xl focus:outline-none focus:border-amber-500 font-mono"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-1">
          <Filter className="w-3.5 h-3.5 text-slate-500 shrink-0" />
          <select
            value={selectedCategory}
            onChange={e => setSelectedCategory(e.target.value)}
            className="bg-white border border-slate-300 text-xs text-slate-800 py-2 px-3 rounded-xl focus:outline-none focus:border-amber-500 font-mono font-semibold"
          >
            <option value="all">Todas as Categorias</option>
            {Object.entries(CATEGORY_DETAILS).map(([key, cat]) => (
              <option key={key} value={key}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* QR Code Cards Grid (Printable Area) */}
      <div className="w-full max-w-6xl flex-1 overflow-y-auto pr-2 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 print:grid-cols-3 print:bg-white print:p-0">
        {filteredElements.map(elem => {
          const catInfo = CATEGORY_DETAILS[elem.category];
          return (
            <div
              key={elem.number}
              className="bg-white border-2 border-slate-200 rounded-2xl p-4 flex flex-col items-center justify-between gap-3 hover:border-indigo-500 transition-all shadow-md group relative print:bg-white print:border-slate-300 print:text-black"
            >
              {/* Top Banner */}
              <div className="w-full flex items-center justify-between border-b border-slate-200 pb-2 print:border-slate-300">
                <span className="text-xs font-mono font-bold text-slate-500 print:text-slate-700">
                  #{elem.number}
                </span>
                <span
                  className="px-2 py-0.5 rounded-full text-[10px] font-mono font-extrabold tracking-wider uppercase"
                  style={{
                    backgroundColor: `${catInfo.color}20`,
                    color: catInfo.color
                  }}
                >
                  {catInfo.name}
                </span>
              </div>

              {/* QR Code Graphic */}
              <div className="bg-slate-50 p-3 rounded-2xl shadow-inner border border-slate-200 group-hover:scale-105 transition-transform">
                <QRCodeSVG value={`ELEMENT:${elem.number}`} size={120} level="M" />
              </div>

              {/* Element Name & Symbol */}
              <div className="text-center">
                <h3 className="text-lg font-black text-slate-900 font-mono print:text-black">
                  {elem.symbol} - {elem.name}
                </h3>
                <p className="text-[11px] text-slate-600 font-mono print:text-slate-600">
                  Massa: {elem.atomicMass} u
                </p>
              </div>

              {/* Action Button: Launch AR directly */}
              <button
                onClick={() => onOpenARWithElement(elem)}
                className="w-full py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 rounded-xl text-xs font-mono font-bold flex items-center justify-center gap-1.5 transition-all print:hidden"
              >
                <Camera className="w-3.5 h-3.5" /> Ver Personagem 3D (RA)
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
