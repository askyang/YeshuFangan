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
  const { edition } = useDeckEdition();
  if (!open) return null;

  const meta = EDITION_META[edition];

  return (
    <div className="fixed inset-0 z-50 bg-[#1F2760]/65 backdrop-blur-[2px] flex items-center justify-center p-6">
      <div
        className="absolute inset-0"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-6xl max-h-[88vh] bg-white rounded-lg shadow-2xl border border-[#E2E8F6] flex flex-col overflow-hidden">
        <div className="h-1 w-full bg-digitwin-gradient shrink-0" />
        {/* Header */}
        <div className="px-6 py-4 bg-[#323D7A] text-white flex items-center justify-between">
          <div>
            <div className="text-[11px] text-[#B8CAFF] font-medium tracking-wider">
              全案 {slides.length} 页 16:9 静态 PPT 章节速览 · {meta.name}
            </div>
            <h3 className="text-base font-bold mt-0.5">{meta.docTitle}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded hover:bg-white/10 text-slate-200 cursor-pointer"
            aria-label="关闭目录总览"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Grouped Grid */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-[#F3F5FC]">
          {chapters.map((chapter) => {
            const chapterSlides = slides.filter((s) => s.chapterId === chapter.id);
            return (
              <div key={chapter.id}>
                <div className="flex items-center gap-2 mb-2.5">
                  <span className="text-xs font-bold text-[#262E5C]">{chapter.label}</span>
                  <span className="h-px flex-1 bg-[#E2E8F6]" />
                  <span className="text-[11px] font-mono-num text-[#3559E0] font-semibold">
                    共 {chapterSlides.length} 页
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {chapterSlides.map((slide) => {
                    const isCurrent = slide.id === currentSlideId;
                    const displayNum = slide.displayNumber ?? slide.id;
                    const isDark = displayNum === 1 || displayNum === slides.length;
                    return (
                      <button
                        key={slide.id}
                        type="button"
                        onClick={() => {
                          onSelectSlide(slide.id);
                          onClose();
                        }}
                        className={`text-left rounded border p-3.5 transition-all cursor-pointer flex flex-col justify-between ${
                          isCurrent
                            ? 'ring-2 ring-[#E66F33] border-[#E66F33] bg-white shadow-sm'
                            : isDark
                              ? 'bg-[#323D7A] text-white border-[#323D7A] hover:opacity-95'
                              : 'bg-white text-[#22284E] border-[#E2E8F6] hover:border-[#3559E0]'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between text-[11px] mb-1">
                            <span
                              className={`font-mono-num font-bold ${
                                isCurrent ? 'text-[#E66F33]' : isDark ? 'text-[#E66F33]' : 'text-[#3559E0]'
                              }`}
                            >
                              P{String(displayNum).padStart(2, '0')}
                            </span>
                            <span
                              className={`text-[10px] ${
                                isDark && !isCurrent ? 'text-[#B8CAFF]' : 'text-slate-400'
                              }`}
                            >
                              {slide.chapterLabel}
                            </span>
                          </div>
                          <div
                            className={`text-xs font-bold leading-snug ${
                              isDark && !isCurrent ? 'text-white' : 'text-[#262E5C]'
                            }`}
                          >
                            {slide.shortTitle}
                          </div>
                          <p
                            className={`text-[11px] mt-1.5 line-clamp-2 leading-snug ${
                              isDark && !isCurrent ? 'text-slate-300' : 'text-slate-600'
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
