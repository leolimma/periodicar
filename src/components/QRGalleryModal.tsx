import React, { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { getFullElementList, CATEGORY_DETAILS } from '../data/elements';
import { ChemicalElement } from '../types';
import { getElementQRUrl } from '../utils/elementQR';
import { X, Printer, Search, QrCode, Filter, Youtube } from 'lucide-react';

interface QRGalleryModalProps {
  onClose: () => void;
  onSelectElement: (element: ChemicalElement) => void;
}

export const QRGalleryModal: React.FC<QRGalleryModalProps> = ({ onClose, onSelectElement }) => {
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
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-md flex flex-col items-center justify-between p-2 sm:p-4 md:p-6 overflow-hidden">
      {/* Header Bar */}
      <div className="w-full max-w-6xl bg-white border border-slate-200 p-3 sm:p-4 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-3 shadow-xl">
        <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-start">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-amber-100 text-amber-700 border border-amber-300 shrink-0">
              <QrCode className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div>
              <h2 className="text-sm sm:text-lg font-black text-slate-900 leading-snug">
                Cartas QR Codes Imprimíveis
              </h2>
              <p className="text-[11px] text-slate-600 font-medium hidden sm:block">
                Imprima ou escaneie as cartas para abrir diretamente a página e o vídeo de cada elemento
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl border border-slate-300 md:hidden shrink-0 active:scale-95"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto justify-end">
          <button
            onClick={handlePrint}
            className="flex-1 md:flex-none px-3.5 py-2 bg-amber-500 hover:bg-amber-600 text-white text-xs font-mono font-bold rounded-xl flex items-center justify-center gap-1.5 shadow-md transition-all active:scale-95"
          >
            <Printer className="w-4 h-4" /> Imprimir Cartas
          </button>

          <button
            onClick={onClose}
            className="p-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl border border-slate-300 hidden md:block shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Filter and Search Toolbar */}
      <div className="w-full max-w-6xl my-2.5 flex flex-col sm:flex-row items-center justify-between gap-2">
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
            className="bg-white border border-slate-300 text-xs text-slate-800 py-2 px-3 rounded-xl focus:outline-none focus:border-amber-500 font-mono font-semibold w-full sm:w-auto"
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
      <div className="w-full max-w-6xl flex-1 overflow-y-auto pr-1 grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 print:grid-cols-3 print:bg-white print:p-0 pb-16 sm:pb-0">
        {filteredElements.map(elem => {
          const catInfo = CATEGORY_DETAILS[elem.category];
          return (
            <div
              key={elem.number}
              className="bg-white border-2 border-slate-200 rounded-2xl p-3 flex flex-col items-center justify-between gap-2.5 hover:border-indigo-500 transition-all shadow-sm group relative print:bg-white print:border-slate-300 print:text-black"
            >
              {/* Top Banner */}
              <div className="w-full flex items-center justify-between border-b border-slate-200 pb-1.5 print:border-slate-300">
                <span className="text-[11px] font-mono font-bold text-slate-500 print:text-slate-700">
                  #{elem.number}
                </span>
                <span
                  className="px-1.5 py-0.5 rounded text-[8px] sm:text-[10px] font-mono font-extrabold tracking-wider uppercase truncate max-w-[100px]"
                  style={{
                    backgroundColor: `${catInfo.color}20`,
                    color: catInfo.color
                  }}
                >
                  {catInfo.name}
                </span>
              </div>

              {/* QR Code Graphic */}
              <div className="bg-slate-50 p-2 sm:p-3 rounded-xl shadow-inner border border-slate-200 group-hover:scale-105 transition-transform">
                <QRCodeSVG value={getElementQRUrl(elem.number)} size={110} level="M" />
              </div>

              {/* Element Name & Symbol */}
              <div className="text-center">
                <h3 className="text-sm sm:text-base font-black text-slate-900 font-mono print:text-black">
                  {elem.symbol} - {elem.name}
                </h3>
                <p className="text-[10px] text-slate-500 font-mono print:text-slate-600">
                  Massa: {elem.atomicMass} u
                </p>
              </div>

              {/* Action Button: Open Element Video Page */}
              <button
                onClick={() => onSelectElement(elem)}
                className="w-full py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 rounded-xl text-[11px] font-mono font-bold flex items-center justify-center gap-1 transition-all print:hidden active:scale-95"
              >
                <Youtube className="w-3.5 h-3.5 text-red-600" /> Abrir Página & Vídeo
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
