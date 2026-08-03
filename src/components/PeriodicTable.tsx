import React, { useState } from 'react';
import { ChemicalElement, ElementCategory, ElementPhase } from '../types';
import { getFullElementList, CATEGORY_DETAILS } from '../data/elements';
import { Search, Filter, Sparkles, Layers, Atom, RefreshCw } from 'lucide-react';

interface PeriodicTableProps {
  onSelectElement: (element: ChemicalElement) => void;
}

export const PeriodicTable: React.FC<PeriodicTableProps> = ({ onSelectElement }) => {
  const allElements = getFullElementList();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ElementCategory | 'all'>('all');
  const [selectedPhase, setSelectedPhase] = useState<ElementPhase | 'all'>('all');
  const [hoveredElement, setHoveredElement] = useState<ChemicalElement | null>(null);

  // Filter elements
  const isHighlighted = (elem: ChemicalElement) => {
    const matchesSearch =
      searchTerm === '' ||
      elem.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      elem.symbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
      elem.number.toString() === searchTerm.trim();

    const matchesCategory = selectedCategory === 'all' || elem.category === selectedCategory;
    const matchesPhase = selectedPhase === 'all' || elem.phase === selectedPhase;

    return matchesSearch && matchesCategory && matchesPhase;
  };

  // Helper to place elements in 18-column grid
  const getGridPositionStyle = (elem: ChemicalElement) => {
    if (elem.number >= 57 && elem.number <= 71) {
      // Lanthanides row
      const col = elem.number - 57 + 3;
      return { gridRow: 9, gridColumn: col };
    }
    if (elem.number >= 89 && elem.number <= 103) {
      // Actinides row
      const col = elem.number - 89 + 3;
      return { gridRow: 10, gridColumn: col };
    }

    return { gridRow: elem.period, gridColumn: elem.group };
  };

  // Main grid elements (1-56, 72-88, 104-118)
  const mainGridElements = allElements.filter(
    e => !(e.number >= 57 && e.number <= 71) && !(e.number >= 89 && e.number <= 103)
  );

  // Lanthanides & Actinides
  const lanthanides = allElements.filter(e => e.number >= 57 && e.number <= 71);
  const actinides = allElements.filter(e => e.number >= 89 && e.number <= 103);

  return (
    <div className="w-full flex flex-col items-center gap-5">
      {/* Controls Bar: Search, Category Filters, Phase Filters - Bright Light style */}
      <div className="w-full max-w-7xl bg-white border border-slate-200 p-4 rounded-2xl shadow-md flex flex-col lg:flex-row items-center justify-between gap-4">
        {/* Search Input */}
        <div className="relative w-full lg:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Buscar elemento (ex: Zinco, Zn, 30)..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full bg-slate-50 border border-slate-300 text-xs text-slate-900 placeholder:text-slate-400 pl-10 pr-4 py-2 rounded-xl focus:outline-none focus:border-indigo-600 focus:bg-white transition-all font-mono"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
          {/* Phase Filter */}
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs">
            <span className="text-[10px] text-slate-500 font-mono font-bold uppercase px-2">Estado:</span>
            {(['all', 'solido', 'liquido', 'gas', 'sintetico'] as const).map(phase => (
              <button
                key={phase}
                onClick={() => setSelectedPhase(phase)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold capitalize transition-all ${
                  selectedPhase === phase
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {phase === 'all' ? 'Todos' : phase}
              </button>
            ))}
          </div>

          {/* Reset Filters */}
          {(searchTerm || selectedCategory !== 'all' || selectedPhase !== 'all') && (
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('all');
                setSelectedPhase('all');
              }}
              className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-mono font-semibold border border-slate-300 flex items-center gap-1.5"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Limpar Filtros
            </button>
          )}
        </div>
      </div>

      {/* Category Legend Bar - Vivid Colorful Pills */}
      <div className="w-full max-w-7xl overflow-x-auto pb-1 flex items-center gap-2">
        <button
          onClick={() => setSelectedCategory('all')}
          className={`px-3 py-1.5 rounded-xl text-[11px] font-mono font-bold uppercase shrink-0 transition-all border ${
            selectedCategory === 'all'
              ? 'bg-indigo-600 text-white border-indigo-500 shadow-md shadow-indigo-500/20'
              : 'bg-white text-slate-700 border-slate-300 hover:border-slate-400'
          }`}
        >
          Todas Categorias
        </button>

        {Object.entries(CATEGORY_DETAILS).map(([key, cat]) => {
          const isSelected = selectedCategory === key;
          return (
            <button
              key={key}
              onClick={() => setSelectedCategory(key as ElementCategory)}
              className={`px-2.5 py-1.5 rounded-xl text-[10px] font-mono font-bold uppercase shrink-0 transition-all border flex items-center gap-1.5 shadow-sm ${
                isSelected
                  ? 'font-black scale-105 shadow-md ring-2 ring-indigo-500'
                  : 'hover:scale-105'
              }`}
              style={{
                backgroundColor: isSelected ? cat.color : `${cat.color}20`,
                color: isSelected ? '#ffffff' : cat.color,
                borderColor: cat.color
              }}
            >
              <span
                className="w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: isSelected ? '#ffffff' : cat.color }}
              />
              {cat.name}
            </button>
          );
        })}
      </div>

      {/* High Density Periodic Table Grid Container - Light & Vivid */}
      <div className="w-full max-w-7xl overflow-x-auto p-4 bg-white border border-slate-200 rounded-2xl shadow-xl">
        <div className="min-w-[960px] grid grid-cols-18 gap-1.5 relative">
          {/* Main Grid Elements */}
          {mainGridElements.map(elem => {
            const catInfo = CATEGORY_DETAILS[elem.category];
            const highlighted = isHighlighted(elem);

            return (
              <button
                key={elem.number}
                onClick={() => onSelectElement(elem)}
                onMouseEnter={() => setHoveredElement(elem)}
                onMouseLeave={() => setHoveredElement(null)}
                style={{
                  ...getGridPositionStyle(elem),
                  backgroundColor: highlighted ? `${catInfo.color}25` : '#f1f5f9',
                  borderColor: highlighted ? catInfo.color : '#cbd5e1'
                }}
                className={`p-1 rounded-lg aspect-square flex flex-col items-center justify-between border-2 transition-all duration-200 group relative ${
                  highlighted
                    ? 'hover:scale-125 hover:z-50 hover:bg-white hover:border-slate-900 hover:shadow-2xl hover:ring-2 hover:ring-indigo-500'
                    : 'opacity-25 grayscale cursor-not-allowed'
                }`}
              >
                {/* Atomic Number */}
                <div className="w-full flex justify-between items-center px-0.5">
                  <span className="text-[9px] font-mono font-bold text-slate-700 group-hover:text-slate-900">
                    {elem.number}
                  </span>
                  <span className="text-[7px] font-mono text-slate-500 uppercase font-semibold">{elem.phase[0]}</span>
                </div>

                {/* Symbol */}
                <span
                  className="text-sm sm:text-base font-black font-mono tracking-tight group-hover:scale-110 transition-transform"
                  style={{ color: catInfo.color }}
                >
                  {elem.symbol}
                </span>

                {/* Name */}
                <span className="text-[8px] font-sans font-bold text-slate-800 truncate w-full text-center px-0.5">
                  {elem.name}
                </span>
              </button>
            );
          })}

          {/* Lanthanide / Actinide Placeholder Tiles */}
          <div
            style={{ gridRow: 6, gridColumn: 3 }}
            className="p-1 rounded-lg aspect-square border-2 border-pink-400 bg-pink-100 flex flex-col items-center justify-center text-center"
          >
            <span className="text-[9px] font-mono font-extrabold text-pink-800">57-71</span>
            <span className="text-[7px] font-mono font-extrabold text-pink-700 uppercase">La-Lu</span>
          </div>

          <div
            style={{ gridRow: 7, gridColumn: 3 }}
            className="p-1 rounded-lg aspect-square border-2 border-rose-400 bg-rose-100 flex flex-col items-center justify-center text-center"
          >
            <span className="text-[9px] font-mono font-extrabold text-rose-800">89-103</span>
            <span className="text-[7px] font-mono font-extrabold text-rose-700 uppercase">Ac-Lr</span>
          </div>

          {/* Spacers for Row 8 (Separator) */}
          <div style={{ gridRow: 8, gridColumn: '1 / span 18' }} className="h-3" />

          {/* Lanthanides Row (57-71) */}
          {lanthanides.map(elem => {
            const catInfo = CATEGORY_DETAILS[elem.category];
            const highlighted = isHighlighted(elem);

            return (
              <button
                key={elem.number}
                onClick={() => onSelectElement(elem)}
                onMouseEnter={() => setHoveredElement(elem)}
                onMouseLeave={() => setHoveredElement(null)}
                style={{
                  ...getGridPositionStyle(elem),
                  backgroundColor: highlighted ? `${catInfo.color}25` : '#f1f5f9',
                  borderColor: highlighted ? catInfo.color : '#cbd5e1'
                }}
                className={`p-1 rounded-lg aspect-square flex flex-col items-center justify-between border-2 transition-all duration-200 group relative ${
                  highlighted
                    ? 'hover:scale-125 hover:z-50 hover:bg-white hover:border-slate-900 hover:shadow-2xl hover:ring-2 hover:ring-indigo-500'
                    : 'opacity-25 grayscale cursor-not-allowed'
                }`}
              >
                <div className="w-full flex justify-between items-center px-0.5">
                  <span className="text-[9px] font-mono font-bold text-slate-700 group-hover:text-slate-900">
                    {elem.number}
                  </span>
                </div>
                <span
                  className="text-sm font-black font-mono tracking-tight"
                  style={{ color: catInfo.color }}
                >
                  {elem.symbol}
                </span>
                <span className="text-[8px] font-sans font-bold text-slate-800 truncate w-full text-center px-0.5">
                  {elem.name}
                </span>
              </button>
            );
          })}

          {/* Actinides Row (89-103) */}
          {actinides.map(elem => {
            const catInfo = CATEGORY_DETAILS[elem.category];
            const highlighted = isHighlighted(elem);

            return (
              <button
                key={elem.number}
                onClick={() => onSelectElement(elem)}
                onMouseEnter={() => setHoveredElement(elem)}
                onMouseLeave={() => setHoveredElement(null)}
                style={{
                  ...getGridPositionStyle(elem),
                  backgroundColor: highlighted ? `${catInfo.color}25` : '#f1f5f9',
                  borderColor: highlighted ? catInfo.color : '#cbd5e1'
                }}
                className={`p-1 rounded-lg aspect-square flex flex-col items-center justify-between border-2 transition-all duration-200 group relative ${
                  highlighted
                    ? 'hover:scale-125 hover:z-50 hover:bg-white hover:border-slate-900 hover:shadow-2xl hover:ring-2 hover:ring-indigo-500'
                    : 'opacity-25 grayscale cursor-not-allowed'
                }`}
              >
                <div className="w-full flex justify-between items-center px-0.5">
                  <span className="text-[9px] font-mono font-bold text-slate-700 group-hover:text-slate-900">
                    {elem.number}
                  </span>
                </div>
                <span
                  className="text-sm font-black font-mono tracking-tight"
                  style={{ color: catInfo.color }}
                >
                  {elem.symbol}
                </span>
                <span className="text-[8px] font-sans font-bold text-slate-800 truncate w-full text-center px-0.5">
                  {elem.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Hover Preview Card at Bottom - Bright Light style */}
      {hoveredElement && (
        <div className="fixed bottom-6 right-6 z-40 bg-white border-2 border-indigo-500 p-4 rounded-2xl shadow-2xl flex items-center gap-4 animate-scale-up text-slate-900">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center font-black text-xl text-white font-mono shadow-md border-2 border-white/50"
            style={{ backgroundColor: CATEGORY_DETAILS[hoveredElement.category].color }}
          >
            {hoveredElement.symbol}
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-slate-500">#{hoveredElement.number}</span>
              <span
                className="text-[10px] font-mono font-extrabold uppercase px-1.5 py-0.5 rounded bg-slate-100"
                style={{ color: CATEGORY_DETAILS[hoveredElement.category].color }}
              >
                {CATEGORY_DETAILS[hoveredElement.category].name}
              </span>
            </div>
            <h4 className="text-sm font-black text-slate-900 font-sans">{hoveredElement.name}</h4>
            <p className="text-[11px] text-slate-600 font-mono">
              Massa: {hoveredElement.atomicMass} u | Estado: {hoveredElement.phase}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
