/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
  Archive,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Download,
  GraduationCap,
  Grid,
  LogOut,
  Maximize2,
  Mic,
  Minimize2,
  PanelLeftClose,
  PanelLeftOpen,
  Play,
  Shield,
  Smartphone,
} from 'lucide-react';
import { DeckEditionProvider, type DeckEdition } from './context/DeckEditionContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { FeedbackProvider, useFeedback } from './context/FeedbackContext';
import { EDITION_META, getChaptersForEdition, getSlidesForEdition } from './data/editionAdapter';
import { SlideRenderer } from './components/SlideRenderer';
import { RevisionGuideDrawer } from './components/RevisionGuideDrawer';
import { SpeakerNotesPanel } from './components/SpeakerNotesPanel';
import { OverviewGridModal } from './components/OverviewGridModal';
import { CurriculumAppendixModal, type CurriculumTab } from './components/CurriculumAppendixModal';
import { ExportDeckModal } from './components/ExportDeckModal';
import { AuthGateModal, type AuthModalPurpose } from './components/AuthGateModal';
import { AdminAccountModal, type AdminTab } from './components/AdminAccountModal';
import { MobileDeckShell } from './components/MobileDeckShell';

const NOTES_STORAGE_KEY = 'embodied_ppt_notes_v2';
const EDITION_STORAGE_KEY = 'embodied_ppt_edition_v1';
const BASE_SLIDE_WIDTH = 1280;
const BASE_SLIDE_HEIGHT = 720;

function detectIsMobileViewport(): boolean {
  if (typeof window === 'undefined') return false;
  const narrow = window.innerWidth < 900;
  const coarseTouch =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(pointer: coarse)').matches &&
    window.innerWidth < 1024;
  return narrow || coarseTouch;
}

function AppWorkspace() {
  const { user, isAuthenticated, isSuperAdmin, logout } = useAuth();
  const { entries } = useFeedback();

  const [isMobileDevice, setIsMobileDevice] = useState<boolean>(() => detectIsMobileViewport());
  const [viewModeOverride, setViewModeOverride] = useState<'auto' | 'mobile' | 'desktop'>('auto');

  useEffect(() => {
    const onResize = () => setIsMobileDevice(detectIsMobileViewport());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const showMobileUI =
    viewModeOverride === 'mobile' || (viewModeOverride === 'auto' && isMobileDevice);

  const [edition, setEditionState] = useState<DeckEdition>(() => {
    try {
      const saved = localStorage.getItem(EDITION_STORAGE_KEY);
      if (
        saved === 'xiongan' ||
        saved === 'xiongan-exec' ||
        saved === 'chongqing' ||
        saved === 'university'
      ) {
        return saved;
      }
    } catch {
      // Ignore storage errors
    }
    return 'xiongan';
  });

  const setEdition = useCallback((next: DeckEdition) => {
    setEditionState(next);
    try {
      localStorage.setItem(EDITION_STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const chapters = useMemo(() => getChaptersForEdition(edition), [edition]);
  const slides = useMemo(() => getSlidesForEdition(edition), [edition]);
  const editionMeta = EDITION_META[edition];

  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
  const [notesOpen, setNotesOpen] = useState<boolean>(false);
  const [revisionOpen, setRevisionOpen] = useState<boolean>(false);
  const [overviewOpen, setOverviewOpen] = useState<boolean>(false);
  const [curriculumOpen, setCurriculumOpen] = useState<boolean>(false);
  const [exportOpen, setExportOpen] = useState<boolean>(false);

  // Unified Login Gate supporting download, feedback, and mobile flows
  const [authOpen, setAuthOpen] = useState<boolean>(false);
  const [authPurpose, setAuthPurpose] = useState<AuthModalPurpose>('download');
  const pendingAuthCallbackRef = useRef<(() => void) | null>(null);

  // Admin Console (Feedback Book + Accounts)
  const [adminOpen, setAdminOpen] = useState<boolean>(false);
  const [adminInitialTab, setAdminInitialTab] = useState<AdminTab>('feedback');
  const [adminInitialEdition, setAdminInitialEdition] = useState<DeckEdition | 'all'>('all');

  const [curriculumTab, setCurriculumTab] = useState<CurriculumTab>('syllabus');
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [stageScale, setStageScale] = useState<number>(0.88);

  const requestAuth = useCallback(
    (purpose: AuthModalPurpose, onAuthed: () => void) => {
      if (isAuthenticated) {
        onAuthed();
        return;
      }
      setAuthPurpose(purpose);
      pendingAuthCallbackRef.current = onAuthed;
      setAuthOpen(true);
    },
    [isAuthenticated]
  );

  const handleRequestDownload = useCallback(() => {
    requestAuth('download', () => setExportOpen(true));
  }, [requestAuth]);

  const handleRequestFeedback = useCallback(() => {
    if (revisionOpen && isAuthenticated) {
      setRevisionOpen(false);
      return;
    }
    requestAuth('feedback', () => setRevisionOpen(true));
  }, [isAuthenticated, requestAuth, revisionOpen]);

  const openAdminConsole = useCallback(
    (tab: AdminTab = 'feedback', editionFilter: DeckEdition | 'all' = 'all') => {
      setAdminInitialTab(tab);
      setAdminInitialEdition(editionFilter);
      setAdminOpen(true);
    },
    []
  );

  const pendingFeedbackCount = useMemo(
    () => entries.filter((e) => e.status === 'pending').length,
    [entries]
  );

  const [customNotesByEdition, setCustomNotesByEdition] = useState<
    Record<DeckEdition, Record<number, string>>
  >(() => {
    const readMap = (key: string): Record<number, string> => {
      try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : {};
      } catch {
        return {};
      }
    };
    return {
      xiongan: readMap(`${NOTES_STORAGE_KEY}_xiongan`),
      'xiongan-exec': readMap(`${NOTES_STORAGE_KEY}_xiongan-exec`),
      chongqing: readMap(NOTES_STORAGE_KEY),
      university: readMap(`${NOTES_STORAGE_KEY}_university`),
    };
  });

  const customNotes = customNotesByEdition[edition];

  const stageRef = useRef<HTMLDivElement>(null);
  const totalSlides = slides.length;
  const safeIndex = Math.min(currentIndex, Math.max(0, totalSlides - 1));
  const currentSlide = slides[safeIndex] ?? slides[0];
  const prevSlide = safeIndex > 0 ? slides[safeIndex - 1] : null;
  const nextSlide = safeIndex < totalSlides - 1 ? slides[safeIndex + 1] : null;

  useEffect(() => {
    if (currentIndex >= totalSlides) {
      setCurrentIndex(Math.max(0, totalSlides - 1));
    }
  }, [currentIndex, totalSlides]);

  const goPrev = useCallback(() => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  }, []);

  const goNext = useCallback(() => {
    setCurrentIndex((prev) => Math.min(totalSlides - 1, prev + 1));
  }, [totalSlides]);

  const jumpToSlideId = useCallback(
    (slideId: number) => {
      const idx = slides.findIndex((s) => s.id === slideId);
      if (idx !== -1) setCurrentIndex(idx);
    },
    [slides]
  );

  const jumpToSlideRef = useCallback(
    (slideRef: string) => {
      const match = slideRef.match(/^P(\d+)$/i);
      if (!match) return;
      const num = parseInt(match[1], 10);
      const idx = slides.findIndex((s) => (s.displayNumber ?? s.id) === num);
      if (idx !== -1) setCurrentIndex(idx);
    },
    [slides]
  );

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        if (stageRef.current?.requestFullscreen) {
          await stageRef.current.requestFullscreen();
        } else {
          setIsFullscreen(true);
        }
      } else {
        await document.exitFullscreen();
      }
    } catch {
      setIsFullscreen((prev) => !prev);
    }
  }, []);

  // PowerPoint-grade proportional 16:9 canvas scaling (locked 1280x720 coordinate system)
  useLayoutEffect(() => {
    if (showMobileUI) return;
    const el = stageRef.current;
    if (!el) return;

    const updateScale = () => {
      const rect = el.getBoundingClientRect();
      const padX = isFullscreen ? 24 : 164;
      const padY = isFullscreen ? 24 : 32;
      const availW = Math.max(320, rect.width - padX);
      const availH = Math.max(180, rect.height - padY);
      const nextScale = Math.min(availW / BASE_SLIDE_WIDTH, availH / BASE_SLIDE_HEIGHT);
      setStageScale(Math.max(0.32, Number(nextScale.toFixed(4))));
    };

    updateScale();
    const ro = new ResizeObserver(updateScale);
    ro.observe(el);
    window.addEventListener('resize', updateScale);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', updateScale);
    };
  }, [isFullscreen, sidebarOpen, notesOpen, revisionOpen, isAuthenticated, showMobileUI]);

  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  // Listen for in-slide requests to open the searchable curriculum appendix
  useEffect(() => {
    const handleOpenCurriculum = (e: Event) => {
      const custom = e as CustomEvent<{ tab?: CurriculumTab }>;
      if (custom.detail?.tab) {
        setCurriculumTab(custom.detail.tab);
      } else {
        setCurriculumTab('syllabus');
      }
      setCurriculumOpen(true);
    };
    window.addEventListener('open-curriculum-appendix', handleOpenCurriculum);
    return () => window.removeEventListener('open-curriculum-appendix', handleOpenCurriculum);
  }, []);

  // Keyboard shortcuts (Desktop)
  useEffect(() => {
    if (showMobileUI) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'TEXTAREA' || target.tagName === 'INPUT' || target.tagName === 'SELECT')) {
        if (e.key === 'Escape') {
          setCurriculumOpen(false);
        }
        return;
      }

      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        if (!overviewOpen && !curriculumOpen && !exportOpen && !authOpen && !adminOpen) {
          e.preventDefault();
          goNext();
        }
      } else if (e.key === ' ') {
        if (!overviewOpen && !revisionOpen && !curriculumOpen && !exportOpen && !authOpen && !adminOpen) {
          e.preventDefault();
          goNext();
        }
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        if (!overviewOpen && !curriculumOpen && !exportOpen && !authOpen && !adminOpen) {
          e.preventDefault();
          goPrev();
        }
      } else if (e.key === 'g' || e.key === 'G') {
        e.preventDefault();
        setOverviewOpen((prev) => !prev);
      } else if (e.key === 'n' || e.key === 'N') {
        e.preventDefault();
        setNotesOpen((prev) => !prev);
      } else if (e.key === 'r' || e.key === 'R') {
        e.preventDefault();
        if (revisionOpen) {
          setRevisionOpen(false);
        } else {
          handleRequestFeedback();
        }
      } else if (e.key === 'c' || e.key === 'C') {
        e.preventDefault();
        setCurriculumOpen((prev) => !prev);
      } else if (e.key === 'e' || e.key === 'E') {
        e.preventDefault();
        if (exportOpen) {
          setExportOpen(false);
        } else {
          handleRequestDownload();
        }
      } else if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        toggleFullscreen();
      } else if (e.key === 'Escape') {
        setOverviewOpen(false);
        setRevisionOpen(false);
        setCurriculumOpen(false);
        setExportOpen(false);
        setAuthOpen(false);
        setAdminOpen(false);
        if (isFullscreen && !document.fullscreenElement) {
          setIsFullscreen(false);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    showMobileUI,
    goNext,
    goPrev,
    overviewOpen,
    revisionOpen,
    curriculumOpen,
    exportOpen,
    authOpen,
    adminOpen,
    handleRequestDownload,
    handleRequestFeedback,
    toggleFullscreen,
    isFullscreen,
  ]);

  const handleNoteChange = (val: string) => {
    const nextEditionNotes = { ...customNotes, [currentSlide.id]: val };
    setCustomNotesByEdition((prev) => ({
      ...prev,
      [edition]: nextEditionNotes,
    }));
    try {
      const storageKey =
        edition === 'chongqing' ? NOTES_STORAGE_KEY : `${NOTES_STORAGE_KEY}_${edition}`;
      localStorage.setItem(storageKey, JSON.stringify(nextEditionNotes));
    } catch {
      // Ignore storage quota errors
    }
  };

  const handleResetNote = () => {
    const nextEditionNotes = { ...customNotes };
    delete nextEditionNotes[currentSlide.id];
    setCustomNotesByEdition((prev) => ({
      ...prev,
      [edition]: nextEditionNotes,
    }));
    try {
      const storageKey =
        edition === 'chongqing' ? NOTES_STORAGE_KEY : `${NOTES_STORAGE_KEY}_${edition}`;
      localStorage.setItem(storageKey, JSON.stringify(nextEditionNotes));
    } catch {
      // Ignore storage quota errors
    }
  };

  const activeNote =
    customNotes[currentSlide.id] !== undefined
      ? customNotes[currentSlide.id]
      : currentSlide.speakerNotes;

  return (
    <DeckEditionProvider edition={edition} setEdition={setEdition}>
      {showMobileUI ? (
        <MobileDeckShell
          edition={edition}
          setEdition={setEdition}
          currentIndex={safeIndex}
          setCurrentIndex={setCurrentIndex}
          slides={slides}
          onSwitchToDesktop={() => setViewModeOverride('desktop')}
          onRequestAuth={(purpose, afterLogin) => requestAuth(purpose, afterLogin)}
          onOpenAdmin={(tab, edFilter) => openAdminConsole(tab ?? 'feedback', edFilter ?? 'all')}
        />
      ) : (
        <div
          data-edition={edition}
          className="no-print h-screen w-screen overflow-hidden flex flex-col bg-[var(--ed-workspace)] text-[var(--ed-ink)] transition-colors duration-200"
        >
          {/* Edition-Matched Crisp 2px Architectural Accent Rule (zero purple gradient) */}
          {!isFullscreen && (
            <div
              className={`shrink-0 h-[2px] w-full relative ${
                edition === 'university'
                  ? 'bg-[#1B254A]'
                  : edition === 'chongqing'
                    ? 'bg-[#161C33]'
                    : 'bg-[#2B50D8]'
              }`}
            >
              <div
                className={`h-full bg-[#E66F33] ${
                  edition === 'chongqing'
                    ? 'w-48'
                    : edition === 'university' || edition === 'xiongan-exec'
                      ? 'w-28'
                      : 'w-20'
                }`}
              />
            </div>
          )}

          {/* Strict 3-Zone Top Header Bar (shadcn clean hairline aesthetic) */}
          {!isFullscreen && (
            <header className="shrink-0 h-14 bg-white border-b border-[var(--ed-border)] px-5 flex items-center justify-between gap-4">
              {/* Zone 1: Brand Wordmark + Minimalist shadcn Segmented Edition Switcher */}
              <div className="flex items-center gap-3 shrink-0 whitespace-nowrap">
                <div className="flex items-center gap-2">
                  <span
                    className={`w-2 h-2 inline-block shrink-0 ${
                      edition === 'university' ? 'bg-[#1B254A]' : 'bg-[#E66F33]'
                    }`}
                  />
                  <span className="text-sm font-bold tracking-tight text-[#1B2446]">
                    {editionMeta.headerTitle}
                  </span>
                </div>

                <div
                  className="inline-flex items-center bg-slate-100/90 border border-slate-200/90 rounded-md p-0.5 gap-0.5"
                  role="group"
                  aria-label="汇报版本切换"
                >
                  <button
                    type="button"
                    onClick={() => setEdition('xiongan')}
                    className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-[5px] text-[11px] font-semibold transition-all cursor-pointer ${
                      edition === 'xiongan'
                        ? 'bg-white text-[#1B2446] shadow-2xs ring-1 ring-slate-200/90'
                        : 'text-slate-500 hover:text-[#1B2446]'
                    }`}
                    title="雄安标准版 V3.2：精密工程蓝图风（完整详尽版），面向各省市政府与产业园区汇报"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#2B50D8]" />
                    <span>雄安标准版 V3.2</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setEdition('xiongan-exec')}
                    className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-[5px] text-[11px] font-semibold transition-all cursor-pointer ${
                      edition === 'xiongan-exec'
                        ? 'bg-white text-[#1B2446] shadow-2xs ring-1 ring-[#F2CEB8]'
                        : 'text-slate-500 hover:text-[#1B2446]'
                    }`}
                    title="雄安精简版 V3.3：大字速览高管汇报版，专为大会场后排清晰阅读与 10 秒看懂提炼"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E66F33]" />
                    <span>雄安精简版 V3.3</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setEdition('chongqing')}
                    className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-[5px] text-[11px] font-semibold transition-all cursor-pointer ${
                      edition === 'chongqing'
                        ? 'bg-white text-[#161B2E] shadow-2xs ring-1 ring-slate-200/90'
                        : 'text-slate-500 hover:text-[#161B2E]'
                    }`}
                    title="重庆专版 V3.2：工业画册叙事风，聚焦重庆“33618”制造集群"
                  >
                    <Archive className="w-3 h-3 text-[#E66F33]" />
                    <span>重庆专版 V3.2</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setEdition('university')}
                    className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-[5px] text-[11px] font-semibold transition-all cursor-pointer ${
                      edition === 'university'
                        ? 'bg-[#FAF8F2] text-[#1B254A] shadow-2xs ring-1 ring-[#D5CEBF]'
                        : 'text-slate-500 hover:text-[#1B254A]'
                    }`}
                    title="雄安高校版 V1.1：学术白皮书暖纸专刊风，面向首批4所疏解高校校领导"
                  >
                    <GraduationCap className="w-3.5 h-3.5 text-[#2547BD]" />
                    <span>雄安高校版 V1.1</span>
                  </button>
                </div>
              </div>

              {/* Zone 2: Clean Chapter Jump Links */}
              <nav
                className="hidden xl:flex items-center gap-5 overflow-x-auto"
                aria-label="汇报章节导航"
              >
                {chapters.map((ch) => {
                  const isActive = currentSlide.chapterId === ch.id;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => jumpToSlideId(ch.startSlide)}
                      className={`whitespace-nowrap shrink-0 text-xs font-semibold py-1 border-b-2 transition-colors cursor-pointer ${
                        isActive
                          ? edition === 'chongqing'
                            ? 'text-[#C8531A] border-[#E66F33]'
                            : edition === 'university'
                              ? 'text-[#1B254A] border-[#1B254A]'
                              : 'text-[#2B50D8] border-[#2B50D8]'
                          : 'text-slate-500 border-transparent hover:text-[#1B2446]'
                      }`}
                    >
                      {ch.label}
                    </button>
                  );
                })}
              </nav>

              {/* Zone 3: Account Controls + Primary Export & Presentation CTAs */}
              <div className="shrink-0 whitespace-nowrap flex items-center gap-2">
                {isSuperAdmin && (
                  <button
                    type="button"
                    onClick={() => openAdminConsole('feedback', edition)}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded border border-[#C9D8FC] bg-[#EEF3FE] hover:bg-[#E1EAFF] text-[#3559E0] text-xs font-semibold transition-colors cursor-pointer"
                    title="超级管理员后台：查看各方案意见簿与管理授权账号"
                  >
                    <Shield className="w-3.5 h-3.5" />
                    <span>管理后台</span>
                    {pendingFeedbackCount > 0 && (
                      <span className="tabular-nums font-bold text-[#E66F33]">
                        ({pendingFeedbackCount})
                      </span>
                    )}
                  </button>
                )}
                {isAuthenticated && user && (
                  <button
                    type="button"
                    onClick={logout}
                    className="inline-flex items-center gap-1 px-2 py-1.5 rounded border border-[#E2E8F6] bg-white hover:bg-[#F7F9FE] text-slate-600 text-[11px] font-semibold transition-colors cursor-pointer"
                    title={`当前已登录：${user.name}（点击退出登录）`}
                  >
                    <span>{user.name}</span>
                    <LogOut className="w-3 h-3 text-slate-400" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleRequestDownload}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-[#E66F33]/40 bg-[#FFF8F4] hover:bg-[#FFEFE5] text-[#C8531A] text-xs font-semibold transition-colors cursor-pointer"
                  title="登录后导出无变形 16:9 PDF / PPTX (E)"
                >
                  <Download className="w-3.5 h-3.5 text-[#E66F33]" />
                  <span>下载 PPT / PDF</span>
                </button>
                <button
                  type="button"
                  onClick={toggleFullscreen}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded bg-[#3559E0] hover:bg-[#2A48B8] text-white text-xs font-semibold transition-colors cursor-pointer shadow-xs"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>开始演示</span>
                </button>
              </div>
            </header>
          )}

          {/* Main Workspace Body */}
          <div className="flex-1 min-h-0 flex overflow-hidden relative">
            {/* Collapsible Left Slide Outline Rail + Prominent Vertical-Midpoint Toggle Handle */}
            {!isFullscreen && (
              <div className="relative shrink-0 flex h-full z-20">
                <aside
                  className={`bg-white border-r border-[var(--ed-border)] flex flex-col overflow-hidden transition-[width] duration-200 ease-out ${
                    sidebarOpen
                      ? 'w-60 opacity-100'
                      : 'w-0 border-r-0 opacity-0 pointer-events-none'
                  }`}
                  aria-hidden={!sidebarOpen}
                >
                  <div className="w-60 shrink-0 h-full flex flex-col">
                    <div className="px-4 py-2.5 border-b border-[var(--ed-border)] flex items-center justify-between bg-[var(--ed-subtle)]">
                      <span className="text-[11px] font-bold text-[var(--ed-ink)] tracking-wider">
                        汇报目录（共 {totalSlides} 页）
                      </span>
                      <button
                        type="button"
                        onClick={() => setSidebarOpen(false)}
                        className="p-1 text-slate-400 hover:text-[#2B50D8] cursor-pointer"
                        title="收起左侧目录"
                      >
                        <PanelLeftClose className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="flex-1 overflow-y-auto py-2 px-2 space-y-1">
                      {slides.map((s, idx) => {
                        const active = idx === safeIndex;
                        return (
                          <button
                            key={s.id}
                            type="button"
                            onClick={() => setCurrentIndex(idx)}
                            className={`w-full text-left px-2.5 py-2 rounded-[5px] transition-colors cursor-pointer flex items-start gap-2.5 ${
                              active
                                ? edition === 'university'
                                  ? 'bg-[#F4F1E9] text-[#1B254A] border border-[#DFD9CD]'
                                  : edition === 'chongqing'
                                    ? 'bg-[#F4F5F7] text-[#161B2E] border border-[#DCDFE6] border-l-2 border-l-[#E66F33]'
                                    : 'bg-[#EEF3FE] text-[#1B2446] border border-[#C9D8FC]'
                                : 'text-[var(--ed-ink)] border border-transparent hover:bg-[var(--ed-subtle)]'
                            }`}
                          >
                            <span
                              className={`text-[11px] font-mono-num font-bold shrink-0 mt-0.5 ${
                                active ? 'text-[#E66F33]' : 'text-[#2B50D8]/75'
                              }`}
                            >
                              {String(s.displayNumber ?? s.id).padStart(2, '0')}
                            </span>
                            <div className="min-w-0 flex-1">
                              <div className="text-xs font-semibold truncate">{s.shortTitle}</div>
                              <div
                                className={`text-[10px] truncate mt-0.5 ${
                                  active
                                    ? edition === 'university'
                                      ? 'text-[#6B665D]'
                                      : 'text-[#2B50D8]'
                                    : 'text-slate-400'
                                }`}
                              >
                                {s.chapterLabel}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </aside>

                {/* Prominent Vertical Midpoint Collapse/Expand Handle */}
                <button
                  type="button"
                  onClick={() => setSidebarOpen((prev) => !prev)}
                  title={sidebarOpen ? '收起左侧汇报目录' : '展开左侧汇报目录'}
                  aria-label={sidebarOpen ? '收起左侧汇报目录' : '展开左侧汇报目录'}
                  aria-expanded={sidebarOpen}
                  className={`absolute top-1/2 -translate-y-1/2 left-full -ml-px z-30 group flex flex-col items-center justify-center gap-1.5 w-7 py-3.5 rounded-r-lg border border-l-0 shadow-md hover:shadow-lg transition-all cursor-pointer ${
                    sidebarOpen
                      ? 'bg-white border-[#C9D8FC] text-[#2B50D8] hover:bg-[#2B50D8] hover:text-white'
                      : 'bg-[#2B50D8] border-[#2B50D8] text-white hover:bg-[#1F3EB8]'
                  }`}
                >
                  {sidebarOpen ? (
                    <ChevronLeft className="w-4 h-4 stroke-[2.5] transition-transform group-hover:-translate-x-0.5" />
                  ) : (
                    <ChevronRight className="w-4 h-4 stroke-[2.5] transition-transform group-hover:translate-x-0.5" />
                  )}
                  <span className="text-[10px] font-bold leading-none [writing-mode:vertical-rl] tracking-widest">
                    {sidebarOpen ? '收起' : '目录'}
                  </span>
                </button>
              </div>
            )}

            {/* Center 16:9 Presentation Stage Container */}
            <div
              ref={stageRef}
              className={`flex-1 min-w-0 flex items-center justify-center relative overflow-hidden ${
                isFullscreen ? 'bg-[#101526] p-3' : 'py-4 pl-10 pr-4'
              }`}
            >
              <div className="flex items-center justify-center gap-3 shrink-0">
                {/* Floating Left Previous Slide Button (Workspace Mode) */}
                {!isFullscreen && (
                  <div className="relative group shrink-0">
                    <button
                      type="button"
                      onClick={goPrev}
                      disabled={!prevSlide}
                      aria-label="上一页"
                      title={
                        prevSlide
                          ? `上一页 (←)：P${String(prevSlide.displayNumber ?? prevSlide.id).padStart(2, '0')} ${prevSlide.shortTitle}`
                          : '已是第一页'
                      }
                      className="w-10 h-10 rounded-full bg-white/95 border border-[#C9D8FC] text-[#1B2446] hover:bg-[#2B50D8] hover:border-[#2B50D8] hover:text-white shadow-md hover:shadow-lg hover:scale-105 active:scale-95 transition-all flex items-center justify-center cursor-pointer disabled:opacity-25 disabled:pointer-events-none"
                    >
                      <ChevronLeft className="w-5 h-5 stroke-[2.25]" />
                    </button>
                    {prevSlide && (
                      <div className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-150 absolute left-0 top-full mt-2 z-30 whitespace-nowrap rounded-md bg-[#1B254A] text-white px-2.5 py-1.5 text-[11px] shadow-lg">
                        <span className="text-[#93B4FF] font-mono-num font-bold mr-1">
                          P{String(prevSlide.displayNumber ?? prevSlide.id).padStart(2, '0')}
                        </span>
                        <span>{prevSlide.shortTitle}</span>
                        <span className="ml-1.5 text-slate-300 text-[10px]">←</span>
                      </div>
                    )}
                  </div>
                )}

                <div
                  key={`${edition}-${currentSlide.id}`}
                  className="animate-slide-reveal relative shrink-0 shadow-md border border-[var(--ed-border)] rounded-[4px] overflow-hidden bg-white"
                  style={{
                    width: `${BASE_SLIDE_WIDTH * stageScale}px`,
                    height: `${BASE_SLIDE_HEIGHT * stageScale}px`,
                  }}
                >
                  <div
                    style={{
                      width: `${BASE_SLIDE_WIDTH}px`,
                      height: `${BASE_SLIDE_HEIGHT}px`,
                      transform: `scale(${stageScale})`,
                      transformOrigin: 'top left',
                    }}
                  >
                    <SlideRenderer slide={currentSlide} totalSlides={totalSlides} />
                  </div>
                </div>

                {/* Floating Right Next Slide Button (Workspace Mode) */}
                {!isFullscreen && (
                  <div className="relative group shrink-0">
                    <button
                      type="button"
                      onClick={goNext}
                      disabled={!nextSlide}
                      aria-label="下一页"
                      title={
                        nextSlide
                          ? `下一页 (→)：P${String(nextSlide.displayNumber ?? nextSlide.id).padStart(2, '0')} ${nextSlide.shortTitle}`
                          : '已是最后一页'
                      }
                      className="w-10 h-10 rounded-full bg-white/95 border border-[#C9D8FC] text-[#1B2446] hover:bg-[#2B50D8] hover:border-[#2B50D8] hover:text-white shadow-md hover:shadow-lg hover:scale-105 active:scale-95 transition-all flex items-center justify-center cursor-pointer disabled:opacity-25 disabled:pointer-events-none"
                    >
                      <ChevronRight className="w-5 h-5 stroke-[2.25]" />
                    </button>
                    {nextSlide && (
                      <div className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-150 absolute right-0 top-full mt-2 z-30 whitespace-nowrap rounded-md bg-[#1B254A] text-white px-2.5 py-1.5 text-[11px] shadow-lg">
                        <span className="text-[#FF9B6A] font-mono-num font-bold mr-1">
                          P{String(nextSlide.displayNumber ?? nextSlide.id).padStart(2, '0')}
                        </span>
                        <span>{nextSlide.shortTitle}</span>
                        <span className="ml-1.5 text-slate-300 text-[10px]">→</span>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Floating Fullscreen Side Prev/Next Edge Buttons */}
              {isFullscreen && (
                <>
                  <button
                    type="button"
                    onClick={goPrev}
                    disabled={!prevSlide}
                    aria-label="上一页"
                    className="fixed left-4 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-[#1B254A]/80 hover:bg-[#2B50D8] text-white border border-white/20 shadow-xl flex items-center justify-center opacity-20 hover:opacity-100 transition-all cursor-pointer disabled:opacity-0 disabled:pointer-events-none"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    disabled={!nextSlide}
                    aria-label="下一页"
                    className="fixed right-4 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-[#1B254A]/80 hover:bg-[#2B50D8] text-white border border-white/20 shadow-xl flex items-center justify-center opacity-20 hover:opacity-100 transition-all cursor-pointer disabled:opacity-0 disabled:pointer-events-none"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </>
              )}

              {/* Floating Fullscreen Minimal Control Bar */}
              {isFullscreen && (
                <div className="fixed bottom-4 left-1/2 -translate-x-1/2 bg-[#263175]/95 text-white px-4 py-2 rounded-md border border-white/20 shadow-xl flex items-center gap-4 opacity-25 hover:opacity-100 transition-opacity">
                  <button
                    type="button"
                    onClick={goPrev}
                    disabled={safeIndex === 0}
                    className="p-1 disabled:opacity-30 hover:text-[#FF9B6A] cursor-pointer"
                    aria-label="上一页"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="text-xs font-mono-num font-semibold">
                    {String(currentSlide.displayNumber ?? currentSlide.id).padStart(2, '0')} /{' '}
                    {String(totalSlides).padStart(2, '0')}
                  </span>
                  <button
                    type="button"
                    onClick={goNext}
                    disabled={safeIndex === totalSlides - 1}
                    className="p-1 disabled:opacity-30 hover:text-[#FF9B6A] cursor-pointer"
                    aria-label="下一页"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <span className="h-3.5 w-px bg-white/20" />
                  <button
                    type="button"
                    onClick={toggleFullscreen}
                    className="inline-flex items-center gap-1 text-xs text-[#C7D8FF] hover:text-white cursor-pointer"
                  >
                    <Minimize2 className="w-3.5 h-3.5" />
                    <span>退出全屏</span>
                  </button>
                </div>
              )}
            </div>

            {/* Right Docked Non-Blocking Feedback Collector Panel (review while flipping slides) */}
            {!isFullscreen && (
              <RevisionGuideDrawer
                open={revisionOpen && isAuthenticated}
                onClose={() => setRevisionOpen(false)}
                currentSlide={currentSlide}
                slides={slides}
                onPrevSlide={goPrev}
                onNextSlide={goNext}
                canGoPrev={safeIndex > 0}
                canGoNext={safeIndex < totalSlides - 1}
                onSelectSlideRef={jumpToSlideRef}
                onOpenAdminFeedback={() => openAdminConsole('feedback', edition)}
              />
            )}
          </div>

          {/* Collapsible Speaker Notes Panel */}
          {!isFullscreen && (
            <SpeakerNotesPanel
              open={notesOpen}
              onClose={() => setNotesOpen(false)}
              slide={currentSlide}
              noteValue={activeNote}
              onNoteChange={handleNoteChange}
              onResetNote={handleResetNote}
              isCustomized={customNotes[currentSlide.id] !== undefined}
            />
          )}

          {/* Bottom Workspace Toolbar */}
          {!isFullscreen && (
            <footer className="shrink-0 h-12 bg-white border-t border-[#E2E8F6] px-5 flex items-center justify-between gap-4">
              {/* Left: Sidebar Toggle & Slide Counter */}
              <div className="flex items-center gap-3">
                {!sidebarOpen && (
                  <button
                    type="button"
                    onClick={() => setSidebarOpen(true)}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-[#E2E8F6] text-xs text-slate-600 hover:text-[#3559E0] hover:border-[#3559E0]/50 cursor-pointer"
                  >
                    <PanelLeftOpen className="w-3.5 h-3.5" />
                    <span>目录</span>
                  </button>
                )}

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={goPrev}
                    disabled={safeIndex === 0}
                    className="p-1.5 rounded border border-[#E2E8F6] text-[#262E5C] hover:bg-[#F7F9FE] disabled:opacity-35 cursor-pointer"
                    aria-label="上一页"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="px-2.5 text-xs font-mono-num font-bold text-[#262E5C]">
                    {String(currentSlide.displayNumber ?? currentSlide.id).padStart(2, '0')} /{' '}
                    {String(totalSlides).padStart(2, '0')}
                  </span>
                  <button
                    type="button"
                    onClick={goNext}
                    disabled={safeIndex === totalSlides - 1}
                    className="p-1.5 rounded border border-[#E2E8F6] text-[#262E5C] hover:bg-[#F7F9FE] disabled:opacity-35 cursor-pointer"
                    aria-label="下一页"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Thin progress scrubber */}
                <div className="hidden md:flex items-center gap-1 ml-2">
                  {slides.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setCurrentIndex(idx)}
                      title={`P${String(s.displayNumber ?? s.id).padStart(2, '0')} ${s.shortTitle}`}
                      className={`h-1.5 rounded-full transition-all cursor-pointer ${
                        idx === safeIndex
                          ? 'w-5 bg-[#E66F33]'
                          : idx < safeIndex
                            ? 'w-2 bg-[#3559E0]/45'
                            : 'w-2 bg-[#DCE4F5] hover:bg-[#3559E0]/30'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Right: Presenter & Review Tools */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setOverviewOpen(true)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded border border-[#E2E8F6] text-xs font-medium text-[#262E5C] hover:border-[#3559E0] hover:text-[#3559E0] cursor-pointer"
                >
                  <Grid className="w-3.5 h-3.5" />
                  <span>总览 (G)</span>
                </button>

                <button
                  type="button"
                  onClick={() => setNotesOpen((prev) => !prev)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded border text-xs font-medium cursor-pointer transition-colors ${
                    notesOpen
                      ? 'bg-[#3559E0] text-white border-[#3559E0]'
                      : 'border-[#E2E8F6] text-[#262E5C] hover:border-[#3559E0] hover:text-[#3559E0]'
                  }`}
                >
                  <Mic className="w-3.5 h-3.5" />
                  <span>演讲备注 (N)</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setCurriculumTab('syllabus');
                    setCurriculumOpen(true);
                  }}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded border text-xs font-semibold cursor-pointer transition-colors ${
                    curriculumOpen
                      ? 'bg-[#3559E0] text-white border-[#3559E0]'
                      : 'border-[#3559E0]/30 bg-[#F7F9FE] text-[#3559E0] hover:bg-[#EEF3FE]'
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>课程总纲 (C)</span>
                </button>

                <button
                  type="button"
                  onClick={handleRequestFeedback}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded border text-xs font-semibold cursor-pointer transition-colors ${
                    revisionOpen && isAuthenticated
                      ? 'bg-[#E66F33] text-white border-[#E66F33]'
                      : 'border-[#E66F33]/35 bg-[#FFF8F4] text-[#C8531A] hover:bg-[#FFF0E6]'
                  }`}
                  title="打开/收起右侧边看边提修改意见栏 (R)"
                >
                  <ClipboardList
                    className={`w-3.5 h-3.5 ${
                      revisionOpen && isAuthenticated ? 'text-white' : 'text-[#E66F33]'
                    }`}
                  />
                  <span>修改指导 (R)</span>
                </button>

                <button
                  type="button"
                  onClick={handleRequestDownload}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded border text-xs font-semibold cursor-pointer transition-colors ${
                    exportOpen
                      ? 'bg-[#E66F33] text-white border-[#E66F33]'
                      : 'border-[#3559E0]/35 bg-[#EEF3FE] text-[#3559E0] hover:bg-[#E1EAFF]'
                  }`}
                  title="登录后导出 16:9 无变形 PDF 或 PowerPoint PPTX (E)"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>导出 PDF / PPT (E)</span>
                </button>

                <button
                  type="button"
                  onClick={() => setViewModeOverride('mobile')}
                  className="p-1.5 rounded border border-[#E2E8F6] text-slate-500 hover:border-[#3559E0] hover:text-[#3559E0] cursor-pointer"
                  title="体验手机端横屏预览与快捷提意见模式"
                >
                  <Smartphone className="w-3.5 h-3.5" />
                </button>

                <button
                  type="button"
                  onClick={toggleFullscreen}
                  className="p-1.5 rounded border border-[#E2E8F6] text-[#262E5C] hover:border-[#3559E0] hover:text-[#3559E0] cursor-pointer"
                  title="全屏演示 (F)"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </footer>
          )}

          {/* Desktop Modals */}

          <OverviewGridModal
            open={overviewOpen}
            onClose={() => setOverviewOpen(false)}
            currentSlideId={currentSlide.id}
            onSelectSlide={jumpToSlideId}
            slides={slides}
            chapters={chapters}
          />

          <CurriculumAppendixModal
            open={curriculumOpen}
            initialTab={curriculumTab}
            onClose={() => setCurriculumOpen(false)}
          />

          <ExportDeckModal
            open={exportOpen && isAuthenticated}
            onClose={() => setExportOpen(false)}
            currentSlide={currentSlide}
            slides={slides}
            customNotes={customNotes}
            onRequireReauth={() => {
              setExportOpen(false);
              requestAuth('download', () => setExportOpen(true));
            }}
            onOpenAdmin={() => openAdminConsole('accounts', 'all')}
          />
        </div>
      )}

      {/* Shared Modals Available in Both Desktop & Mobile Views */}
      <AuthGateModal
        open={authOpen}
        onClose={() => {
          setAuthOpen(false);
          pendingAuthCallbackRef.current = null;
        }}
        onSuccess={() => {
          setAuthOpen(false);
          const cb = pendingAuthCallbackRef.current;
          pendingAuthCallbackRef.current = null;
          if (cb) cb();
        }}
        purpose={authPurpose}
      />

      <AdminAccountModal
        open={adminOpen}
        onClose={() => setAdminOpen(false)}
        initialTab={adminInitialTab}
        initialEditionFilter={adminInitialEdition}
      />

      {/* Landscape 16:9 Print / PDF Export Container (rendered only after authorized login) */}
      {isAuthenticated && (
        <div className="print-deck">
          {slides.map((s) => (
            <div key={`${edition}-${s.id}`} className="print-slide-page">
              <SlideRenderer slide={s} totalSlides={totalSlides} />
            </div>
          ))}
        </div>
      )}
    </DeckEditionProvider>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <FeedbackProvider>
        <AppWorkspace />
      </FeedbackProvider>
    </AuthProvider>
  );
}
