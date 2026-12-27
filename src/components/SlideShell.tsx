import React from 'react';
import { SlideMeta } from '../data/deckData';
import { useDeckEdition } from '../context/DeckEditionContext';
import { EDITION_META } from '../data/editionAdapter';

interface SlideShellProps {
  slide: SlideMeta;
  totalSlides: number;
  children: React.ReactNode;
  variant?: 'light' | 'cover';
}

export const SlideShell: React.FC<SlideShellProps> = ({
  slide,
  totalSlides,
  children,
  variant = 'light',
}) => {
  const { edition } = useDeckEdition();
  const watermark = EDITION_META[edition].footerWatermark;

  if (variant === 'cover') {
    return (
      <div className="relative w-full h-full bg-[#263175] text-white overflow-hidden flex flex-col justify-between select-none">
        {children}
      </div>
    );
  }

  return (
    <div className="relative w-full h-full bg-white text-[#22284E] overflow-hidden flex flex-col px-8 pt-5 pb-3.5">
      {/* Softened Digitwin Brand Top Hairline Gradient Ribbon */}
      <div className="absolute top-0 inset-x-0 h-[3px] bg-digitwin-gradient opacity-90" />

      {/* PPT Executive Header */}
      <header className="shrink-0 flex items-start justify-between gap-6 pb-2.5 border-b border-[#E2E8F6]">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 text-[11px] font-medium tracking-wider text-slate-500 mb-0.5">
            <span className="text-[#3559E0] font-bold">{slide.chapterLabel}</span>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <span className="text-slate-500">{slide.kicker}</span>
          </div>
          <h2 className="text-[20px] font-bold tracking-tight text-[#262E5C] leading-snug">
            {slide.title}
          </h2>
        </div>

        <div className="shrink-0 flex items-center gap-3.5 pl-4">
          <div className="flex items-center gap-1 text-xs font-mono-num pr-3.5 border-r border-[#E2E8F6]">
            <span className="text-[#3559E0] font-bold">
              {String(slide.displayNumber ?? slide.id).padStart(2, '0')}
            </span>
            <span className="text-slate-300">/</span>
            <span className="text-slate-400">{String(totalSlides).padStart(2, '0')}</span>
          </div>
          <img
            src="/assets/aistudio/__logo1_d5ea5564.png"
            alt="Digitwin 孪数科技"
            className="h-[40px] w-auto object-contain select-none"
          />
        </div>
      </header>

      {/* Main Content Stage (Strictly Non-Scrolling 16:9 PPT Canvas) */}
      <main className="flex-1 min-h-0 py-3 flex flex-col justify-between overflow-hidden">
        {children}
      </main>

      {/* Bottom Executive Takeaway & Sources */}
      <footer className="shrink-0 pt-1.5 border-t border-[#E2E8F6] flex flex-col gap-1">
        <div className="flex items-center justify-between gap-4 bg-[#F7F9FE] border border-[#E2E8F6] px-3.5 py-1.5 rounded">
          <p className="text-[11.5px] font-semibold text-[#262E5C] leading-snug truncate">
            <span className="text-[#E66F33] font-bold mr-1">核心结论：</span>
            {slide.takeaway}
          </p>
          <span className="shrink-0 text-[10px] font-semibold text-[#262E5C]/60 whitespace-nowrap">
            {watermark}
          </span>
        </div>
        <p className="text-[9.5px] text-slate-400 leading-tight truncate" title={slide.sources}>
          {slide.sources}
        </p>
      </footer>
    </div>
  );
};
