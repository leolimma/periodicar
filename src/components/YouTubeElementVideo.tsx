import React, { useState } from 'react';
import { ChemicalElement } from '../types';
import { Play, Youtube, ExternalLink, Search, Film } from 'lucide-react';

interface YouTubeElementVideoProps {
  element: ChemicalElement;
}

export const YouTubeElementVideo: React.FC<YouTubeElementVideoProps> = ({ element }) => {
  const [customSearch, setCustomSearch] = useState<string>(`Experimentos com ${element.name} química`);
  const [activeVideoId, setActiveVideoId] = useState<string>(element.youtubeVideoId || '6rdmpxaA_1A');

  // Popular curated YouTube channels for Periodic Videos
  const youtubeSearchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(
    `elemento químico ${element.name} ${element.symbol} experiência`
  )}`;

  return (
    <div className="flex flex-col gap-3 bg-white border border-slate-200 rounded-2xl p-4 shadow-lg text-slate-900">
      {/* Video Header Info */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-red-100 text-red-600 rounded-xl border border-red-200">
            <Youtube className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-xs font-mono font-bold text-slate-900 flex items-center gap-2 uppercase tracking-wide">
              Laboratório Multimídia • YouTube: <span className="text-red-600 font-mono font-black">{element.name} ({element.symbol})</span>
            </h3>
            <p className="text-[11px] text-slate-600 font-medium">Propriedades físicas, reações químicas e aplicações em vídeo</p>
          </div>
        </div>

        <a
          href={youtubeSearchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden sm:flex items-center gap-1.5 text-xs text-red-700 hover:text-red-800 font-mono font-bold bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-xl border border-red-200 transition-all"
        >
          <ExternalLink className="w-3.5 h-3.5" /> Abrir no YouTube
        </a>
      </div>

      {/* Embedded YouTube Player */}
      <div className="relative w-full aspect-video bg-black rounded-xl overflow-hidden border border-slate-300 shadow-xl">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${activeVideoId}?autoplay=0&rel=0&modestbranding=1`}
          title={`Vídeo sobre o elemento ${element.name}`}
          className="absolute inset-0 w-full h-full border-0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>

      {/* Video Description & Channel Suggestions */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs">
        <div className="flex items-center gap-2 text-slate-700">
          <Film className="w-4 h-4 text-indigo-600 shrink-0" />
          <span className="font-mono text-[11px] font-semibold">
            Vídeo educativo de química: <strong>{element.name}</strong>
          </span>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
          <a
            href={`https://www.youtube.com/results?search_query=${encodeURIComponent(`Periodic Videos ${element.symbol}`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-2.5 py-1 bg-white hover:bg-slate-100 text-slate-800 rounded-lg border border-slate-300 transition-all text-[11px] font-mono font-semibold flex items-center gap-1 shadow-sm"
          >
            <Search className="w-3 h-3 text-red-600" /> Periodic Videos
          </a>

          <a
            href={`https://www.youtube.com/results?search_query=${encodeURIComponent(`Química em Ação ${element.name}`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-2.5 py-1 bg-white hover:bg-slate-100 text-slate-800 rounded-lg border border-slate-300 transition-all text-[11px] font-mono font-semibold flex items-center gap-1 shadow-sm"
          >
            <Search className="w-3 h-3 text-amber-600" /> Experimentos PT-BR
          </a>
        </div>
      </div>
    </div>
  );
};
