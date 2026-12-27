import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Copy,
  Download,
  Loader2,
  Plus,
  Send,
  Shield,
  Trash2,
  X,
} from 'lucide-react';
import type { SlideMeta } from '../data/deckData';
import type { DeckEdition } from '../context/DeckEditionContext';
import { EDITION_META } from '../data/editionAdapter';
import { useAuth } from '../context/AuthContext';
import {
  parseSlidePrefixFromLine,
  STATUS_LABEL,
  useFeedback,
} from '../context/FeedbackContext';

interface MobileQuickFeedbackSheetProps {
  open: boolean;
  onClose: () => void;
  edition: DeckEdition;
  currentSlide: SlideMeta;
  slides: SlideMeta[];
  onOpenAdmin?: () => void;
}

const QUICK_PHRASES = [
  '配色可以深一些',
  '字号建议放大',
  '文案再精简一点',
  '数据需要再核对',
  '配图建议替换',
  '逻辑顺序可微调',
];

export const MobileQuickFeedbackSheet: React.FC<MobileQuickFeedbackSheetProps> = ({
  open,
  onClose,
  edition,
  currentSlide,
  slides,
  onOpenAdmin,
}) => {
  const { user, isSuperAdmin } = useAuth();
  const {
    entries,
    draftsByEdition,
    addDraftItem,
    setEditionDrafts,
    clearEditionDrafts,
    submitFeedbackBatch,
    deleteFeedbackEntry,
    downloadFeedbackCsv,
    formatFeedbackText,
  } = useFeedback();

  const currentRef = `P${String(currentSlide.displayNumber ?? currentSlide.id).padStart(2, '0')}`;
  const [tab, setTab] = useState<'compose' | 'history'>('compose');
  const [selectedRef, setSelectedRef] = useState<string>(currentRef);
  const [inputText, setInputText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  // Sync default slide ref whenever sheet opens on a new slide
  React.useEffect(() => {
    if (open) {
      setSelectedRef(currentRef);
      setNotice(null);
      setErrorMsg(null);
    }
  }, [open, currentRef]);

  const slideOptions = useMemo(
    () => [
      { ref: '全案', title: '整套方案统筹建议' },
      ...slides.map((s) => ({
        ref: `P${String(s.displayNumber ?? s.id).padStart(2, '0')}`,
        title: s.shortTitle,
      })),
    ],
    [slides]
  );

  const titleByRef = useMemo(() => {
    const map = new Map<string, string>();
    for (const opt of slideOptions) {
      map.set(opt.ref, opt.title);
    }
    return map;
  }, [slideOptions]);

  const drafts = draftsByEdition[edition] ?? [];

  const submittedList = useMemo(() => {
    if (!user) return [];
    return entries.filter(
      (e) => e.edition === edition && (isSuperAdmin || e.authorUsername === user.username)
    );
  }, [edition, entries, isSuperAdmin, user]);

  if (!open || !user) return null;

  const parseCurrentInput = () => {
    const raw = inputText.trim();
    if (!raw) return null;
    const parsed = parseSlidePrefixFromLine(raw, selectedRef);
    const validRef = titleByRef.has(parsed.slideRef) ? parsed.slideRef : selectedRef;
    return {
      slideRef: validRef,
      slideTitle: titleByRef.get(validRef) ?? '',
      content: parsed.content,
    };
  };

  const handleQueueAndContinue = () => {
    setErrorMsg(null);
    const parsed = parseCurrentInput();
    if (!parsed || !parsed.content) {
      setErrorMsg('请先输入一条修改意见，或点击上方快捷短语。');
      return;
    }
    addDraftItem(edition, parsed);
    setInputText('');
    setNotice(`已暂存至待提交清单（${parsed.slideRef}），可继续翻页记录。`);
  };

  const handleSubmitAll = async () => {
    if (submitting) return;
    setErrorMsg(null);
    setNotice(null);

    const parsedCurrent = parseCurrentInput();
    const combined = [
      ...drafts.map((d) => ({
        slideRef: d.slideRef,
        slideTitle: d.slideTitle || titleByRef.get(d.slideRef) || '',
        content: d.content,
      })),
      ...(parsedCurrent && parsedCurrent.content ? [parsedCurrent] : []),
    ];

    if (combined.length === 0) {
      setErrorMsg('请至少填写 1 条修改意见后再提交。');
      return;
    }

    setSubmitting(true);
    try {
      const { entries: created, emailNotify } = await submitFeedbackBatch({
        edition,
        items: combined,
        deviceType: 'mobile',
      });
      clearEditionDrafts(edition);
      setInputText('');
      setNotice(
        emailNotify.sent
          ? `已提交 ${created.length} 条意见并同步邮件提醒负责人（含 CSV 附件）。`
          : `已保存 ${created.length} 条意见至「${EDITION_META[edition].shortBadge}」本机意见簿。`
      );
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : '提交失败，请重试。');
    } finally {
      setSubmitting(false);
    }
  };

  const totalReadyToSubmit = drafts.length + (inputText.trim().length > 0 ? 1 : 0);

  return (
    <div
      className="fixed inset-0 z-[65] bg-[#141A38]/60 backdrop-blur-[2px] flex flex-col justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="手机端快速记录修改意见"
    >
      <div className="flex-1" onClick={onClose} aria-hidden="true" />

      <div className="bg-white rounded-t-3xl shadow-2xl border-t border-[#DCE4F5] max-h-[86dvh] flex flex-col overflow-hidden">
        {/* Drag Handle */}
        <div className="pt-2.5 pb-1 flex justify-center shrink-0">
          <div className="w-10 h-1.5 rounded-full bg-slate-300" />
        </div>

        {/* Header */}
        <div className="px-4 pb-3 border-b border-[#E2E8F6] flex items-center justify-between gap-2 shrink-0">
          <div className="min-w-0">
            <div className="text-[11px] text-slate-500 truncate">
              {EDITION_META[edition].shortBadge} · {user.name}
            </div>
            <h3 className="text-[15px] font-bold text-[#262E5C] truncate">
              当前页 {currentRef} · {currentSlide.shortTitle}
            </h3>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {isSuperAdmin && onOpenAdmin && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenAdmin();
                }}
                className="min-h-[36px] px-2.5 rounded-lg bg-[#FFF8F4] border border-[#F5D8C8] text-[11px] font-bold text-[#C8531A] inline-flex items-center gap-1 cursor-pointer"
              >
                <Shield className="w-3.5 h-3.5" />
                <span>意见簿</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-full text-slate-500 hover:bg-slate-100 cursor-pointer"
              aria-label="关闭意见面板"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Segmented Tab Bar */}
        <div className="px-4 pt-3 shrink-0">
          <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-[#F3F6FD]">
            <button
              type="button"
              onClick={() => setTab('compose')}
              className={`min-h-[38px] rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                tab === 'compose' ? 'bg-white text-[#262E5C] shadow-xs' : 'text-slate-600'
              }`}
            >
              记本页意见{drafts.length > 0 ? `（待发 ${drafts.length}）` : ''}
            </button>
            <button
              type="button"
              onClick={() => setTab('history')}
              className={`min-h-[38px] rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                tab === 'history' ? 'bg-white text-[#262E5C] shadow-xs' : 'text-slate-600'
              }`}
            >
              已提意见（{submittedList.length}）
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3.5">
          {errorMsg && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
              {errorMsg}
            </div>
          )}
          {notice && (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs text-emerald-800 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{notice}</span>
            </div>
          )}

          {tab === 'compose' ? (
            <>
              {/* Slide Selector + Format Example */}
              <div className="flex items-center justify-between gap-2">
                <label className="text-xs font-bold text-[#262E5C] shrink-0">对应页码</label>
                <select
                  value={selectedRef}
                  onChange={(e) => setSelectedRef(e.target.value)}
                  className="flex-1 max-w-[230px] h-10 px-3 rounded-xl border border-[#D4E0FA] bg-[#F7F9FE] text-xs font-bold text-[#262E5C]"
                >
                  {slideOptions.map((opt) => (
                    <option key={opt.ref} value={opt.ref}>
                      {opt.ref} · {opt.title}
                    </option>
                  ))}
                </select>
              </div>

              {/* 1-Tap Quick Suggestion Buttons */}
              <div>
                <div className="text-[11px] font-medium text-slate-500 mb-1.5">
                  快捷点选（点击直接填入，省去打字）：
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_PHRASES.map((phrase) => (
                    <button
                      key={phrase}
                      type="button"
                      onClick={() =>
                        setInputText((prev) =>
                          prev.trim() ? `${prev.trim()}，${phrase}` : phrase
                        )
                      }
                      className="min-h-[34px] px-3 rounded-lg border border-[#D8E2F8] bg-[#F7F9FE] active:bg-[#EEF3FE] text-xs font-medium text-[#262E5C] cursor-pointer"
                    >
                      + {phrase}
                    </button>
                  ))}
                </div>
              </div>

              {/* Text Input */}
              <div className="space-y-1.5">
                <textarea
                  rows={3}
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder={`示例 ${currentRef}：颜色可以深一些；或：核心改为缺人，缺数据，缺场景`}
                  className="w-full rounded-xl border border-[#D4E0FA] bg-white p-3 text-sm text-[#22284E] placeholder:text-slate-400 focus:outline-none focus:border-[#3559E0] focus:ring-2 focus:ring-[#3559E0]/15"
                />
                <div className="text-[11px] text-slate-400">
                  支持一边翻页一边“暂存多条”，最后一次性编号提交（1. xx  2. xx）
                </div>
              </div>

              {/* Queued Numbered Draft List */}
              {drafts.length > 0 && (
                <div className="rounded-xl border border-[#DCE4F5] bg-[#FAFBFD] overflow-hidden">
                  <div className="px-3 py-2 border-b border-[#E2E8F6] flex items-center justify-between text-xs">
                    <span className="font-bold text-[#262E5C]">
                      已暂存待提交清单（{drafts.length} 条）
                    </span>
                    <button
                      type="button"
                      onClick={() => clearEditionDrafts(edition)}
                      className="text-[11px] text-slate-400 hover:text-red-600 cursor-pointer"
                    >
                      清空
                    </button>
                  </div>
                  <div className="divide-y divide-[#EDF1FA]">
                    {drafts.map((d, idx) => (
                      <div
                        key={d.localId}
                        className="px-3 py-2 flex items-start justify-between gap-2 text-xs"
                      >
                        <div className="min-w-0 flex-1">
                          <span className="font-mono-num tabular-nums font-bold text-[#3559E0] mr-1">
                            {idx + 1}.
                          </span>
                          <span className="font-mono-num font-bold text-[#E66F33] mr-1">
                            {d.slideRef}：
                          </span>
                          <span className="text-[#22284E] break-words">{d.content}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            setEditionDrafts(
                              edition,
                              drafts.filter((item) => item.localId !== d.localId)
                            )
                          }
                          className="p-1 text-slate-400 hover:text-red-600 shrink-0 cursor-pointer"
                          aria-label="移除暂存意见"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          ) : (
            /* History Tab */
            <div className="space-y-3">
              {submittedList.length > 0 && (
                <div className="flex items-center justify-end gap-3 text-xs">
                  <button
                    type="button"
                    onClick={async () => {
                      try {
                        await navigator.clipboard.writeText(formatFeedbackText(submittedList));
                        setCopied(true);
                        setTimeout(() => setCopied(false), 1800);
                      } catch {
                        // Ignore
                      }
                    }}
                    className="inline-flex items-center gap-1 font-semibold text-slate-600 cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>{copied ? '已复制' : '复制文本'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => downloadFeedbackCsv(edition)}
                    className="inline-flex items-center gap-1 font-semibold text-[#3559E0] cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>导出 CSV</span>
                  </button>
                </div>
              )}

              {submittedList.length === 0 ? (
                <div className="rounded-xl border border-dashed border-[#D4E0FA] py-8 text-center text-xs text-slate-400">
                  当前方案暂无已提交的修改意见
                </div>
              ) : (
                <div className="divide-y divide-[#EDF1FA] rounded-xl border border-[#E2E8F6] overflow-hidden">
                  {submittedList.map((item, idx) => (
                    <div
                      key={item.id}
                      className="px-3.5 py-2.5 bg-white flex items-start justify-between gap-2"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="text-xs leading-relaxed">
                          <span className="font-mono-num tabular-nums font-bold text-[#3559E0] mr-1">
                            {idx + 1}.
                          </span>
                          <span className="font-mono-num font-bold text-[#E66F33] mr-1">
                            {item.slideRef}：
                          </span>
                          <span className="text-[#22284E] break-words">{item.content}</span>
                        </div>
                        <div className="mt-1 text-[10.5px] text-slate-400 tabular-nums">
                          {item.authorName} · {STATUS_LABEL[item.status]} ·{' '}
                          {new Date(item.createdAt).toLocaleString('zh-CN', {
                            month: '2-digit',
                            day: '2-digit',
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </div>
                      </div>
                      {(isSuperAdmin ||
                        (item.authorUsername === user.username && item.status === 'pending')) && (
                        <button
                          type="button"
                          onClick={() => void deleteFeedbackEntry(item.id)}
                          className="min-h-[36px] min-w-[36px] flex items-center justify-center text-slate-400 hover:text-red-600 cursor-pointer shrink-0"
                          aria-label="删除意见"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Sticky Bottom CTA Bar (Compose Tab) */}
        {tab === 'compose' && (
          <div className="px-4 py-3 bg-[#F7F9FE] border-t border-[#E2E8F6] grid grid-cols-12 gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleQueueAndContinue}
              disabled={!inputText.trim()}
              className="col-span-5 min-h-[46px] rounded-xl border border-[#C9D8FC] bg-white active:bg-[#EEF3FE] text-xs font-bold text-[#3559E0] inline-flex items-center justify-center gap-1 cursor-pointer disabled:opacity-45"
            >
              <Plus className="w-4 h-4" />
              <span>暂存继续翻页</span>
            </button>
            <button
              type="button"
              onClick={() => void handleSubmitAll()}
              disabled={submitting || totalReadyToSubmit === 0}
              className="col-span-7 min-h-[46px] rounded-xl bg-[#3559E0] active:bg-[#2A48B8] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 shadow-sm cursor-pointer disabled:opacity-45"
            >
              {submitting ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Send className="w-4 h-4" />
              )}
              <span>
                立即提交{totalReadyToSubmit > 0 ? `（${totalReadyToSubmit} 条）` : ''}
              </span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
