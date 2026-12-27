import React from 'react';
import { X } from 'lucide-react';
import { CHAPTERS, SLIDES, type ChapterMeta, type SlideMeta } from '../data/deckData';
import { useDeckEdition } from '../context/DeckEditionContext';
import { EDITION_META } from '../data/editionAdapter';

interface OverviewGridModalProps {
  open: boolean;
  onClose: () => void;
  currentSlideId: number;
  onSelectSlide: (slideId: number) => void;
  slides?: SlideMeta[];
  chapters?: ChapterMeta[];
}

export const OverviewGridModal: React.FC<OverviewGridModalProps> = ({
  open,
  onClose,
  currentSlideId,
  onSelectSlide,
  slides = SLIDES,
  chapters = CHAPTERS,
}) => {
  const { edition, isUniversity, isChongqing } = useDeckEdition();
  if (!open) return null;

  const meta = EDITION_META[edition];

  return (
    <div className="fixed inset-0 z-50 bg-[#0E1324]/60 backdrop-blur-[2px] flex items-center justify-center p-6">
      <div
        className="absolute inset-0"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        data-edition={edition}
        className="relative z-10 w-full max-w-6xl max-h-[88vh] bg-white rounded-lg shadow-2xl border border-[var(--ed-border)] flex flex-col overflow-hidden"
      >
        {/* Crisp Edition-Matched Top Rule */}
        <div
          className={`h-[3px] w-full shrink-0 relative ${
            isUniversity ? 'bg-[#1B254A]' : isChongqing ? 'bg-[#161C33]' : 'bg-[#2B50D8]'
          }`}
        >
          <div className={`h-full bg-[#E66F33] ${isChongqing ? 'w-44' : 'w-24'}`} />
        </div>

        {/* Header */}
        <div
          className={`px-6 py-4 flex items-center justify-between border-b ${
            isUniversity
              ? 'bg-[#FAF8F2] text-[#1B254A] border-[#DFD9CD]'
              : isChongqing
                ? 'bg-[#101526] text-white border-white/10'
                : 'bg-[#141D40] text-white border-white/10'
          }`}
        >
          <div>
            <div
              className={`text-[11px] font-medium tracking-wider ${
                isUniversity ? 'text-[#6B665D]' : 'text-[#A8BFFA]'
              }`}
            >
              全案 {slides.length} 页 16:9 静态 PPT 章节速览 · {meta.name}
            </div>
            <h3
              className={`text-base font-bold mt-0.5 ${
                isUniversity ? 'font-serif-editorial text-[#1B254A]' : 'text-white'
              }`}
            >
              {meta.docTitle}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className={`p-1.5 rounded cursor-pointer ${
              isUniversity
                ? 'hover:bg-[#EAE5D9] text-[#5C5952]'
                : 'hover:bg-white/10 text-slate-200'
            }`}
            aria-label="关闭目录总览"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Grouped Grid */}
        <div
          className={`flex-1 overflow-y-auto p-6 space-y-6 ${
            isUniversity ? 'bg-[#F2EFE9]' : isChongqing ? 'bg-[#F3F4F6]' : 'bg-[#F4F6FA]'
          }`}
        >
          {chapters.map((chapter) => {
            const chapterSlides = slides.filter((s) => s.chapterId === chapter.id);
            return (
              <div key={chapter.id}>
                <div className="flex items-center gap-2 mb-2.5">
                  <span
                    className={`text-xs font-bold ${
                      isUniversity
                        ? 'font-serif-editorial text-[#1B254A]'
                        : 'text-[#1B2446]'
                    }`}
                  >
                    {chapter.label}
                  </span>
                  <span
                    className={`h-px flex-1 ${
                      isUniversity ? 'bg-[#DCD5C7]' : 'bg-[#D9E1EE]'
                    }`}
                  />
                  <span className="text-[11px] font-mono-num text-[#2B50D8] font-semibold">
                    共 {chapterSlides.length} 页
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {chapterSlides.map((slide) => {
                    const isCurrent = slide.id === currentSlideId;
                    const displayNum = slide.displayNumber ?? slide.id;
                    const isCoverOrClosing = displayNum === 1 || displayNum === slides.length;
                    const isDarkCard = isCoverOrClosing && !isUniversity;

                    return (
                      <button
                        key={slide.id}
                        type="button"
                        onClick={() => {
                          onSelectSlide(slide.id);
                          onClose();
                        }}
                        className={`text-left border p-3.5 transition-all cursor-pointer flex flex-col justify-between ${
                          isChongqing ? 'rounded-[3px]' : 'rounded-[5px]'
                        } ${
                          isCurrent
                            ? 'ring-2 ring-[#E66F33] border-[#E66F33] bg-white shadow-xs'
                            : isDarkCard
                              ? isChongqing
                                ? 'bg-[#101526] text-white border-[#101526] hover:opacity-95'
                                : 'bg-[#141D40] text-white border-[#141D40] hover:opacity-95'
                              : isCoverOrClosing && isUniversity
                                ? 'bg-[#FAF8F2] text-[#1B254A] border-[#CC5B24]/50 hover:border-[#1B254A]'
                                : isUniversity
                                  ? 'bg-[#FCFBF7] text-[#1A2342] border-[#DFD9CD] hover:border-[#2547BD]'
                                  : 'bg-white text-[#1B2446] border-[#D9E1EE] hover:border-[#2B50D8]'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between text-[11px] mb-1">
                            <span
                              className={`font-mono-num font-bold ${
                                isCurrent
                                  ? 'text-[#E66F33]'
                                  : isDarkCard
                                    ? 'text-[#F4935E]'
                                    : isCoverOrClosing && isUniversity
                                      ? 'text-[#CC5B24]'
                                      : 'text-[#2B50D8]'
                              }`}
                            >
                              {isUniversity ? 'P.' : 'P'}
                              {String(displayNum).padStart(2, '0')}
                            </span>
                            <span
                              className={`text-[10px] ${
                                isDarkCard && !isCurrent
                                  ? 'text-[#A8BFFA]'
                                  : isUniversity
                                    ? 'text-[#7A756B]'
                                    : 'text-slate-400'
                              }`}
                            >
                              {slide.chapterLabel}
                            </span>
                          </div>
                          <div
                            className={`text-xs font-bold leading-snug ${
                              isUniversity ? 'font-serif-editorial' : ''
                            } ${isDarkCard && !isCurrent ? 'text-white' : 'text-[#1B2446]'}`}
                          >
                            {slide.shortTitle}
                          </div>
                          <p
                            className={`text-[11px] mt-1.5 line-clamp-2 leading-snug ${
                              isDarkCard && !isCurrent
                                ? 'text-slate-300'
                                : isUniversity
                                  ? 'text-[#5C5952]'
                                  : 'text-slate-600'
                            }`}
                          >
                            {slide.takeaway}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
