import React, { useState, useEffect } from 'react';
import { Maximize2, X, Download, Image as ImageIcon } from 'lucide-react';

export interface ShowcaseFigure {
  src: string;
  title: string;
  caption: string;
  badge?: string;
  darkBg?: boolean;
}

interface FigureShowcaseProps {
  title: string;
  subtitle?: string;
  figures: ShowcaseFigure[];
  columns?: 2 | 3;
}

export const FigureShowcase: React.FC<FigureShowcaseProps> = ({
  title,
  subtitle,
  figures,
  columns = 2,
}) => {
  const [activeFigure, setActiveFigure] = useState<ShowcaseFigure | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveFigure(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  if (!figures.length) return null;

  return (
    <div className="gold-card p-6 space-y-5">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-amber-500/20 pb-3.5">
        <div>
          <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
            <ImageIcon className="text-amber-400" size={18} />
            <span>{title}</span>
          </h3>
          {subtitle && <p className="text-xs text-zinc-400 mt-0.5">{subtitle}</p>}
        </div>
        <span className="text-[11px] font-mono px-2.5 py-1 rounded-lg gold-pill shrink-0">
          {figures.length} Publication Figures · Click to Zoom
        </span>
      </div>

      <div
        className={`grid grid-cols-1 ${
          columns === 3 ? 'md:grid-cols-2 lg:grid-cols-3' : 'md:grid-cols-2'
        } gap-5`}
      >
        {figures.map((fig) => (
          <div
            key={fig.src}
            onClick={() => setActiveFigure(fig)}
            className="group cursor-pointer rounded-xl border border-amber-500/20 hover:border-amber-400/60 bg-[#0a0a0d] overflow-hidden transition-all shadow-gold-sm hover:shadow-gold-md flex flex-col"
          >
            <div
              className={`relative p-3 flex items-center justify-center aspect-[16/10] overflow-hidden border-b border-amber-500/20 ${
                fig.darkBg ? 'bg-[#0b0b0e]' : 'bg-white/95'
              }`}
            >
              <img
                src={fig.src}
                alt={fig.title}
                className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-200"
                loading="lazy"
              />
              <div className="absolute top-2.5 right-2.5 p-1.5 rounded-lg bg-black/75 text-amber-300 border border-amber-500/40 opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 size={14} />
              </div>
              {fig.badge && (
                <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-black/85 text-amber-300 border border-amber-500/45 text-[10px] font-mono font-bold">
                  {fig.badge}
                </span>
              )}
            </div>
            <div className="p-4 space-y-1.5 flex-1">
              <h4 className="text-xs sm:text-sm font-bold text-zinc-100 group-hover:text-amber-300 transition-colors">
                {fig.title}
              </h4>
              <p className="text-xs text-zinc-400 leading-relaxed">{fig.caption}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activeFigure && (
        <div
          onClick={() => setActiveFigure(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/85 backdrop-blur-md animate-fade-in"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl rounded-2xl border border-amber-500/45 bg-[#0e0e11] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-amber-500/20 bg-[#141418]">
              <div>
                <h4 className="text-sm sm:text-base font-bold text-white">{activeFigure.title}</h4>
                <p className="text-xs text-zinc-400 mt-0.5">{activeFigure.caption}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={activeFigure.src}
                  download={activeFigure.src.split('/').pop()}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1c1c22] hover:bg-amber-500/15 text-amber-200 border border-amber-500/30 text-xs font-medium transition-colors"
                >
                  <Download size={13} className="text-amber-400" />
                  <span>Download</span>
                </a>
                <button
                  onClick={() => setActiveFigure(null)}
                  className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
                  title="Close (ESC)"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <div
              className={`p-4 sm:p-6 flex-1 overflow-auto flex items-center justify-center ${
                activeFigure.darkBg ? 'bg-[#0b0b0e]' : 'bg-white'
              }`}
            >
              <img
                src={activeFigure.src}
                alt={activeFigure.title}
                className="max-h-[72vh] w-auto object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
