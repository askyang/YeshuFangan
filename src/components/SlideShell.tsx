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
  const { edition, isUniversity, isChongqing, isXionganExec } = useDeckEdition();
  const watermark = EDITION_META[edition].footerWatermark;
  const pageNum = String(slide.displayNumber ?? slide.id).padStart(2, '0');
  const totalNum = String(totalSlides).padStart(2, '0');

  if (variant === 'cover') {
    return (
      <div
        data-edition={edition}
        className={`relative w-full h-full overflow-hidden flex flex-col justify-between select-none ${
          isUniversity
            ? 'bg-[#FAF8F2] text-[#1B254A]'
            : isChongqing
              ? 'bg-[#101526] text-white'
              : 'bg-[#141D40] text-white'
        }`}
      >
        {children}
      </div>
    );
  }

  /* Edition-calibrated interior canvas & structural chrome (zero AI-slop gradients) */
  const canvasClass = isUniversity
    ? 'bg-[#FCFBF7] text-[#1A2342]'
    : isChongqing
      ? 'bg-[#FCFCFD] text-[#161B2E]'
      : 'bg-white text-[#1B2446]';

  const headerBorderClass = isUniversity
    ? 'border-[#DFD9CD]'
    : isChongqing
      ? 'border-[#DCDFE6]'
      : 'border-[#D9E1EE]';

  return (
    <div
      data-edition={edition}
      className={`relative w-full h-full ${canvasClass} overflow-hidden flex flex-col px-8 ${
        isXionganExec ? 'pt-4 pb-3' : 'pt-5 pb-3.5'
      }`}
    >
      {/* Edition-Specific Top Structural Rule */}
      {isUniversity ? (
        <>
          <div className="absolute top-0 inset-x-0 h-[2.5px] bg-[#1B254A]" />
          <div className="absolute top-[4.5px] inset-x-0 h-px bg-[#CC5B24]/55" />
        </>
      ) : isChongqing ? (
        <>
          <div className="absolute top-0 inset-x-0 h-[3px] bg-[#161C33]" />
          <div className="absolute top-0 left-0 w-44 h-[3px] bg-[#E66F33]" />
        </>
      ) : (
        <>
          <div className="absolute top-0 inset-x-0 h-[3px] bg-[#2B50D8]" />
          <div className="absolute top-0 left-0 w-20 h-[3px] bg-[#E66F33]" />
        </>
      )}

      {/* PPT Executive Header */}
      <header
        className={`shrink-0 flex items-start justify-between gap-6 pb-2.5 border-b ${headerBorderClass}`}
      >
        <div className="min-w-0 flex-1">
          <div
            className={`flex items-center gap-2 font-medium tracking-wider mb-0.5 ${
              isXionganExec ? 'text-[12.5px]' : 'text-[11px]'
            }`}
          >
            {isChongqing && (
              <span className="inline-block w-1.5 h-1.5 bg-[#E66F33] shrink-0" aria-hidden="true" />
            )}
            <span
              className={`font-bold ${
                isUniversity
                  ? 'text-[#2547BD]'
                  : isChongqing
                    ? 'text-[#C8531A]'
                    : 'text-[#2B50D8]'
              }`}
            >
              {slide.chapterLabel}
            </span>
            <span aria-hidden="true" className={isUniversity ? 'text-[#C5BEB0]' : 'text-slate-300'}>
              {isUniversity ? '—' : '·'}
            </span>
            <span className={isUniversity ? 'text-[#6B665D]' : 'text-slate-500'}>
              {slide.kicker}
            </span>
          </div>
          <h2
            className={`font-bold tracking-tight ${
              isUniversity
                ? 'text-[20px] leading-snug font-serif-editorial text-[#1B254A]'
                : isChongqing
                  ? 'text-[20px] leading-snug text-[#161B2E]'
                  : isXionganExec
                    ? 'text-[24px] leading-tight text-[#141D40]'
                    : 'text-[20px] leading-snug text-[#1B2446]'
            }`}
          >
            {slide.title}
          </h2>
        </div>

        <div className="shrink-0 flex items-center gap-3.5 pl-4">
          {isChongqing ? (
            <div className="flex items-center gap-1 text-[11px] font-mono-num bg-[#161C33] text-white px-2.5 py-1 rounded-[2px]">
              <span className="text-[#F4935E] font-bold">{pageNum}</span>
              <span className="text-slate-400">/</span>
              <span className="text-slate-300">{totalNum}</span>
            </div>
          ) : isUniversity ? (
            <div className="flex items-center gap-1 text-xs font-mono-num pr-3.5 border-r border-[#DFD9CD]">
              <span className="text-[#6B665D] text-[10px]">P.</span>
              <span className="text-[#1B254A] font-bold">{pageNum}</span>
              <span className="text-[#C5BEB0]">/</span>
              <span className="text-[#8A8478]">{totalNum}</span>
            </div>
          ) : (
            <div
              className={`flex items-center gap-1 font-mono-num pr-3.5 border-r border-[#D9E1EE] ${
                isXionganExec ? 'text-[14px]' : 'text-xs'
              }`}
            >
              <span className="text-[#2B50D8] font-bold">{pageNum}</span>
              <span className="text-slate-300">/</span>
              <span className="text-slate-400">{totalNum}</span>
            </div>
          )}

          <img
            src="/assets/aistudio/__logo1_d5ea5564.png"
            alt="Digitwin 孪数科技"
            className="h-[38px] w-auto object-contain select-none"
          />
        </div>
      </header>

      {/* Main Content Stage (Strictly Non-Scrolling 16:9 PPT Canvas) */}
      <main className="slide-stage-body flex-1 min-h-0 py-3 flex flex-col justify-between overflow-hidden">
        {children}
      </main>

      {/* Bottom Executive Takeaway & Sources (Edition-Distinct Editorial Treatment) */}
      <footer className={`shrink-0 pt-1.5 border-t ${headerBorderClass} flex flex-col gap-1`}>
        {isUniversity ? (
          <div className="flex items-center justify-between gap-4 bg-[#F4F1E9] border-y border-[#DFD9CD] px-3.5 py-1.5">
            <p className="text-[11.5px] font-semibold text-[#1B254A] leading-snug truncate">
              <span className="text-[#CC5B24] font-bold mr-1.5">核心要点｜</span>
              {slide.takeaway}
            </p>
            <span className="shrink-0 text-[10px] font-medium text-[#6B665D] whitespace-nowrap">
              {watermark}
            </span>
          </div>
        ) : isChongqing ? (
          <div className="flex items-center justify-between gap-4 bg-[#F4F5F7] border border-[#DCDFE6] border-l-[3px] border-l-[#E66F33] px-3.5 py-1.5 rounded-[2px]">
            <p className="text-[11.5px] font-semibold text-[#161B2E] leading-snug truncate">
              <span className="text-[#C8531A] font-bold mr-1">核心结论：</span>
              {slide.takeaway}
            </p>
            <span className="shrink-0 text-[10px] font-mono-num font-semibold text-[#555C6E] whitespace-nowrap">
              {watermark}
            </span>
          </div>
        ) : isXionganExec ? (
          <div className="flex items-center justify-between gap-4 bg-[#F2F6FF] border border-[#CFE0FF] border-l-[4px] border-l-[#E66F33] px-4 py-2 rounded-[4px]">
            <p className="text-[14px] font-bold text-[#141D40] leading-snug truncate">
              <span className="text-[#E66F33] font-extrabold mr-1.5">核心结论：</span>
              {slide.takeaway}
            </p>
            <span className="shrink-0 text-[11px] font-semibold text-[#475569] whitespace-nowrap">
              {watermark}
            </span>
          </div>
        ) : (
          <div className="flex items-center justify-between gap-4 bg-[#F4F7FC] border border-[#DCE4F4] border-l-[3px] border-l-[#2B50D8] px-3.5 py-1.5 rounded-[3px]">
            <p className="text-[11.5px] font-semibold text-[#1B2446] leading-snug truncate">
              <span className="text-[#2B50D8] font-bold mr-1">核心结论：</span>
              {slide.takeaway}
            </p>
            <span className="shrink-0 text-[10px] font-medium text-[#58637C] whitespace-nowrap">
              {watermark}
            </span>
          </div>
        )}

        <p
          className={`leading-tight truncate ${
            isUniversity
              ? 'text-[9.5px] text-[#8A8478]'
              : isXionganExec
                ? 'text-[10.5px] text-slate-400'
                : 'text-[9.5px] text-slate-400'
          }`}
          title={slide.sources}
        >
          {slide.sources}
        </p>
      </footer>
    </div>
  );
};
