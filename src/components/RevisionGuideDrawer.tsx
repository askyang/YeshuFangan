import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookMarked,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardPaste,
  Copy,
  Download,
  FileSpreadsheet,
  FileText,
  Loader2,
  Plus,
  Send,
  Shield,
  Trash2,
  X,
} from 'lucide-react';
import type { SlideMeta } from '../data/deckData';
import { useDeckEdition } from '../context/DeckEditionContext';
import { EDITION_META } from '../data/editionAdapter';
import { useAuth } from '../context/AuthContext';
import {
  parseSlidePrefixFromLine,
  STATUS_LABEL,
  useFeedback,
  type FeedbackDraftItem,
} from '../context/FeedbackContext';

interface RevisionGuideDrawerProps {
  open: boolean;
  onClose: () => void;
  currentSlide: SlideMeta;
  slides: SlideMeta[];
  onPrevSlide?: () => void;
  onNextSlide?: () => void;
  canGoPrev?: boolean;
  canGoNext?: boolean;
  onSelectSlideRef?: (slideRef: string) => void;
  onOpenAdminFeedback?: () => void;
}

function makeEmptyRow(slideRef: string, slideTitle: string): FeedbackDraftItem {
  return {
    localId: `row-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
    slideRef,
    slideTitle,
    content: '',
  };
}

export const RevisionGuideDrawer: React.FC<RevisionGuideDrawerProps> = ({
  open,
  onClose,
  currentSlide,
  slides,
  onPrevSlide,
  onNextSlide,
  canGoPrev = false,
  canGoNext = false,
  onSelectSlideRef,
  onOpenAdminFeedback,
}) => {
  const { edition } = useDeckEdition();
  const { user, isSuperAdmin } = useAuth();
  const {
    entries,
    projectRecordCount,
    unsyncedLocalCount,
    draftsByEdition,
    setEditionDrafts,
    submitFeedbackBatch,
    deleteFeedbackEntry,
    downloadFeedbackCsv,
    formatFeedbackText,
  } = useFeedback();

  const currentSlideRef = `P${String(currentSlide.displayNumber ?? currentSlide.id).padStart(2, '0')}`;
  const slideOptions = useMemo(() => {
    const mapped = slides.map((s) => {
      const ref = `P${String(s.displayNumber ?? s.id).padStart(2, '0')}`;
      return { ref, title: s.shortTitle };
    });
    return [{ ref: '全案', title: '整套方案统筹建议' }, ...mapped];
  }, [slides]);

  const slideTitleByRef = useMemo(() => {
    const map = new Map<string, string>();
    for (const opt of slideOptions) {
      map.set(opt.ref, opt.title);
    }
    return map;
  }, [slideOptions]);

  const savedDrafts = draftsByEdition[edition] ?? [];

  // Keep at least 3 numbered rows ready for effortless typing
  const [rows, setRows] = useState<FeedbackDraftItem[]>(() =>
    savedDrafts.length > 0
      ? savedDrafts
      : [
          makeEmptyRow(currentSlideRef, currentSlide.shortTitle),
          makeEmptyRow(currentSlideRef, currentSlide.shortTitle),
          makeEmptyRow(currentSlideRef, currentSlide.shortTitle),
        ]
  );

  const [pasteMode, setPasteMode] = useState(false);
  const [pasteText, setPasteText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedbackNotice, setFeedbackNotice] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copiedMine, setCopiedMine] = useState(false);

  const inputRefs = useRef<Record<string, HTMLInputElement | null>>({});
  // Track rows whose slideRef was explicitly chosen by the user so auto-sync respects manual overrides
  const manualSlideRefIdsRef = useRef<Set<string>>(new Set());

  // Sync rows when switching edition or opening drawer
  useEffect(() => {
    if (!open) return;
    setErrorMsg(null);
    setFeedbackNotice(null);
    manualSlideRefIdsRef.current.clear();
    const persisted = draftsByEdition[edition] ?? [];
    if (persisted.length > 0) {
      const hasEmpty = persisted.some((r) => r.content.trim().length === 0);
      setRows(
        hasEmpty
          ? persisted
          : [...persisted, makeEmptyRow(currentSlideRef, currentSlide.shortTitle)]
      );
    } else {
      setRows([
        makeEmptyRow(currentSlideRef, currentSlide.shortTitle),
        makeEmptyRow(currentSlideRef, currentSlide.shortTitle),
        makeEmptyRow(currentSlideRef, currentSlide.shortTitle),
      ]);
    }
  }, [open, edition]); // eslint-disable-line react-hooks/exhaustive-deps

  // Auto-locate slide dropdown to the current slide whenever the user flips pages while reviewing
  useEffect(() => {
    if (!open) return;
    setRows((prev) => {
      let changed = false;
      let hasUnlockedEmpty = false;

      const updated = prev.map((row) => {
        const isEmpty = row.content.trim().length === 0;
        const isManual = manualSlideRefIdsRef.current.has(row.localId);
        if (isEmpty && !isManual) {
          hasUnlockedEmpty = true;
          if (row.slideRef !== currentSlideRef || row.slideTitle !== currentSlide.shortTitle) {
            changed = true;
            return {
              ...row,
              slideRef: currentSlideRef,
              slideTitle: currentSlide.shortTitle,
            };
          }
        }
        return row;
      });

      // If all rows already have content (or manual overrides), append one fresh row bound to the new slide
      if (!hasUnlockedEmpty) {
        return [...updated, makeEmptyRow(currentSlideRef, currentSlide.shortTitle)];
      }

      return changed ? updated : prev;
    });
  }, [open, currentSlideRef, currentSlide.shortTitle]);

  // Persist non-empty draft rows cleanly to context
  const updateRows = (next: FeedbackDraftItem[]) => {
    setRows(next);
    const nonEmpty = next.filter((r) => r.content.trim().length > 0);
    setEditionDrafts(edition, nonEmpty);
  };

  const myEditionEntries = useMemo(() => {
    if (!user) return [];
    return entries.filter(
      (e) =>
        e.edition === edition &&
        (isSuperAdmin || e.authorUsername === user.username)
    );
  }, [edition, entries, isSuperAdmin, user]);

  if (!open || !user) return null;

  const filledCount = rows.filter((r) => r.content.trim().length > 0).length;

  const handleRowTextChange = (localId: string, rawVal: string) => {
    // Auto-detect if user typed "P01：" or "P02:" at the start of the line
    const pMatch = rawVal.match(/^(?:示例\s*)?[Pp]\s*(\d{1,2})\s*[:：]\s*(.*)$/);
    if (pMatch) {
      manualSlideRefIdsRef.current.add(localId);
    } else if (rawVal.trim().length === 0) {
      manualSlideRefIdsRef.current.delete(localId);
    }

    const next = rows.map((row) => {
      if (row.localId !== localId) return row;
      if (pMatch) {
        const ref = `P${String(parseInt(pMatch[1], 10)).padStart(2, '0')}`;
        return {
          ...row,
          slideRef: slideTitleByRef.has(ref) ? ref : row.slideRef,
          slideTitle: slideTitleByRef.get(ref) ?? row.slideTitle,
          content: pMatch[2],
        };
      }
      return { ...row, content: rawVal };
    });
    updateRows(next);
  };

  const handleRowSlideChange = (localId: string, nextRef: string) => {
    if (nextRef === currentSlideRef) {
      manualSlideRefIdsRef.current.delete(localId);
    } else {
      manualSlideRefIdsRef.current.add(localId);
    }
    const next = rows.map((row) =>
      row.localId === localId
        ? {
            ...row,
            slideRef: nextRef,
            slideTitle: slideTitleByRef.get(nextRef) ?? '',
          }
        : row
    );
    updateRows(next);
  };

  const handleAddRow = (bindCurrent = true) => {
    const targetRef = bindCurrent ? currentSlideRef : '全案';
    const newRow = makeEmptyRow(targetRef, slideTitleByRef.get(targetRef) ?? '');
    if (!bindCurrent) {
      manualSlideRefIdsRef.current.add(newRow.localId);
    }
    const next = [...rows, newRow];
    updateRows(next);
    setTimeout(() => {
      inputRefs.current[newRow.localId]?.focus();
    }, 30);
  };

  const handleRemoveRow = (localId: string) => {
    manualSlideRefIdsRef.current.delete(localId);
    if (rows.length <= 1) {
      updateRows([makeEmptyRow(currentSlideRef, currentSlide.shortTitle)]);
      return;
    }
    updateRows(rows.filter((r) => r.localId !== localId));
  };

  const handleRowKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, idx: number) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (idx === rows.length - 1) {
        handleAddRow(true);
      } else {
        const nextRow = rows[idx + 1];
        if (nextRow) {
          inputRefs.current[nextRow.localId]?.focus();
        }
      }
    }
  };

  const handleParseBulkPaste = () => {
    const lines = pasteText
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    if (lines.length === 0) {
      setPasteMode(false);
      return;
    }
    const parsedRows: FeedbackDraftItem[] = lines.map((line) => {
      const parsed = parseSlidePrefixFromLine(line, currentSlideRef);
      const validRef = slideTitleByRef.has(parsed.slideRef) ? parsed.slideRef : '全案';
      return {
        localId: `paste-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
        slideRef: validRef,
        slideTitle: slideTitleByRef.get(validRef) ?? '',
        content: parsed.content,
      };
    });
    const existingFilled = rows.filter((r) => r.content.trim().length > 0);
    updateRows([...existingFilled, ...parsedRows, makeEmptyRow(currentSlideRef, currentSlide.shortTitle)]);
    setPasteText('');
    setPasteMode(false);
  };

  const handleSubmit = async () => {
    if (submitting) return;
    const validItems = rows
      .filter((r) => r.content.trim().length > 0)
      .map((r) => ({
        slideRef: r.slideRef,
        slideTitle: r.slideTitle || slideTitleByRef.get(r.slideRef) || '',
        content: r.content.trim(),
      }));

    if (validItems.length === 0) {
      setErrorMsg('请至少在编号列表中输入 1 条修改意见。');
      return;
    }

    setSubmitting(true);
    setErrorMsg(null);
    setFeedbackNotice(null);
    try {
      const { entries: created, emailNotify } = await submitFeedbackBatch({
        edition,
        items: validItems,
        deviceType: 'desktop',
      });
      manualSlideRefIdsRef.current.clear();
      setEditionDrafts(edition, []);
      setRows([
        makeEmptyRow(currentSlideRef, currentSlide.shortTitle),
        makeEmptyRow(currentSlideRef, currentSlide.shortTitle),
        makeEmptyRow(currentSlideRef, currentSlide.shortTitle),
      ]);
      setFeedbackNotice(
        emailNotify.sent
          ? `已成功提交 ${created.length} 条修改意见至「${EDITION_META[edition].shortBadge}」意见簿，并已同步邮件提醒负责人（含 CSV 附件）。`
          : `已保存 ${created.length} 条修改意见至「${EDITION_META[edition].shortBadge}」本机意见簿（部署至 Vercel 并配置邮箱环境变量后将自动发邮件提醒）。`
      );
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : '提交意见失败，请稍后重试。');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <aside
      aria-label="修改意见收集簿"
      className="w-[390px] lg:w-[430px] xl:w-[460px] shrink-0 h-full bg-white border-l border-[var(--ed-border)] shadow-[-4px_0_20px_rgba(20,29,64,0.06)] flex flex-col z-20"
    >
      <div className="h-[2px] w-full bg-[#2B50D8] relative shrink-0">
        <div className="h-full w-20 bg-[#E66F33]" />
      </div>

      {/* Header */}
      <div className="px-4 py-3 border-b border-[#E2E8F6] flex items-center justify-between gap-2 bg-[#1B254A] text-white shrink-0">
        <div className="min-w-0">
          <div className="flex items-center gap-1.5 text-[11px] text-[#B8CAFF] truncate">
            <span>{EDITION_META[edition].shortBadge}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">审阅人：{user.name}</span>
          </div>
          <h3 className="text-sm font-bold mt-0.5 truncate">修改意见收集簿（边看边提）</h3>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <a
            href="/docs/REVISION_GUIDE.md"
            download="具身智能训练场_修改指导与红线总纲.md"
            className="inline-flex items-center gap-1 px-2 py-1 rounded border border-white/20 bg-white/10 hover:bg-white/20 text-[11px] font-medium text-white whitespace-nowrap"
            title="下载项目留档的原版修改指导 Markdown 文档"
          >
            <FileText className="w-3 h-3" />
            <span>指导.md</span>
          </a>

          {isSuperAdmin && onOpenAdminFeedback && (
            <button
              type="button"
              onClick={() => {
                onOpenAdminFeedback();
              }}
              className="inline-flex items-center gap-1 px-2 py-1 rounded bg-[#E66F33] hover:bg-[#D15C20] text-[11px] font-semibold text-white cursor-pointer whitespace-nowrap"
              title="查看所有方案的意见簿汇总后台"
            >
              <Shield className="w-3 h-3" />
              <span>后台</span>
            </button>
          )}

          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded hover:bg-white/10 text-slate-200 cursor-pointer"
            aria-label="收起修改意见收集簿"
            title="收起意见收集簿"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Live Slide Linkage & Quick Page Flip Bar */}
      <div className="px-4 py-2 bg-[#F5F8FE] border-b border-[#DCE4F5] flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <span className="inline-flex items-center px-1.5 py-0.5 rounded bg-[#E66F33] text-white text-[11px] font-mono-num font-bold shrink-0">
            {currentSlideRef}
          </span>
          <div className="min-w-0">
            <div className="text-xs font-semibold text-[#1B2446] truncate">
              {currentSlide.shortTitle}
            </div>
            <div className="text-[10px] text-[#3559E0] truncate">
              翻页时空白意见行将自动定位至当前页
            </div>
          </div>
        </div>

        {(onPrevSlide || onNextSlide) && (
          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={onPrevSlide}
              disabled={!canGoPrev}
              className="inline-flex items-center gap-0.5 px-2 py-1 rounded border border-[#C9D8FC] bg-white hover:bg-[#EEF3FE] text-[#1B2446] text-[11px] font-semibold disabled:opacity-35 cursor-pointer"
              title="切换上一页 PPT (←)"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>上页</span>
            </button>
            <button
              type="button"
              onClick={onNextSlide}
              disabled={!canGoNext}
              className="inline-flex items-center gap-0.5 px-2 py-1 rounded border border-[#C9D8FC] bg-white hover:bg-[#EEF3FE] text-[#1B2446] text-[11px] font-semibold disabled:opacity-35 cursor-pointer"
              title="切换下一页 PPT (→)"
            >
              <span>下页</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        {/* Format Guide & Example Card */}
        <div className="rounded-lg bg-[#F7F9FE] border border-[#E2E8F6] px-3.5 py-2.5 space-y-1">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-[#262E5C]">
              快捷录入（自动编号 1. 2. 3.）
            </span>
            <button
              type="button"
              onClick={() => setPasteMode((prev) => !prev)}
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#3559E0] hover:underline cursor-pointer shrink-0"
            >
              <ClipboardPaste className="w-3.5 h-3.5" />
              <span>{pasteMode ? '返回逐条' : '批量粘贴'}</span>
            </button>
          </div>
          <div className="text-[11px] text-slate-600 leading-relaxed space-y-0.5 tabular-nums">
            <div>
              <span className="font-semibold text-[#E66F33]">示例 P01：</span>
              颜色可以深一些
            </div>
            <div>
              <span className="font-semibold text-[#E66F33]">示例 P02：</span>
              核心改为缺人，缺数据，缺场景
            </div>
          </div>
          <p className="text-[10.5px] text-slate-500">
            左侧可随时翻页查看 PPT，下拉框会自动跟随当前页；按 Enter 快速新增下一条。
          </p>
        </div>

        {/* Notices */}
        {errorMsg && (
          <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
            {errorMsg}
          </div>
        )}
        {feedbackNotice && (
          <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs text-emerald-800 flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <span>{feedbackNotice}</span>
          </div>
        )}

        {/* Optional Multi-line Paste Box */}
        {pasteMode ? (
          <div className="rounded-lg border border-[#D4E0FA] bg-white p-3.5 space-y-3">
            <div className="text-xs font-bold text-[#262E5C]">
              批量粘贴多条修改意见（支持自动识别 P01 / P02 页码）
            </div>
            <textarea
              rows={6}
              value={pasteText}
              onChange={(e) => setPasteText(e.target.value)}
              placeholder={'1. P01：颜色可以深一些\n2. P02：核心改为缺人，缺数据，缺场景\n3. P05：表格字体可以放大一点'}
              className="w-full rounded-lg border border-[#D4E0FA] p-2.5 text-xs text-[#22284E] leading-relaxed focus:outline-none focus:border-[#3559E0] focus:ring-2 focus:ring-[#3559E0]/15"
            />
            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setPasteMode(false)}
                className="px-3 py-1.5 rounded border border-slate-200 text-xs text-slate-600 cursor-pointer"
              >
                取消
              </button>
              <button
                type="button"
                onClick={handleParseBulkPaste}
                className="px-3.5 py-1.5 rounded bg-[#3559E0] hover:bg-[#2A48B8] text-white text-xs font-semibold cursor-pointer"
              >
                解析并填入列表
              </button>
            </div>
          </div>
        ) : (
          /* Numbered List Editor */
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#262E5C]">
                待提交意见列表（{EDITION_META[edition].shortBadge}）
              </span>
              <span className="text-[11px] text-slate-500 tabular-nums">
                已填 {filledCount} 条
              </span>
            </div>

            <div className="space-y-2">
              {rows.map((row, idx) => {
                const isCurrentSlideRow = row.slideRef === currentSlideRef;
                return (
                  <div
                    key={row.localId}
                    className={`flex items-center gap-1.5 bg-white border focus-within:border-[#3559E0] focus-within:ring-2 focus-within:ring-[#3559E0]/10 rounded-lg px-2 py-1.5 transition-all ${
                      isCurrentSlideRow
                        ? 'border-[#C9D8FC]'
                        : 'border-[#DCE4F5]'
                    }`}
                  >
                    <span className="w-5 text-right text-xs font-mono-num tabular-nums font-bold text-[#3559E0] shrink-0">
                      {idx + 1}.
                    </span>

                    <select
                      value={row.slideRef}
                      onChange={(e) => handleRowSlideChange(row.localId, e.target.value)}
                      className={`h-7 px-1.5 rounded border text-xs font-mono-num font-bold focus:outline-none focus:border-[#3559E0] shrink-0 cursor-pointer ${
                        isCurrentSlideRow
                          ? 'border-[#E66F33]/50 bg-[#FFF8F4] text-[#C8531A]'
                          : 'border-[#E2E8F6] bg-[#F7F9FE] text-[#262E5C]'
                      }`}
                      title={slideTitleByRef.get(row.slideRef) || row.slideRef}
                      aria-label={`第 ${idx + 1} 条意见对应页码`}
                    >
                      {slideOptions.map((opt) => (
                        <option key={opt.ref} value={opt.ref}>
                          {opt.ref}
                        </option>
                      ))}
                    </select>

                    <input
                      ref={(el) => {
                        inputRefs.current[row.localId] = el;
                      }}
                      type="text"
                      value={row.content}
                      onChange={(e) => handleRowTextChange(row.localId, e.target.value)}
                      onKeyDown={(e) => handleRowKeyDown(e, idx)}
                      placeholder={
                        idx === 0
                          ? `针对 ${row.slideRef} 输入意见，如：颜色可以深一些`
                          : idx === 1
                            ? '或直接输入 P02：核心改为缺人，缺数据，缺场景'
                            : '输入修改意见，按 Enter 快速新增下一条'
                      }
                      className="flex-1 min-w-0 text-xs text-[#22284E] placeholder:text-slate-400 bg-transparent focus:outline-none py-1"
                    />

                    <button
                      type="button"
                      onClick={() => handleRemoveRow(row.localId)}
                      className="p-1 rounded text-slate-400 hover:text-red-600 hover:bg-red-50 cursor-pointer shrink-0"
                      title="删除此行"
                      aria-label={`删除第 ${idx + 1} 条`}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Row Actions & Submit */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => handleAddRow(true)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#D4E0FA] bg-[#F7F9FE] hover:bg-[#EEF3FE] text-xs font-semibold text-[#3559E0] cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>新增（{currentSlideRef}）</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleAddRow(false)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#E2E8F6] bg-white hover:bg-[#F7F9FE] text-xs font-medium text-slate-600 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>全案</span>
                </button>
              </div>

              <button
                type="button"
                onClick={handleSubmit}
                disabled={submitting || filledCount === 0}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-[#3559E0] hover:bg-[#2A48B8] text-white text-xs font-semibold shadow-xs cursor-pointer disabled:opacity-45"
              >
                {submitting ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Send className="w-3.5 h-3.5" />
                )}
                <span>提交意见（{filledCount}）</span>
              </button>
            </div>
          </div>
        )}

        {/* Pure Static Project CSV / JSON Storage Info Strip */}
        <div className="rounded-lg border border-[#E2E8F6] bg-[#FAFBFD] px-3 py-2 flex items-center justify-between gap-2 text-[11px]">
          <div className="flex items-center gap-1.5 text-slate-600 min-w-0">
            <FileSpreadsheet className="w-3.5 h-3.5 text-[#3559E0] shrink-0" />
            <span className="truncate tabular-nums">
              已载入 {projectRecordCount} 条 · 本机新增 {unsyncedLocalCount} 条
            </span>
          </div>
          <button
            type="button"
            onClick={() => downloadFeedbackCsv(edition)}
            className="shrink-0 px-2 py-1 rounded border border-[#C9D8FC] bg-white hover:bg-[#EEF3FE] text-[#3559E0] font-semibold cursor-pointer"
          >
            导出 CSV
          </button>
        </div>

        {/* Submitted Records List for Current Edition */}
        <div className="border-t border-[#E2E8F6] pt-3.5 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#262E5C]">
              <BookMarked className="w-4 h-4 text-[#E66F33]" />
              <span>
                {isSuperAdmin ? '本方案已收意见' : '我已提交的意见'}（
                <span className="tabular-nums">{myEditionEntries.length}</span>）
              </span>
            </div>
            {myEditionEntries.length > 0 && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(formatFeedbackText(myEditionEntries));
                      setCopiedMine(true);
                      setTimeout(() => setCopiedMine(false), 1800);
                    } catch {
                      // Ignore clipboard errors
                    }
                  }}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-600 hover:text-[#3559E0] cursor-pointer"
                >
                  <Copy className="w-3 h-3" />
                  <span>{copiedMine ? '已复制' : '复制'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => downloadFeedbackCsv(edition)}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#3559E0] hover:underline cursor-pointer"
                >
                  <Download className="w-3 h-3" />
                  <span>CSV</span>
                </button>
              </div>
            )}
          </div>

          {myEditionEntries.length === 0 ? (
            <div className="rounded-lg border border-dashed border-[#D4E0FA] bg-[#FAFBFD] py-5 text-center text-xs text-slate-400">
              当前方案暂无已提交意见，可边翻页边在上方快速录入
            </div>
          ) : (
            <div className="divide-y divide-[#EDF1FA] rounded-lg border border-[#E2E8F6] overflow-hidden">
              {myEditionEntries.map((item, idx) => (
                <div
                  key={item.id}
                  className="px-3 py-2 bg-white hover:bg-[#FAFBFD] flex items-start justify-between gap-2"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline gap-1.5 text-xs">
                      <span className="font-mono-num tabular-nums font-bold text-[#3559E0]">
                        {idx + 1}.
                      </span>
                      {onSelectSlideRef && /^P\d+$/i.test(item.slideRef) ? (
                        <button
                          type="button"
                          onClick={() => onSelectSlideRef(item.slideRef)}
                          className="font-mono-num font-bold text-[#E66F33] hover:underline shrink-0 cursor-pointer"
                          title={`跳转到 ${item.slideRef}`}
                        >
                          {item.slideRef}：
                        </button>
                      ) : (
                        <span className="font-mono-num font-bold text-[#E66F33] shrink-0">
                          {item.slideRef}：
                        </span>
                      )}
                      <span className="text-[#22284E] leading-relaxed break-words">
                        {item.content}
                      </span>
                    </div>
                    <div className="mt-1 pl-4 flex items-center gap-1.5 text-[10.5px] text-slate-400 tabular-nums">
                      <span>{item.authorName}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.deviceType === 'mobile' ? '手机' : '电脑'}</span>
                      <span aria-hidden="true">·</span>
                      <span>{STATUS_LABEL[item.status]}</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {new Date(item.createdAt).toLocaleString('zh-CN', {
                          month: '2-digit',
                          day: '2-digit',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </span>
                    </div>
                  </div>

                  {(isSuperAdmin || (item.authorUsername === user.username && item.status === 'pending')) && (
                    <button
                      type="button"
                      onClick={() => void deleteFeedbackEntry(item.id)}
                      className="p-1 rounded text-slate-400 hover:text-red-600 hover:bg-red-50 cursor-pointer shrink-0"
                      title="删除此条意见"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};

