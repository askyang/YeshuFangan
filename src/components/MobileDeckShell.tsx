import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Archive,
  ArrowLeft,
  BookMarked,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  List,
  LogIn,
  LogOut,
  MessageSquarePlus,
  Monitor,
  Play,
  RotateCw,
  Shield,
  X,
} from 'lucide-react';
import type { DeckEdition } from '../context/DeckEditionContext';
import { EDITION_META, getSlidesForEdition } from '../data/editionAdapter';
import type { SlideMeta } from '../data/deckData';
import { SlideRenderer } from './SlideRenderer';
import { useAuth } from '../context/AuthContext';
import { useFeedback } from '../context/FeedbackContext';
import { MobileQuickFeedbackSheet } from './MobileQuickFeedbackSheet';

const BASE_W = 1280;
const BASE_H = 720;

interface MobileDeckShellProps {
  edition: DeckEdition;
  setEdition: (next: DeckEdition) => void;
  currentIndex: number;
  setCurrentIndex: React.Dispatch<React.SetStateAction<number>>;
  slides: SlideMeta[];
  onSwitchToDesktop: () => void;
  onRequestAuth: (purpose: 'login' | 'feedback', afterLogin: () => void) => void;
  onOpenAdmin: (tab?: 'feedback' | 'accounts', editionFilter?: DeckEdition | 'all') => void;
}

const EDITION_CARDS: Array<{
  key: DeckEdition;
  title: string;
  styleTag: string;
  pages: number;
  subtitle: string;
  accent: string;
  cardClass: string;
}> = [
  {
    key: 'xiongan',
    title: '雄安标准版 V3.2',
    styleTag: '精密工程蓝图风 · 完整详尽版',
    pages: 20,
    subtitle: '雄安旗舰示范基地与区域标准化复制完整版，面向各省市政府与产业园区深度汇报。',
    accent: '#2B50D8',
    cardClass: 'bg-white border-[#D9E1EE]',
  },
  {
    key: 'xiongan-exec',
    title: '雄安精简版 V3.3',
    styleTag: '高管速览大字风 · 后排清晰版',
    pages: 20,
    subtitle: '专为大会场后排阅读与 10 秒速览提炼的雄安精简汇报版，字号放大、重点直出。',
    accent: '#E66F33',
    cardClass: 'bg-white border-[#F2CEB8]',
  },
  {
    key: 'chongqing',
    title: '重庆专版 V3.2',
    styleTag: '工业画册叙事风',
    pages: 20,
    subtitle: '结合重庆“33618”制造业集群与成渝场景定制的落地汇报方案。',
    accent: '#E66F33',
    cardClass: 'bg-[#FCFCFD] border-[#DCDFE6]',
  },
  {
    key: 'university',
    title: '雄安高校版 V1.1',
    styleTag: '学术白皮书暖纸风',
    pages: 19,
    subtitle: '面向首批 4 所疏解高校校领导的产教融合、27 台算力节点与校企联合研发专版。',
    accent: '#1B254A',
    cardClass: 'bg-[#FCFBF7] border-[#DFD9CD]',
  },
];

export const MobileDeckShell: React.FC<MobileDeckShellProps> = ({
  edition,
  setEdition,
  currentIndex,
  setCurrentIndex,
  slides,
  onSwitchToDesktop,
  onRequestAuth,
  onOpenAdmin,
}) => {
  const { user, isAuthenticated, isSuperAdmin, logout } = useAuth();
  const { entries, draftsByEdition } = useFeedback();

  const [view, setView] = useState<'picker' | 'player'>('picker');
  const [forcedLandscape, setForcedLandscape] = useState<boolean>(true);
  const [hudVisible, setHudVisible] = useState<boolean>(true);
  const [tocOpen, setTocOpen] = useState<boolean>(false);
  const [feedbackSheetOpen, setFeedbackSheetOpen] = useState<boolean>(false);

  const [viewport, setViewport] = useState(() => ({
    w: typeof window !== 'undefined' ? window.innerWidth : 390,
    h: typeof window !== 'undefined' ? window.innerHeight : 844,
  }));

  useEffect(() => {
    const onResize = () => {
      setViewport({ w: window.innerWidth, h: window.innerHeight });
    };
    window.addEventListener('resize', onResize);
    window.addEventListener('orientationchange', onResize);
    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('orientationchange', onResize);
    };
  }, []);

  const totalSlides = slides.length;
  const safeIndex = Math.min(currentIndex, Math.max(0, totalSlides - 1));
  const currentSlide = slides[safeIndex] ?? slides[0];
  const currentDisplayNum = currentSlide.displayNumber ?? currentSlide.id;

  const goPrev = useCallback(() => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  }, [setCurrentIndex]);

  const goNext = useCallback(() => {
    setCurrentIndex((prev) => Math.min(totalSlides - 1, prev + 1));
  }, [setCurrentIndex, totalSlides]);

  // Is phone held vertically while user wants landscape playback?
  const isPortraitViewport = viewport.h > viewport.w;
  const isRotated = view === 'player' && isPortraitViewport && forcedLandscape;

  // Stage available dimensions (in visual orientation)
  const visualW = isRotated ? viewport.h : viewport.w;
  const visualH = isRotated ? viewport.w : viewport.h;

  // Compute exact 16:9 scale leaving slim safe breathing room
  const padX = 12;
  const padY = hudVisible ? 88 : 12;
  const scale = Math.max(
    0.18,
    Math.min((visualW - padX) / BASE_W, (visualH - padY) / BASE_H)
  );

  // Touch swipe tracking (accounts for 90deg clockwise rotation axis!)
  const touchStartRef = useRef<{ x: number; y: number; time: number } | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length !== 1) return;
    const t = e.touches[0];
    touchStartRef.current = { x: t.clientX, y: t.clientY, time: Date.now() };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStartRef.current || e.changedTouches.length !== 1) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touchStartRef.current.x;
    const dy = t.clientY - touchStartRef.current.y;
    const elapsed = Date.now() - touchStartRef.current.time;
    touchStartRef.current = null;

    if (elapsed > 900) return;

    // In 90deg clockwise rotation, visual-left is screen-up (negative dy), visual-right is screen-down (positive dy)
    const primaryDelta = isRotated ? dy : dx;
    const crossDelta = isRotated ? dx : dy;

    if (Math.abs(primaryDelta) >= 42 && Math.abs(primaryDelta) > Math.abs(crossDelta) * 1.15) {
      if (primaryDelta < 0) {
        goNext();
      } else {
        goPrev();
      }
    }
  };

  const openEditionInPlayer = (target: DeckEdition) => {
    setEdition(target);
    setCurrentIndex(0);
    setForcedLandscape(true);
    setHudVisible(true);
    setView('player');
    // Best-effort native landscape hint when supported
    try {
      const orientation = screen.orientation as ScreenOrientation & {
        lock?: (mode: string) => Promise<void>;
      };
      if (orientation && typeof orientation.lock === 'function') {
        void orientation.lock('landscape').catch(() => {});
      }
    } catch {
      // iOS Safari / desktop fallback relies cleanly on CSS 90deg forced landscape
    }
  };

  const handleOpenFeedback = (targetEdition?: DeckEdition) => {
    if (targetEdition && targetEdition !== edition) {
      setEdition(targetEdition);
      setCurrentIndex(0);
    }
    if (isAuthenticated) {
      setFeedbackSheetOpen(true);
    } else {
      onRequestAuth('feedback', () => {
        setFeedbackSheetOpen(true);
      });
    }
  };

  const feedbackCountByEdition = useMemo(() => {
    const map: Record<DeckEdition, number> = {
      xiongan: 0,
      'xiongan-exec': 0,
      chongqing: 0,
      university: 0,
    };
    for (const item of entries) {
      map[item.edition] = (map[item.edition] ?? 0) + 1;
    }
    return map;
  }, [entries]);

  const draftCountForCurrent = (draftsByEdition[edition] ?? []).length;

  /* ============================ VIEW 1: MOBILE EDITION PICKER ============================ */
  if (view === 'picker') {
    return (
      <div className="min-h-[100dvh] w-full bg-[#F4F6FA] text-[#1B2446] flex flex-col">
        <div className="h-[3px] w-full bg-[#2B50D8] shrink-0 relative">
          <div className="h-full w-24 bg-[#E66F33]" />
        </div>

        {/* Mobile Top App Bar (54px) */}
        <header className="sticky top-0 z-30 h-14 bg-white/95 backdrop-blur-md border-b border-[#D9E1EE] px-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2 h-2 bg-[#E66F33] shrink-0" />
            <span className="text-sm font-bold text-[#1B2446] truncate">具身智能训练场</span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {isSuperAdmin && (
              <button
                type="button"
                onClick={() => onOpenAdmin('feedback', 'all')}
                className="min-h-[36px] px-2.5 rounded-lg bg-[#EEF3FE] border border-[#C9D8FC] text-[11px] font-bold text-[#2B50D8] inline-flex items-center gap-1 cursor-pointer"
              >
                <Shield className="w-3.5 h-3.5" />
                <span>意见簿</span>
              </button>
            )}

            {isAuthenticated && user ? (
              <button
                type="button"
                onClick={logout}
                className="min-h-[36px] px-2.5 rounded-lg border border-[#D9E1EE] bg-white text-[11px] font-semibold text-slate-700 inline-flex items-center gap-1 cursor-pointer"
              >
                <span>{user.name}</span>
                <LogOut className="w-3 h-3 text-slate-400" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onRequestAuth('login', () => {})}
                className="min-h-[36px] px-3 rounded-lg bg-[#1B2446] text-white text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>登录</span>
              </button>
            )}
          </div>
        </header>

        {/* Main Picker Content */}
        <main className="flex-1 px-4 py-5 space-y-4 max-w-lg mx-auto w-full">
          <div className="space-y-1">
            <h1 className="text-lg font-bold text-[#1B2446]">选择汇报方案 · 手机横屏快览</h1>
            <p className="text-xs text-slate-500 leading-relaxed">
              四套方案保持孪数企业主色调并采用差异化视觉风格，点击立即横屏播放，支持划屏与按键切页。
            </p>
          </div>

          <div className="space-y-3">
            {EDITION_CARDS.map((card) => {
              const cardSlides = getSlidesForEdition(card.key);
              const draftCnt = (draftsByEdition[card.key] ?? []).length;
              return (
                <div
                  key={card.key}
                  className={`${card.cardClass} rounded-xl border p-4 shadow-2xs space-y-3 relative overflow-hidden`}
                >
                  <div
                    className="absolute top-0 inset-x-0 h-[2.5px]"
                    style={{ backgroundColor: card.accent }}
                  />
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        {card.key === 'chongqing' && <Archive className="w-4 h-4 text-[#E66F33] shrink-0" />}
                        {card.key === 'university' && (
                          <GraduationCap className="w-4 h-4 text-[#2547BD] shrink-0" />
                        )}
                        <h2
                          className={`text-[15px] font-bold text-[#1B2446] ${
                            card.key === 'university' ? 'font-serif-editorial' : ''
                          }`}
                        >
                          {card.title}
                        </h2>
                      </div>
                      <div className="mt-1 flex items-center flex-wrap gap-x-2 gap-y-0.5 text-[11px] text-slate-500 tabular-nums">
                        <span className="font-medium text-slate-600">{card.styleTag}</span>
                        <span aria-hidden="true">·</span>
                        <span>共 {cardSlides.length} 页 16:9</span>
                        <span aria-hidden="true">·</span>
                        <span>已收意见 {feedbackCountByEdition[card.key]} 条</span>
                        {draftCnt > 0 && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-[#E66F33] font-semibold">待发 {draftCnt} 条</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">{card.subtitle}</p>

                  <div className="grid grid-cols-12 gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => openEditionInPlayer(card.key)}
                      style={{ backgroundColor: card.accent }}
                      className="col-span-8 min-h-[44px] rounded-xl text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 shadow-xs active:scale-[0.99] transition-transform cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>横屏预览播放</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleOpenFeedback(card.key)}
                      className="col-span-4 min-h-[44px] rounded-xl border border-[#D4E0FA] bg-[#F7F9FE] active:bg-[#EEF3FE] text-xs font-bold text-[#262E5C] inline-flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <MessageSquarePlus className="w-3.5 h-3.5 text-[#E66F33]" />
                      <span>提意见</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Quiet Footer Actions */}
          <div className="pt-2 flex items-center justify-between text-xs text-slate-500">
            <a
              href="/docs/REVISION_GUIDE.md"
              download="具身智能训练场_修改指导与红线总纲.md"
              className="inline-flex items-center gap-1 text-[#3559E0] font-medium"
            >
              <BookMarked className="w-3.5 h-3.5" />
              <span>下载修改指导.md</span>
            </a>
            <button
              type="button"
              onClick={onSwitchToDesktop}
              className="inline-flex items-center gap-1 text-slate-500 hover:text-[#262E5C] font-medium cursor-pointer"
            >
              <Monitor className="w-3.5 h-3.5" />
              <span>切换电脑工作台</span>
            </button>
          </div>
        </main>

        {/* Quick Feedback Sheet from Picker */}
        <MobileQuickFeedbackSheet
          open={feedbackSheetOpen}
          onClose={() => setFeedbackSheetOpen(false)}
          edition={edition}
          currentSlide={currentSlide}
          slides={slides}
          onOpenAdmin={() => onOpenAdmin('feedback', edition)}
        />
      </div>
    );
  }

  /* ============================ VIEW 2: MOBILE LANDSCAPE PLAYER ============================ */
  return (
    <div className="fixed inset-0 z-40 bg-[#121730] overflow-hidden select-none">
      {/* Rotated or Native Landscape Container */}
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        style={
          isRotated
            ? {
                position: 'fixed',
                top: '50%',
                left: '50%',
                width: `${viewport.h}px`,
                height: `${viewport.w}px`,
                transform: 'translate(-50%, -50%) rotate(90deg)',
                transformOrigin: 'center center',
              }
            : {
                position: 'fixed',
                inset: 0,
                width: '100%',
                height: '100%',
              }
        }
        className="flex flex-col items-center justify-center relative bg-[#121730]"
      >
        {/* Top Slim Translucent HUD */}
        {hudVisible && (
          <div className="absolute top-0 left-0 right-0 z-20 h-11 px-3 bg-gradient-to-b from-[#0E1329]/90 to-transparent flex items-center justify-between gap-2 text-white">
            <button
              type="button"
              onClick={() => {
                setTocOpen(false);
                setView('picker');
              }}
              className="min-h-[36px] px-2.5 rounded-lg bg-white/10 active:bg-white/20 text-xs font-semibold inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>换方案</span>
            </button>

            <div className="min-w-0 flex items-center gap-2 text-xs">
              <span className="font-semibold text-[#C9D8FC] truncate">
                {EDITION_META[edition].shortBadge}
              </span>
              <span aria-hidden="true" className="opacity-40">
                ·
              </span>
              <span className="font-mono-num tabular-nums font-bold text-white shrink-0">
                {String(currentDisplayNum).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
              </span>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => setTocOpen(true)}
                className="min-h-[36px] px-2.5 rounded-lg bg-white/10 active:bg-white/20 text-xs font-medium inline-flex items-center gap-1 cursor-pointer"
              >
                <List className="w-3.5 h-3.5" />
                <span>目录</span>
              </button>
              {isPortraitViewport && (
                <button
                  type="button"
                  onClick={() => setForcedLandscape((prev) => !prev)}
                  className="min-h-[36px] px-2.5 rounded-lg bg-white/10 active:bg-white/20 text-xs font-medium inline-flex items-center gap-1 cursor-pointer"
                  title="切换横屏/竖屏预览"
                >
                  <RotateCw className="w-3.5 h-3.5" />
                  <span>{forcedLandscape ? '竖屏' : '横屏'}</span>
                </button>
              )}
            </div>
          </div>
        )}

        {/* Center 16:9 Slide Stage (Tap center to toggle HUD) */}
        <div
          onClick={() => setHudVisible((prev) => !prev)}
          className="relative shrink-0 rounded overflow-hidden shadow-2xl bg-white"
          style={{
            width: `${BASE_W * scale}px`,
            height: `${BASE_H * scale}px`,
          }}
        >
          <div
            style={{
              width: `${BASE_W}px`,
              height: `${BASE_H}px`,
              transform: `scale(${scale})`,
              transformOrigin: 'top left',
            }}
          >
            <SlideRenderer slide={currentSlide} totalSlides={totalSlides} />
          </div>
        </div>

        {/* Left & Right Ergonomic Touch Flip Buttons (48x48px) */}
        {hudVisible && (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goPrev();
              }}
              disabled={safeIndex === 0}
              className="absolute left-2.5 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-[#1B234A]/70 active:bg-[#3559E0] text-white border border-white/20 flex items-center justify-center disabled:opacity-20 cursor-pointer backdrop-blur-xs"
              aria-label="上一页"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goNext();
              }}
              disabled={safeIndex === totalSlides - 1}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-[#1B234A]/70 active:bg-[#3559E0] text-white border border-white/20 flex items-center justify-center disabled:opacity-20 cursor-pointer backdrop-blur-xs"
              aria-label="下一页"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </>
        )}

        {/* Bottom Slim Thumb-Zone Control Bar */}
        {hudVisible && (
          <div className="absolute bottom-0 left-0 right-0 z-20 h-11 px-3 bg-gradient-to-t from-[#0E1329]/95 to-transparent flex items-center justify-between gap-2 text-white">
            <div className="text-[11px] text-white/75 truncate max-w-[44%]">
              P{String(currentDisplayNum).padStart(2, '0')} · {currentSlide.shortTitle}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {isSuperAdmin && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenAdmin('feedback', edition);
                  }}
                  className="min-h-[34px] px-2.5 rounded-lg bg-white/15 active:bg-white/25 text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer"
                >
                  <Shield className="w-3.5 h-3.5" />
                  <span>意见簿</span>
                </button>
              )}

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleOpenFeedback();
                }}
                className="min-h-[34px] px-3.5 rounded-lg bg-[#E66F33] active:bg-[#C8531A] text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-sm cursor-pointer"
              >
                <MessageSquarePlus className="w-3.5 h-3.5" />
                <span>
                  记本页意见{draftCountForCurrent > 0 ? ` (${draftCountForCurrent})` : ''}
                </span>
              </button>
            </div>
          </div>
        )}

        {/* Slide Directory Overlay inside Player */}
        {tocOpen && (
          <div
            className="absolute inset-0 z-30 bg-[#0E1329]/80 backdrop-blur-xs flex justify-end"
            onClick={() => setTocOpen(false)}
          >
            <div
              className="w-72 max-w-[85%] h-full bg-white text-[#22284E] flex flex-col shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="px-4 py-3 border-b border-[#E2E8F6] flex items-center justify-between bg-[#F7F9FE]">
                <span className="text-xs font-bold text-[#262E5C]">
                  {EDITION_META[edition].shortBadge} · 目录（{totalSlides}页）
                </span>
                <button
                  type="button"
                  onClick={() => setTocOpen(false)}
                  className="p-1 text-slate-500 cursor-pointer"
                  aria-label="关闭目录"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-2 space-y-1">
                {slides.map((s, idx) => {
                  const active = idx === safeIndex;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => {
                        setCurrentIndex(idx);
                        setTocOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2.5 rounded-lg flex items-center gap-2.5 cursor-pointer ${
                        active ? 'bg-[#EEF3FE] text-[#262E5C] font-bold' : 'hover:bg-[#F7F9FE]'
                      }`}
                    >
                      <span className="font-mono-num tabular-nums text-xs font-bold text-[#3559E0] w-6 shrink-0">
                        {String(s.displayNumber ?? s.id).padStart(2, '0')}
                      </span>
                      <span className="text-xs truncate">{s.shortTitle}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Upright Portrait Ergonomic Quick Feedback Sheet */}
      <MobileQuickFeedbackSheet
        open={feedbackSheetOpen}
        onClose={() => setFeedbackSheetOpen(false)}
        edition={edition}
        currentSlide={currentSlide}
        slides={slides}
        onOpenAdmin={() => onOpenAdmin('feedback', edition)}
      />
    </div>
  );
};
