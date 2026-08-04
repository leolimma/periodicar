import React, { useState } from 'react';
import { ChemicalElement, ElementCategory, ElementPhase } from '../types';
import { getFullElementList, CATEGORY_DETAILS } from '../data/elements';
import { Search, RefreshCw, LayoutGrid, ListFilter, Layers, MoveHorizontal, ChevronRight, Sparkles } from 'lucide-react';

interface PeriodicTableProps {
  onSelectElement: (element: ChemicalElement) => void;
}

export const PeriodicTable: React.FC<PeriodicTableProps> = ({ onSelectElement }) => {
  const allElements = getFullElementList();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ElementCategory | 'all'>('all');
  const [selectedPhase, setSelectedPhase] = useState<ElementPhase | 'all'>('all');
  const [hoveredElement, setHoveredElement] = useState<ChemicalElement | null>(null);

  // Mobile View Mode: 'classic' (18-col scrollable grid), 'cards' (touch-friendly grid), 'families' (grouped category cards)
  const [viewMode, setViewMode] = useState<'classic' | 'cards' | 'families'>('classic');

  // Filter elements logic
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

  const filteredElements = allElements.filter(isHighlighted);

  // Helper to place elements in 18-column grid
  const getGridPositionStyle = (elem: ChemicalElement) => {
    if (elem.number >= 57 && elem.number <= 71) {
      const col = elem.number - 57 + 3;
      return { gridRow: 9, gridColumn: col };
    }
    if (elem.number >= 89 && elem.number <= 103) {
      const col = elem.number - 89 + 3;
      return { gridRow: 10, gridColumn: col };
    }
    return { gridRow: elem.period, gridColumn: elem.group };
  };

  const mainGridElements = allElements.filter(
    e => !(e.number >= 57 && e.number <= 71) && !(e.number >= 89 && e.number <= 103)
  );

  const lanthanides = allElements.filter(e => e.number >= 57 && e.number <= 71);
  const actinides = allElements.filter(e => e.number >= 89 && e.number <= 103);

  // Group elements by category for 'families' view
  const categoryGroups = Object.entries(CATEGORY_DETAILS).map(([catKey, catDetail]) => {
    const elems = allElements.filter(e => e.category === catKey && isHighlighted(e));
    return {
      key: catKey as ElementCategory,
      detail: catDetail,
      elements: elems
    };
  }).filter(group => group.elements.length > 0);

  return (
    <div className="w-full flex flex-col items-center gap-4">
      {/* View Switcher Bar for Mobile & Desktop */}
      <div className="w-full max-w-7xl bg-white border border-slate-200 p-2.5 rounded-2xl shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3">
        {/* Mobile Mode Switcher Tabs */}
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200 w-full sm:w-auto justify-between sm:justify-start">
          <button
            onClick={() => setViewMode('classic')}
            className={`flex-1 sm:flex-none px-3 py-1.5 rounded-lg text-xs font-mono font-bold flex items-center justify-center gap-1.5 transition-all ${
              viewMode === 'classic'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" /> Tabela 18C
          </button>

          <button
            onClick={() => setViewMode('cards')}
            className={`flex-1 sm:flex-none px-3 py-1.5 rounded-lg text-xs font-mono font-bold flex items-center justify-center gap-1.5 transition-all ${
              viewMode === 'cards'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <ListFilter className="w-3.5 h-3.5" /> Cards
          </button>

          <button
            onClick={() => setViewMode('families')}
            className={`flex-1 sm:flex-none px-3 py-1.5 rounded-lg text-xs font-mono font-bold flex items-center justify-center gap-1.5 transition-all ${
              viewMode === 'families'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Layers className="w-3.5 h-3.5" /> Por Famílias
          </button>
        </div>

        {/* Quick Search */}
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Buscar elemento (ex: Fe, Ouro, 26)..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full bg-slate-50 border border-slate-300 text-xs text-slate-900 placeholder:text-slate-400 pl-10 pr-4 py-2 rounded-xl focus:outline-none focus:border-indigo-600 focus:bg-white transition-all font-mono"
          />
        </div>
      </div>

      {/* Phase Filters & Reset */}
      <div className="w-full max-w-7xl flex flex-wrap items-center justify-between gap-2 px-1">
        <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-slate-200 text-xs overflow-x-auto w-full sm:w-auto">
          <span className="text-[10px] text-slate-400 font-mono font-bold uppercase px-2 shrink-0">Estado:</span>
          {(['all', 'solido', 'liquido', 'gas', 'sintetico'] as const).map(phase => (
            <button
              key={phase}
              onClick={() => setSelectedPhase(phase)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold capitalize transition-all shrink-0 ${
                selectedPhase === phase
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {phase === 'all' ? 'Todos' : phase}
            </button>
          ))}
        </div>

        {(searchTerm || selectedCategory !== 'all' || selectedPhase !== 'all') && (
          <button
            onClick={() => {
              setSearchTerm('');
              setSelectedCategory('all');
              setSelectedPhase('all');
            }}
            className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-mono font-semibold border border-slate-300 flex items-center gap-1.5 shrink-0"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Limpar Filtros
          </button>
        )}
      </div>

      {/* Category Pills Wrap (no horizontal scroll) */}
      <div className="w-full max-w-7xl flex flex-wrap items-center justify-start gap-1.5 sm:gap-2">
        <button
          onClick={() => setSelectedCategory('all')}
          className={`px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-xl text-[10px] sm:text-[11px] font-mono font-bold uppercase transition-all border ${
            selectedCategory === 'all'
              ? 'bg-indigo-600 text-white border-indigo-500 shadow-md'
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
              className={`px-2 py-1 sm:px-2.5 sm:py-1.5 rounded-xl text-[10px] font-mono font-bold uppercase transition-all border flex items-center gap-1 sm:gap-1.5 shadow-sm ${
                isSelected
                  ? 'scale-105 shadow-md ring-2 ring-indigo-500 font-black'
                  : 'hover:scale-105'
              }`}
              style={{
                backgroundColor: isSelected ? cat.color : `${cat.color}15`,
                color: isSelected ? '#ffffff' : cat.color,
                borderColor: cat.color
              }}
            >
              <span
                className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full shrink-0"
                style={{ backgroundColor: isSelected ? '#ffffff' : cat.color }}
              />
              {cat.name}
            </button>
          );
        })}
      </div>

      {/* VIEW MODE 1: CLASSIC 18-COLUMN SCROLLABLE GRID */}
      {viewMode === 'classic' && (
        <div className="w-full max-w-7xl flex flex-col items-center gap-2">
          {/* Scroll instruction indicator for mobile */}
          <div className="w-full flex items-center justify-between px-3 py-1.5 bg-indigo-50 border border-indigo-100 rounded-xl text-indigo-800 text-[11px] font-mono font-medium md:hidden">
            <span className="flex items-center gap-1.5 font-bold">
              <MoveHorizontal className="w-4 h-4 text-indigo-600 animate-pulse" /> Deslize na tabela para ver os 118 elementos
            </span>
            <span className="text-[10px] bg-indigo-200/80 px-1.5 py-0.5 rounded font-bold">18 C</span>
          </div>

          <div className="w-full overflow-x-auto p-3 sm:p-4 bg-white border border-slate-200 rounded-2xl shadow-xl">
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
                      backgroundColor: highlighted ? `${catInfo.color}20` : '#f1f5f9',
                      borderColor: highlighted ? catInfo.color : '#cbd5e1'
                    }}
                    className={`p-1 rounded-xl aspect-square flex flex-col items-center justify-between border-2 transition-all duration-200 group relative ${
                      highlighted
                        ? 'hover:scale-125 hover:z-50 hover:bg-white hover:border-slate-900 hover:shadow-2xl hover:ring-2 hover:ring-indigo-500 active:scale-95'
                        : 'opacity-25 grayscale cursor-not-allowed'
                    }`}
                  >
                    <div className="w-full flex justify-between items-center px-0.5">
                      <span className="text-[9px] font-mono font-bold text-slate-700 group-hover:text-slate-900">
                        {elem.number}
                      </span>
                      <span className="text-[7px] font-mono text-slate-500 uppercase font-semibold">{elem.phase[0]}</span>
                    </div>

                    <span
                      className="text-sm sm:text-base font-black font-mono tracking-tight group-hover:scale-110 transition-transform"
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

              {/* Lanthanide / Actinide Placeholder Tiles */}
              <div
                style={{ gridRow: 6, gridColumn: 3 }}
                className="p-1 rounded-xl aspect-square border-2 border-pink-400 bg-pink-100 flex flex-col items-center justify-center text-center"
              >
                <span className="text-[9px] font-mono font-extrabold text-pink-800">57-71</span>
                <span className="text-[7px] font-mono font-extrabold text-pink-700 uppercase">La-Lu</span>
              </div>

              <div
                style={{ gridRow: 7, gridColumn: 3 }}
                className="p-1 rounded-xl aspect-square border-2 border-rose-400 bg-rose-100 flex flex-col items-center justify-center text-center"
              >
                <span className="text-[9px] font-mono font-extrabold text-rose-800">89-103</span>
                <span className="text-[7px] font-mono font-extrabold text-rose-700 uppercase">Ac-Lr</span>
              </div>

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
                      backgroundColor: highlighted ? `${catInfo.color}20` : '#f1f5f9',
                      borderColor: highlighted ? catInfo.color : '#cbd5e1'
                    }}
                    className={`p-1 rounded-xl aspect-square flex flex-col items-center justify-between border-2 transition-all duration-200 group relative ${
                      highlighted
                        ? 'hover:scale-125 hover:z-50 hover:bg-white hover:border-slate-900 hover:shadow-2xl hover:ring-2 hover:ring-indigo-500 active:scale-95'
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
                      backgroundColor: highlighted ? `${catInfo.color}20` : '#f1f5f9',
                      borderColor: highlighted ? catInfo.color : '#cbd5e1'
                    }}
                    className={`p-1 rounded-xl aspect-square flex flex-col items-center justify-between border-2 transition-all duration-200 group relative ${
                      highlighted
                        ? 'hover:scale-125 hover:z-50 hover:bg-white hover:border-slate-900 hover:shadow-2xl hover:ring-2 hover:ring-indigo-500 active:scale-95'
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
        </div>
      )}

      {/* VIEW MODE 2: MOBILE COMPACT TOUCH CARDS */}
      {viewMode === 'cards' && (
        <div className="w-full max-w-7xl">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5">
            {filteredElements.map(elem => {
              const catInfo = CATEGORY_DETAILS[elem.category];
              return (
                <button
                  key={elem.number}
                  onClick={() => onSelectElement(elem)}
                  className="bg-white border-2 border-slate-200 hover:border-slate-800 p-3 rounded-2xl shadow-sm hover:shadow-lg flex items-center gap-3 text-left transition-all active:scale-95 group relative overflow-hidden"
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center font-black text-lg text-white font-mono shadow-md shrink-0 border-2 border-white"
                    style={{ backgroundColor: catInfo.color }}
                  >
                    {elem.symbol}
                  </div>

                  <div className="overflow-hidden flex-1">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-mono font-bold text-slate-400">#{elem.number}</span>
                      <span
                        className="text-[8px] font-mono font-extrabold uppercase px-1 rounded truncate max-w-[80px]"
                        style={{ color: catInfo.color, backgroundColor: `${catInfo.color}15` }}
                      >
                        {catInfo.name}
                      </span>
                    </div>
                    <h4 className="text-xs font-black text-slate-900 font-sans truncate">{elem.name}</h4>
                    <p className="text-[10px] text-slate-500 font-mono">{elem.atomicMass} u</p>
                  </div>

                  <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-slate-700 shrink-0" />
                </button>
              );
            })}
          </div>

          {filteredElements.length === 0 && (
            <div className="w-full p-8 text-center bg-white border border-slate-200 rounded-2xl text-slate-500 font-mono text-xs">
              Nenhum elemento encontrado para os filtros selecionados.
            </div>
          )}
        </div>
      )}

      {/* VIEW MODE 3: GROUPED BY CHEMICAL FAMILIES */}
      {viewMode === 'families' && (
        <div className="w-full max-w-7xl space-y-4">
          {categoryGroups.map(group => (
            <div key={group.key} className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm space-y-3">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <div className="flex items-center gap-2">
                  <span className="w-3.5 h-3.5 rounded-full" style={{ backgroundColor: group.detail.color }} />
                  <h3 className="text-sm font-black text-slate-900 font-sans uppercase tracking-tight">
                    {group.detail.name}
                  </h3>
                  <span className="text-xs font-mono font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                    {group.elements.length}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2">
                {group.elements.map(elem => (
                  <button
                    key={elem.number}
                    onClick={() => onSelectElement(elem)}
                    className="p-2.5 rounded-xl border border-slate-200 hover:border-slate-800 bg-slate-50/50 hover:bg-white flex items-center gap-2.5 transition-all text-left active:scale-95"
                  >
                    <div
                      className="w-9 h-9 rounded-lg flex items-center justify-center font-mono font-bold text-sm text-white shadow-sm shrink-0"
                      style={{ backgroundColor: group.detail.color }}
                    >
                      {elem.symbol}
                    </div>
                    <div className="overflow-hidden">
                      <span className="text-[9px] font-mono text-slate-400 font-bold block">#{elem.number}</span>
                      <span className="text-xs font-bold text-slate-900 font-sans truncate block">{elem.name}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Hover Preview Card for Desktop */}
      {hoveredElement && (
        <div className="hidden md:flex fixed bottom-6 right-6 z-40 bg-white border-2 border-indigo-500 p-4 rounded-2xl shadow-2xl items-center gap-4 animate-scale-up text-slate-900">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center font-black text-xl text-white font-mono shadow-md border-2 border-white"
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
