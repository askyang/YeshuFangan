import React, { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Download,
  FilePenLine,
  FileText,
  Layers,
  Loader2,
  Lock,
  LogOut,
  Printer,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { SLIDES, type SlideMeta } from '../data/deckData';
import { useDeckEdition } from '../context/DeckEditionContext';
import { useAuth } from '../context/AuthContext';
import { EDITION_META } from '../data/editionAdapter';
import { SlideRenderer } from './SlideRenderer';
import {
  buildAndDownloadEditablePptx,
  buildAndDownloadPdf,
  buildAndDownloadPptx,
  captureSlideElement,
  EXPORT_BASE_HEIGHT,
  EXPORT_BASE_WIDTH,
  formatFileSize,
  waitForSlideAssets,
  type ExportFormat,
  type ExportProgress,
  type ExportQuality,
  type ExportResult,
  type SlideCaptureResult,
} from '../utils/deckExporter';
import {
  extractEditableSlideBundle,
  type EditableSlideBundle,
} from '../utils/editablePptxExtractor';

interface ExportDeckModalProps {
  open: boolean;
  onClose: () => void;
  currentSlide: SlideMeta;
  slides?: SlideMeta[];
  customNotes: Record<number, string>;
  onRequireReauth?: () => void;
  onOpenAdmin?: () => void;
}

type ExportScope = 'all' | 'current';

interface FlatCaptureCache {
  key: string;
  captures: SlideCaptureResult[];
}

interface EditableBundleCache {
  key: string;
  bundles: EditableSlideBundle[];
}

export const ExportDeckModal: React.FC<ExportDeckModalProps> = ({
  open,
  onClose,
  currentSlide,
  slides = SLIDES,
  customNotes,
  onRequireReauth,
  onOpenAdmin,
}) => {
  const { edition, isXiongan, isUniversity } = useDeckEdition();
  const { user, isSuperAdmin, verifyDownload, logout } = useAuth();
  const editionMeta = EDITION_META[edition];
  const [scope, setScope] = useState<ExportScope>('all');
  const [quality, setQuality] = useState<ExportQuality>('hd');
  const [includeNotes, setIncludeNotes] = useState<boolean>(true);
  const [exportingFormat, setExportingFormat] = useState<ExportFormat | null>(null);
  const [progress, setProgress] = useState<ExportProgress | null>(null);
  const [lastResult, setLastResult] = useState<ExportResult | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [renderingItem, setRenderingItem] = useState<{ slide: SlideMeta; seq: number } | null>(
    null
  );
  const [cachedFlatKey, setCachedFlatKey] = useState<string | null>(null);
  const [cachedEditableKey, setCachedEditableKey] = useState<string | null>(null);

  const stageRef = useRef<HTMLDivElement>(null);
  const commitResolverRef = useRef<(() => void) | null>(null);
  const cancelFlagRef = useRef<boolean>(false);
  const seqRef = useRef<number>(0);
  const flatCacheRef = useRef<FlatCaptureCache | null>(null);
  const editableCacheRef = useRef<EditableBundleCache | null>(null);

  useEffect(() => {
    if (renderingItem && commitResolverRef.current) {
      const resolve = commitResolverRef.current;
      commitResolverRef.current = null;
      resolve();
    }
  }, [renderingItem]);

  useEffect(() => {
    if (!open) {
      cancelFlagRef.current = true;
      setRenderingItem(null);
      setExportingFormat(null);
      setProgress(null);
      setErrorMsg(null);
      flatCacheRef.current = null;
      editableCacheRef.current = null;
      setCachedFlatKey(null);
      setCachedEditableKey(null);
    } else {
      cancelFlagRef.current = false;
      setLastResult(null);
      setErrorMsg(null);
    }
  }, [open]);

  if (!open) return null;

  const targetSlides = scope === 'all' ? slides : [currentSlide];
  const currentBatchKey = `${edition}:${scope}:${quality}:${scope === 'current' ? currentSlide.id : 'all'}`;
  const isFlatCacheWarm = cachedFlatKey === currentBatchKey && flatCacheRef.current !== null;
  const isEditableCacheWarm =
    cachedEditableKey === currentBatchKey && editableCacheRef.current !== null;

  const getSlideSpeakerNote = (slide: SlideMeta): string => {
    if (!includeNotes) return '';
    return customNotes[slide.id] !== undefined ? customNotes[slide.id] : slide.speakerNotes;
  };

  const renderSlideToStage = (slide: SlideMeta): Promise<void> => {
    return new Promise<void>((resolve) => {
      commitResolverRef.current = resolve;
      seqRef.current += 1;
      setRenderingItem({ slide, seq: seqRef.current });
    });
  };

  const ensureDownloadAuthorized = async (): Promise<boolean> => {
    try {
      const ok = await verifyDownload();
      if (!ok) {
        onClose();
        onRequireReauth?.();
        return false;
      }
      return true;
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : '登录状态已失效，请重新登录。');
      onClose();
      onRequireReauth?.();
      return false;
    }
  };

  const handleExportEditablePptx = async () => {
    if (exportingFormat) return;
    if (!(await ensureDownloadAuthorized())) return;
    cancelFlagRef.current = false;
    setExportingFormat('pptx-editable');
    setErrorMsg(null);
    setLastResult(null);

    try {
      let bundles: EditableSlideBundle[];

      if (editableCacheRef.current && editableCacheRef.current.key === currentBatchKey) {
        bundles = editableCacheRef.current.bundles.map((b) => ({
          ...b,
          speakerNote: getSlideSpeakerNote(b.slide),
        }));
      } else {
        bundles = [];
        let accTextBoxes = 0;
        let accImages = 0;

        for (let i = 0; i < targetSlides.length; i += 1) {
          if (cancelFlagRef.current) {
            setExportingFormat(null);
            setProgress(null);
            setRenderingItem(null);
            return;
          }

          const slide = targetSlides[i];
          setProgress({
            phase: 'rendering',
            current: i + 1,
            total: targetSlides.length,
            slideId: slide.id,
            slideTitle: slide.shortTitle,
            previewUrl: bundles[bundles.length - 1]?.backgroundDataUrl,
            statsLabel:
              accTextBoxes > 0
                ? `已拆解 ${accTextBoxes} 个可编辑文本框 · ${accImages} 张独立图片`
                : '正在测量排版坐标并拆解文字、图片与背景层...',
          });

          await renderSlideToStage(slide);

          const node = stageRef.current;
          if (!node) {
            throw new Error('导出画布未就绪，请重试。');
          }

          await waitForSlideAssets(node);

          if (cancelFlagRef.current) {
            setExportingFormat(null);
            setProgress(null);
            setRenderingItem(null);
            return;
          }

          const isDarkCover = slide.id === 1 || slide.id === slides.length;
          const bundle = await extractEditableSlideBundle(
            node,
            slide,
            quality,
            isDarkCover,
            getSlideSpeakerNote(slide)
          );

          accTextBoxes += bundle.textBoxes.length;
          accImages += bundle.images.length;
          bundles.push(bundle);

          setProgress({
            phase: 'rendering',
            current: i + 1,
            total: targetSlides.length,
            slideId: slide.id,
            slideTitle: slide.shortTitle,
            previewUrl: bundle.backgroundDataUrl,
            statsLabel: `已拆解 ${accTextBoxes} 个可编辑文本框 · ${accImages} 张独立图片`,
          });
        }

        editableCacheRef.current = { key: currentBatchKey, bundles };
        setCachedEditableKey(currentBatchKey);
        setRenderingItem(null);
      }

      if (cancelFlagRef.current) {
        setExportingFormat(null);
        setProgress(null);
        return;
      }

      setProgress({
        phase: 'packaging',
        current: targetSlides.length,
        total: targetSlides.length,
        previewUrl: bundles[bundles.length - 1]?.backgroundDataUrl,
        statsLabel: '正在写入 PowerPoint 原生文本框、独立图片与备注层...',
      });

      const singleSlideId = scope === 'current' ? currentSlide.id : undefined;
      const result = await buildAndDownloadEditablePptx(bundles, quality, edition, singleSlideId);

      setLastResult(result);
      setProgress({
        phase: 'done',
        current: targetSlides.length,
        total: targetSlides.length,
        previewUrl: bundles[bundles.length - 1]?.backgroundDataUrl,
      });
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : '生成可编辑 PPTX 失败，请重试或改用纯图锁版 PPTX。';
      setErrorMsg(msg);
      setRenderingItem(null);
    } finally {
      setExportingFormat(null);
    }
  };

  const handleExportFlat = async (format: 'pdf' | 'pptx-flat') => {
    if (exportingFormat) return;
    if (!(await ensureDownloadAuthorized())) return;
    cancelFlagRef.current = false;
    setExportingFormat(format);
    setErrorMsg(null);
    setLastResult(null);

    try {
      let captures: SlideCaptureResult[];

      if (flatCacheRef.current && flatCacheRef.current.key === currentBatchKey) {
        captures = flatCacheRef.current.captures.map((item) => ({
          ...item,
          speakerNote: getSlideSpeakerNote(item.slide),
        }));
      } else {
        captures = [];
        for (let i = 0; i < targetSlides.length; i += 1) {
          if (cancelFlagRef.current) {
            setExportingFormat(null);
            setProgress(null);
            setRenderingItem(null);
            return;
          }

          const slide = targetSlides[i];
          setProgress({
            phase: 'rendering',
            current: i + 1,
            total: targetSlides.length,
            slideId: slide.id,
            slideTitle: slide.shortTitle,
            previewUrl: captures[captures.length - 1]?.dataUrl,
            statsLabel: '按 1280×720 原比例高清渲染，自动隐藏网页交互按钮',
          });

          await renderSlideToStage(slide);

          const node = stageRef.current;
          if (!node) {
            throw new Error('导出画布未就绪，请重试。');
          }

          await waitForSlideAssets(node);

          if (cancelFlagRef.current) {
            setExportingFormat(null);
            setProgress(null);
            setRenderingItem(null);
            return;
          }

          const isDarkCover = slide.id === 1 || slide.id === slides.length;
          const dataUrl = await captureSlideElement(node, quality, isDarkCover);

          captures.push({
            slide,
            dataUrl,
            speakerNote: getSlideSpeakerNote(slide),
          });

          setProgress({
            phase: 'rendering',
            current: i + 1,
            total: targetSlides.length,
            slideId: slide.id,
            slideTitle: slide.shortTitle,
            previewUrl: dataUrl,
            statsLabel: '按 1280×720 原比例高清渲染，自动隐藏网页交互按钮',
          });
        }

        flatCacheRef.current = { key: currentBatchKey, captures };
        setCachedFlatKey(currentBatchKey);
        setRenderingItem(null);
      }

      if (cancelFlagRef.current) {
        setExportingFormat(null);
        setProgress(null);
        return;
      }

      setProgress({
        phase: 'packaging',
        current: targetSlides.length,
        total: targetSlides.length,
        previewUrl: captures[captures.length - 1]?.dataUrl,
      });

      const singleSlideId = scope === 'current' ? currentSlide.id : undefined;
      const result =
        format === 'pdf'
          ? await buildAndDownloadPdf(captures, quality, edition, singleSlideId)
          : await buildAndDownloadPptx(captures, slides.length, quality, edition, singleSlideId);

      setLastResult(result);
      setProgress({
        phase: 'done',
        current: targetSlides.length,
        total: targetSlides.length,
        previewUrl: captures[captures.length - 1]?.dataUrl,
      });
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : '导出过程中发生异常，请重试或改用浏览器原生打印。';
      setErrorMsg(msg);
      setRenderingItem(null);
    } finally {
      setExportingFormat(null);
    }
  };

  const handleCancel = () => {
    cancelFlagRef.current = true;
    setExportingFormat(null);
    setProgress(null);
    setRenderingItem(null);
  };

  const handleBrowserPrint = async () => {
    if (!(await ensureDownloadAuthorized())) return;
    onClose();
    window.setTimeout(() => {
      window.print();
    }, 150);
  };

  const pct =
    progress && progress.total > 0
      ? Math.min(100, Math.round((progress.current / progress.total) * 100))
      : 0;

  const scopeLabel =
    scope === 'all' ? `${slides.length} 页` : `P${String(currentSlide.id).padStart(2, '0')} 单页`;

  return (
    <>
      <div
        className="fixed inset-0 z-50 bg-[#1B2246]/55 backdrop-blur-[2px] flex items-center justify-center p-4"
        role="dialog"
        aria-modal="true"
        aria-label="导出可编辑 PPT 与 PDF"
      >
        <div className="bg-white rounded-xl border border-[#DCE4F5] shadow-2xl w-full max-w-[720px] overflow-hidden flex flex-col">
          {/* Top Gradient Accent */}
          <div className="h-1 w-full bg-digitwin-gradient" />

          {/* Modal Header */}
          <div className="px-6 py-4 border-b border-[#E2E8F6] flex items-center justify-between gap-4 bg-[#F7F9FE]">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-base font-bold text-[#262E5C]">
                  导出 16:9 汇报文档（可编辑 PPTX / 高清 PDF）
                </h3>
                <span
                  className={`text-[10.5px] font-bold px-2 py-0.5 rounded border ${
                    isUniversity
                      ? 'text-[#5B48D9] bg-[#F3F0FF] border-[#D3C9FA]'
                      : isXiongan
                        ? 'text-[#3559E0] bg-[#EEF3FE] border-[#C9D8FC]'
                        : 'text-[#C8531A] bg-[#FFF8F4] border-[#F4CBB5]'
                  }`}
                >
                  当前版本：{editionMeta.name}
                </span>
                {user && (
                  <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold px-2 py-0.5 rounded border border-emerald-200 bg-emerald-50 text-emerald-700">
                    <ShieldCheck className="w-3 h-3" />
                    已授权：{user.name}
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                基于 1280×720 浏览器实测坐标自动分层拆解：可编辑原生文字 + 独立照片 + 锁定底板（支持分别导出雄安标准版、重庆专版与雄安高校版）
              </p>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              {isSuperAdmin && onOpenAdmin && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenAdmin();
                  }}
                  disabled={Boolean(exportingFormat)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#C9D8FC] bg-white hover:bg-[#EEF3FE] text-[11px] font-semibold text-[#3559E0] cursor-pointer disabled:opacity-40"
                >
                  <Users className="w-3.5 h-3.5" />
                  <span>账号管理</span>
                </button>
              )}
              {user && (
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    onClose();
                  }}
                  disabled={Boolean(exportingFormat)}
                  className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-[11px] font-semibold text-slate-600 cursor-pointer disabled:opacity-40"
                  title="退出当前下载授权账号"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>退出</span>
                </button>
              )}
              <button
                type="button"
                onClick={exportingFormat ? undefined : onClose}
                disabled={Boolean(exportingFormat)}
                className="p-1.5 rounded text-slate-400 hover:text-[#262E5C] hover:bg-white disabled:opacity-35 cursor-pointer"
                aria-label="关闭导出窗口"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Modal Body */}
          <div className="p-6 space-y-4">
            {/* Two Primary Export Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Editable PPTX Card (Hero Recommended) */}
              <div className="rounded-lg border-2 border-[#E66F33]/55 bg-[#FFF9F6] p-4 flex flex-col justify-between gap-3.5 shadow-2xs">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div className="w-9 h-9 rounded-lg bg-[#E66F33]/15 text-[#E66F33] flex items-center justify-center">
                      <FilePenLine className="w-5 h-5" />
                    </div>
                    <span className="text-[10.5px] font-bold text-[#C8531A] bg-white border border-[#F4CBB5] px-2 py-0.5 rounded">
                      推荐 · 可改字不变形
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-[#262E5C]">
                    可编辑 16:9 PowerPoint (.pptx)
                  </h4>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    所有标题、正文、数据、表格与架构图文字均转为原生可编辑文本框，照片与 Logo 独立可替换，卡片网格锁定为背景底板，兼顾自由修改与精准排版。
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-1.5 text-[10.5px] text-[#9A4015] font-medium">
                    <span className="inline-flex items-center gap-1 bg-white/90 border border-[#F4CBB5] px-1.5 py-0.5 rounded">
                      <Layers className="w-3 h-3 text-[#E66F33]" />
                      背景/图片/文字三层分离
                    </span>
                    <span className="bg-white/90 border border-[#F4CBB5] px-1.5 py-0.5 rounded">
                      0边距微软雅黑防折行
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleExportEditablePptx}
                  disabled={Boolean(exportingFormat)}
                  className="w-full py-2.5 px-3.5 rounded-md bg-[#E66F33] hover:bg-[#CF5C22] disabled:opacity-50 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow-xs"
                >
                  {exportingFormat === 'pptx-editable' ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>正在拆解生成可编辑 PPTX...</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-3.5 h-3.5" />
                      <span>下载 {scopeLabel} 可编辑 PPTX</span>
                    </>
                  )}
                </button>
              </div>

              {/* PDF Card */}
              <div className="rounded-lg border border-[#D4E0FA] bg-[#F8FAFF] p-4 flex flex-col justify-between gap-3.5">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div className="w-9 h-9 rounded-lg bg-[#3559E0]/10 text-[#3559E0] flex items-center justify-center">
                      <FileText className="w-5 h-5" />
                    </div>
                    <span className="text-[10.5px] font-semibold text-[#3559E0] bg-white border border-[#C9D8FC] px-2 py-0.5 rounded">
                      原样直出 · 审阅分享
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-[#262E5C]">16:9 高清 PDF 汇报版</h4>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    标准宽屏 13.33×7.5 英寸满幅直出，无需配置打印边距，适合发给领导在微信、平板或投影端直接审阅。
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-1.5 text-[10.5px] text-[#3559E0] font-medium">
                    <span className="bg-white/90 border border-[#D4E0FA] px-1.5 py-0.5 rounded">
                      100% 像素还原
                    </span>
                    <span className="bg-white/90 border border-[#D4E0FA] px-1.5 py-0.5 rounded">
                      无弹窗直接下载
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleExportFlat('pdf')}
                  disabled={Boolean(exportingFormat)}
                  className="w-full py-2.5 px-3.5 rounded-md bg-[#3559E0] hover:bg-[#2A48B8] disabled:opacity-50 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow-xs"
                >
                  {exportingFormat === 'pdf' ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>正在生成 PDF...</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-3.5 h-3.5" />
                      <span>导出 {scopeLabel} 高清 PDF</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Settings Strip */}
            <div className="rounded-lg border border-[#E2E8F6] bg-[#F7F9FE] p-3.5 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Scope Selector */}
                <div>
                  <div className="text-[11px] font-semibold text-slate-500 mb-1.5">导出范围</div>
                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      disabled={Boolean(exportingFormat)}
                      onClick={() => setScope('all')}
                      className={`py-1.5 px-2.5 rounded text-xs font-semibold border transition-colors cursor-pointer ${
                        scope === 'all'
                          ? 'bg-white border-[#3559E0] text-[#3559E0] shadow-2xs'
                          : 'bg-transparent border-[#E2E8F6] text-slate-600 hover:bg-white'
                      }`}
                    >
                      全部 {slides.length} 页
                    </button>
                    <button
                      type="button"
                      disabled={Boolean(exportingFormat)}
                      onClick={() => setScope('current')}
                      className={`py-1.5 px-2.5 rounded text-xs font-semibold border transition-colors cursor-pointer ${
                        scope === 'current'
                          ? 'bg-white border-[#3559E0] text-[#3559E0] shadow-2xs'
                          : 'bg-transparent border-[#E2E8F6] text-slate-600 hover:bg-white'
                      }`}
                    >
                      仅当前页 P{String(currentSlide.id).padStart(2, '0')}
                    </button>
                  </div>
                </div>

                {/* Quality Selector */}
                <div>
                  <div className="text-[11px] font-semibold text-slate-500 mb-1.5">
                    底板与图片清晰度
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      disabled={Boolean(exportingFormat)}
                      onClick={() => setQuality('hd')}
                      className={`py-1.5 px-2.5 rounded text-xs font-semibold border transition-colors cursor-pointer ${
                        quality === 'hd'
                          ? 'bg-white border-[#3559E0] text-[#3559E0] shadow-2xs'
                          : 'bg-transparent border-[#E2E8F6] text-slate-600 hover:bg-white'
                      }`}
                    >
                      2K 超清 (2560×1440)
                    </button>
                    <button
                      type="button"
                      disabled={Boolean(exportingFormat)}
                      onClick={() => setQuality('standard')}
                      className={`py-1.5 px-2.5 rounded text-xs font-semibold border transition-colors cursor-pointer ${
                        quality === 'standard'
                          ? 'bg-white border-[#3559E0] text-[#3559E0] shadow-2xs'
                          : 'bg-transparent border-[#E2E8F6] text-slate-600 hover:bg-white'
                      }`}
                    >
                      1080P 轻享版
                    </button>
                  </div>
                </div>
              </div>

              {/* PPTX Speaker Notes Toggle */}
              <div className="pt-2 border-t border-[#E2E8F6] flex flex-wrap items-center justify-between gap-2">
                <label className="inline-flex items-center gap-2 text-xs text-[#262E5C] font-medium cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={includeNotes}
                    disabled={Boolean(exportingFormat)}
                    onChange={(e) => setIncludeNotes(e.target.checked)}
                    className="rounded border-[#C9D8FC] text-[#3559E0] focus:ring-[#3559E0]"
                  />
                  <span>PPTX 自动写入每页演讲者备注（含您的自定义修改）</span>
                </label>

                <span className="inline-flex items-center gap-1 text-[11px] text-emerald-700 font-medium">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>纯本地生成 · 不上传任何数据</span>
                </span>
              </div>
            </div>

            {/* Live Progress Area */}
            {exportingFormat && progress && (
              <div className="rounded-lg border border-[#C9D8FC] bg-[#EEF3FE]/65 p-4 flex items-center gap-4">
                {progress.previewUrl ? (
                  <img
                    src={progress.previewUrl}
                    alt="当前渲染预览"
                    className="w-28 h-[63px] rounded border border-[#C9D8FC] object-cover shrink-0 bg-white shadow-2xs"
                  />
                ) : (
                  <div className="w-28 h-[63px] rounded border border-[#C9D8FC] bg-white shrink-0 flex items-center justify-center text-[#3559E0]">
                    <Loader2 className="w-5 h-5 animate-spin" />
                  </div>
                )}

                <div className="min-w-0 flex-1 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#262E5C] truncate">
                      {progress.phase === 'packaging'
                        ? exportingFormat === 'pptx-editable'
                          ? '正在封装可编辑 PPTX 文件...'
                          : `正在封装 ${exportingFormat === 'pdf' ? 'PDF' : '锁版 PPTX'} 文件...`
                        : `正在处理第 ${progress.current} / ${progress.total} 页：P${String(progress.slideId ?? 1).padStart(2, '0')} ${progress.slideTitle ?? ''}`}
                    </span>
                    <span className="text-xs font-mono-num font-bold text-[#3559E0] shrink-0">
                      {pct}%
                    </span>
                  </div>
                  <div className="w-full h-2 bg-white rounded-full overflow-hidden border border-[#D4E0FA]">
                    <div
                      className="h-full bg-digitwin-gradient transition-all duration-200"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] text-slate-500 truncate">
                      {progress.statsLabel || '保持 1280×720 锁定比例'}
                    </span>
                    <button
                      type="button"
                      onClick={handleCancel}
                      className="text-[11px] font-semibold text-slate-500 hover:text-rose-600 cursor-pointer shrink-0"
                    >
                      取消导出
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Success Confirmation Banner */}
            {lastResult && !exportingFormat && (
              <div className="rounded-lg border border-emerald-200 bg-emerald-50/80 px-4 py-3 flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-bold text-emerald-900">
                    已生成并开始下载（{lastResult.pageCount} 页 · {formatFileSize(lastResult.sizeBytes)}）
                    {lastResult.format === 'pptx-editable' && lastResult.textBoxCount !== undefined && (
                      <span className="ml-1.5 font-semibold text-[#C8531A]">
                        · 含 {lastResult.textBoxCount} 个可编辑文本框 + {lastResult.imageCount ?? 0} 张独立图片
                      </span>
                    )}
                  </div>
                  <div className="text-[11px] text-emerald-800/90 truncate mt-0.5">
                    文件名：{lastResult.filename}
                  </div>
                  {lastResult.format === 'pptx-editable' && (
                    <div className="text-[11px] text-slate-600 mt-1">
                      在 PowerPoint / WPS 中点击任意文字即可修改，点击照片可拖拽或右键「更改图片」，背景卡片已锁定防误触。
                    </div>
                  )}
                  {(isFlatCacheWarm && lastResult.format === 'pdf') && (
                    <div className="inline-flex items-center gap-1 text-[11px] text-[#3559E0] font-medium mt-1">
                      <Sparkles className="w-3 h-3" />
                      <span>高清整页画帧已缓存，此时点击下方「纯图锁版 PPTX」可秒级导出</span>
                    </div>
                  )}
                  {isEditableCacheWarm && lastResult.format === 'pptx-editable' && (
                    <div className="inline-flex items-center gap-1 text-[11px] text-[#3559E0] font-medium mt-1">
                      <Sparkles className="w-3 h-3" />
                      <span>三层拆解数据已缓存，若修改备注开关后再次下载可秒级出片</span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Error Banner */}
            {errorMsg && (
              <div className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-xs text-rose-700">
                导出失败：{errorMsg}
              </div>
            )}
          </div>

          {/* Modal Footer with Secondary Fallback Modes */}
          <div className="px-6 py-3 bg-[#F7F9FE] border-t border-[#E2E8F6] flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                disabled={Boolean(exportingFormat)}
                onClick={() => handleExportFlat('pptx-flat')}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-[#3559E0] disabled:opacity-40 cursor-pointer"
                title="整页高清图像封装为 PPTX，零字体依赖，适合陌生会场电脑防错位备份"
              >
                <Lock className="w-3.5 h-3.5 text-slate-400" />
                <span>备用：纯图锁版 PPTX</span>
              </button>

              <button
                type="button"
                disabled={Boolean(exportingFormat)}
                onClick={handleBrowserPrint}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-[#3559E0] disabled:opacity-40 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5 text-slate-400" />
                <span>浏览器原生打印（矢量 PDF）</span>
              </button>
            </div>

            <button
              type="button"
              disabled={Boolean(exportingFormat)}
              onClick={onClose}
              className="px-3.5 py-1.5 rounded border border-[#D4E0FA] bg-white hover:bg-[#EEF3FE] text-xs font-semibold text-[#262E5C] disabled:opacity-40 cursor-pointer"
            >
              关闭
            </button>
          </div>
        </div>
      </div>

      {/* Off-screen pixel-locked 1280x720 capture stage (mounted only while rendering a slide) */}
      {renderingItem && (
        <div
          aria-hidden="true"
          style={{
            position: 'fixed',
            left: '-12000px',
            top: 0,
            width: `${EXPORT_BASE_WIDTH}px`,
            height: `${EXPORT_BASE_HEIGHT}px`,
            overflow: 'hidden',
            pointerEvents: 'none',
            zIndex: -1,
          }}
        >
          <div
            ref={stageRef}
            key={renderingItem.seq}
            className="exporting-slide"
            style={{
              width: `${EXPORT_BASE_WIDTH}px`,
              height: `${EXPORT_BASE_HEIGHT}px`,
              overflow: 'hidden',
            }}
          >
            <SlideRenderer slide={renderingItem.slide} totalSlides={slides.length} />
          </div>
        </div>
      )}
    </>
  );
};
