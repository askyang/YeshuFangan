import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookMarked,
  CheckCircle2,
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

  // Sync rows when switching edition or opening drawer
  useEffect(() => {
    if (!open) return;
    setErrorMsg(null);
    setFeedbackNotice(null);
    const persisted = draftsByEdition[edition] ?? [];
    if (persisted.length > 0) {
      setRows(persisted);
    } else {
      setRows([
        makeEmptyRow(currentSlideRef, currentSlide.shortTitle),
        makeEmptyRow(currentSlideRef, currentSlide.shortTitle),
        makeEmptyRow(currentSlideRef, currentSlide.shortTitle),
      ]);
    }
  }, [open, edition]); // eslint-disable-line react-hooks/exhaustive-deps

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
    const next = [...rows, newRow];
    updateRows(next);
    setTimeout(() => {
      inputRefs.current[newRow.localId]?.focus();
    }, 30);
  };

  const handleRemoveRow = (localId: string) => {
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
    updateRows([...existingFilled, ...parsedRows]);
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
    <div className="fixed inset-0 z-50 flex justify-end bg-[#1F2760]/45 backdrop-blur-[1px]">
      <div className="absolute inset-0" onClick={onClose} aria-hidden="true" />
      <aside className="relative z-10 w-full max-w-2xl bg-white h-full shadow-2xl border-l border-[#E2E8F6] flex flex-col">
        <div className="h-1 w-full bg-digitwin-gradient shrink-0" />

        {/* Header */}
        <div className="px-6 py-4 border-b border-[#E2E8F6] flex items-center justify-between gap-3 bg-[#262E5C] text-white shrink-0">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-[11px] text-[#B8CAFF]">
              <span>{EDITION_META[edition].shortBadge}</span>
              <span aria-hidden="true">·</span>
              <span>当前审阅人：{user.name}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">当前页 {currentSlideRef}</span>
            </div>
            <h3 className="text-base font-bold mt-0.5 truncate">修改意见收集簿</h3>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href="/docs/REVISION_GUIDE.md"
              download="具身智能训练场_修改指导与红线总纲.md"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-white/20 bg-white/10 hover:bg-white/20 text-[11px] font-medium text-white whitespace-nowrap"
              title="下载项目留档的原版修改指导 Markdown 文档"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>修改指导.md</span>
            </a>

            {isSuperAdmin && onOpenAdminFeedback && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenAdminFeedback();
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded bg-[#E66F33] hover:bg-[#D15C20] text-[11px] font-semibold text-white cursor-pointer whitespace-nowrap"
              >
                <Shield className="w-3.5 h-3.5" />
                <span>意见簿后台</span>
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded hover:bg-white/10 text-slate-200 cursor-pointer"
              aria-label="关闭修改意见收集簿"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {/* Format Guide & Example Card */}
          <div className="rounded-lg bg-[#F7F9FE] border border-[#E2E8F6] px-4 py-3 space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-[#262E5C]">
                快捷录入说明（自动编号 1. 2. 3.，文本格式即可）
              </span>
              <button
                type="button"
                onClick={() => setPasteMode((prev) => !prev)}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#3559E0] hover:underline cursor-pointer"
              >
                <ClipboardPaste className="w-3.5 h-3.5" />
                <span>{pasteMode ? '返回逐条输入' : '批量粘贴多行'}</span>
              </button>
            </div>
            <div className="text-[11.5px] text-slate-600 leading-relaxed space-y-0.5 tabular-nums">
              <div>
                <span className="font-semibold text-[#E66F33]">示例 P01：</span>
                颜色可以深一些
              </div>
              <div>
                <span className="font-semibold text-[#E66F33]">示例 P02：</span>
                核心改为缺人，缺数据，缺场景
              </div>
            </div>
            <p className="text-[11px] text-slate-500">
              提示：选择对应页码或直接在文本框输入“P01：...”自动识别页码；按 Enter 键自动新增下一条编号。
            </p>
          </div>

          {/* Notices */}
          {errorMsg && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700">
              {errorMsg}
            </div>
          )}
          {feedbackNotice && (
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs text-emerald-800 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{feedbackNotice}</span>
            </div>
          )}

          {/* Optional Multi-line Paste Box */}
          {pasteMode ? (
            <div className="rounded-lg border border-[#D4E0FA] bg-white p-4 space-y-3">
              <div className="text-xs font-bold text-[#262E5C]">
                批量粘贴多条修改意见（每行一条，支持自动识别 P01 / P02 页码）
              </div>
              <textarea
                rows={6}
                value={pasteText}
                onChange={(e) => setPasteText(e.target.value)}
                placeholder={'1. P01：颜色可以深一些\n2. P02：核心改为缺人，缺数据，缺场景\n3. P05：表格字体可以放大一点'}
                className="w-full rounded-lg border border-[#D4E0FA] p-3 text-xs text-[#22284E] leading-relaxed focus:outline-none focus:border-[#3559E0] focus:ring-2 focus:ring-[#3559E0]/15"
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
                  className="px-4 py-1.5 rounded bg-[#3559E0] hover:bg-[#2A48B8] text-white text-xs font-semibold cursor-pointer"
                >
                  解析并填入编号列表
                </button>
              </div>
            </div>
          ) : (
            /* Numbered List Editor */
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#262E5C]">
                  本次待提交意见列表（归属：{EDITION_META[edition].shortBadge}）
                </span>
                <span className="text-[11px] text-slate-500 tabular-nums">
                  已填写 {filledCount} 条
                </span>
              </div>

              <div className="space-y-2">
                {rows.map((row, idx) => (
                  <div
                    key={row.localId}
                    className="flex items-center gap-2 bg-white border border-[#DCE4F5] focus-within:border-[#3559E0] focus-within:ring-2 focus-within:ring-[#3559E0]/10 rounded-lg px-2.5 py-2 transition-all"
                  >
                    <span className="w-6 text-right text-xs font-mono-num tabular-nums font-bold text-[#3559E0] shrink-0">
                      {idx + 1}.
                    </span>

                    <select
                      value={row.slideRef}
                      onChange={(e) => handleRowSlideChange(row.localId, e.target.value)}
                      className="h-8 px-2 rounded border border-[#E2E8F6] bg-[#F7F9FE] text-xs font-mono-num font-bold text-[#262E5C] focus:outline-none focus:border-[#3559E0] shrink-0 cursor-pointer"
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
                          ? '示例 P01：颜色可以深一些'
                          : idx === 1
                            ? '示例 P02：核心改为缺人，缺数据，缺场景'
                            : '输入修改意见，按 Enter 快速新增下一条'
                      }
                      className="flex-1 min-w-0 text-xs text-[#22284E] placeholder:text-slate-400 bg-transparent focus:outline-none py-1"
                    />

                    <button
                      type="button"
                      onClick={() => handleRemoveRow(row.localId)}
                      className="p-1.5 rounded text-slate-400 hover:text-red-600 hover:bg-red-50 cursor-pointer shrink-0"
                      title="删除此行"
                      aria-label={`删除第 ${idx + 1} 条`}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Row Actions & Submit */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleAddRow(true)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#D4E0FA] bg-[#F7F9FE] hover:bg-[#EEF3FE] text-xs font-semibold text-[#3559E0] cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>新增一条（{currentSlideRef}）</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleAddRow(false)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#E2E8F6] bg-white hover:bg-[#F7F9FE] text-xs font-medium text-slate-600 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>新增全案意见</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={submitting || filledCount === 0}
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-lg bg-[#3559E0] hover:bg-[#2A48B8] text-white text-xs font-semibold shadow-xs cursor-pointer disabled:opacity-45"
                >
                  {submitting ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Send className="w-3.5 h-3.5" />
                  )}
                  <span>提交修改意见（{filledCount} 条）</span>
                </button>
              </div>
            </div>
          )}

          {/* Pure Static Project CSV / JSON Storage Info Strip */}
          <div className="rounded-lg border border-[#E2E8F6] bg-[#FAFBFD] px-3.5 py-2.5 flex items-center justify-between gap-3 text-[11px]">
            <div className="flex items-center gap-2 text-slate-600 min-w-0">
              <FileSpreadsheet className="w-4 h-4 text-[#3559E0] shrink-0" />
              <span className="truncate tabular-nums">
                纯静态文件模式（适配 Vercel）：项目文件已载入 {projectRecordCount} 条 · 本机新增{' '}
                {unsyncedLocalCount} 条
              </span>
            </div>
            <button
              type="button"
              onClick={() => downloadFeedbackCsv(edition)}
              className="shrink-0 px-2.5 py-1 rounded border border-[#C9D8FC] bg-white hover:bg-[#EEF3FE] text-[#3559E0] font-semibold cursor-pointer"
            >
              导出本方案 CSV
            </button>
          </div>

          {/* Submitted Records List for Current Edition */}
          <div className="border-t border-[#E2E8F6] pt-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#262E5C]">
                <BookMarked className="w-4 h-4 text-[#E66F33]" />
                <span>
                  {isSuperAdmin ? '本方案全部已收意见' : '我在本方案已提交的意见'}（
                  <span className="tabular-nums">{myEditionEntries.length}</span> 条）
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
                    <span>{copiedMine ? '已复制' : '复制文本'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => downloadFeedbackCsv(edition)}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#3559E0] hover:underline cursor-pointer"
                  >
                    <Download className="w-3 h-3" />
                    <span>导出 CSV</span>
                  </button>
                </div>
              )}
            </div>

            {myEditionEntries.length === 0 ? (
              <div className="rounded-lg border border-dashed border-[#D4E0FA] bg-[#FAFBFD] py-6 text-center text-xs text-slate-400">
                当前方案暂无已提交意见，可在上方按编号快速录入
              </div>
            ) : (
              <div className="divide-y divide-[#EDF1FA] rounded-lg border border-[#E2E8F6] overflow-hidden">
                {myEditionEntries.map((item, idx) => (
                  <div
                    key={item.id}
                    className="px-3.5 py-2.5 bg-white hover:bg-[#FAFBFD] flex items-start justify-between gap-3"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline gap-2 text-xs">
                        <span className="font-mono-num tabular-nums font-bold text-[#3559E0]">
                          {idx + 1}.
                        </span>
                        <span className="font-mono-num font-bold text-[#E66F33] shrink-0">
                          {item.slideRef}：
                        </span>
                        <span className="text-[#22284E] leading-relaxed break-words">
                          {item.content}
                        </span>
                      </div>
                      <div className="mt-1 pl-5 flex items-center gap-2 text-[10.5px] text-slate-400 tabular-nums">
                        <span>{item.authorName}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.deviceType === 'mobile' ? '手机端' : '电脑端'}</span>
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
    </div>
  );
};
