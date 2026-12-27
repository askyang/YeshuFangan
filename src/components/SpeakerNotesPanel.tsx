import React from 'react';
import { Mic, RotateCcw, X } from 'lucide-react';
import { SlideMeta } from '../data/deckData';

interface SpeakerNotesPanelProps {
  open: boolean;
  onClose: () => void;
  slide: SlideMeta;
  noteValue: string;
  onNoteChange: (val: string) => void;
  onResetNote: () => void;
  isCustomized: boolean;
}

export const SpeakerNotesPanel: React.FC<SpeakerNotesPanelProps> = ({
  open,
  onClose,
  slide,
  noteValue,
  onNoteChange,
  onResetNote,
  isCustomized,
}) => {
  if (!open) return null;

  return (
    <div className="shrink-0 bg-white border-t border-[#E2E8F6] px-6 py-3 shadow-sm">
      <div className="max-w-6xl mx-auto flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-bold text-[#262E5C]">
            <Mic className="w-3.5 h-3.5 text-[#E66F33]" />
            <span>
              演讲逐字稿参考 · 第 {String(slide.displayNumber ?? slide.id).padStart(2, '0')} 页（{slide.shortTitle}）
            </span>
            <span className="text-[11px] font-normal text-slate-400">
              可直接编辑，修改自动保存至本地浏览器
            </span>
          </div>
          <div className="flex items-center gap-2">
            {isCustomized && (
              <button
                type="button"
                onClick={onResetNote}
                className="flex items-center gap-1 px-2 py-1 text-[11px] font-medium text-[#262E5C] hover:text-[#3559E0] border border-[#E2E8F6] rounded cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                恢复默认讲稿
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="p-1 text-slate-400 hover:text-[#262E5C] cursor-pointer"
              aria-label="关闭演讲备注"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <textarea
          value={noteValue}
          onChange={(e) => onNoteChange(e.target.value)}
          rows={3}
          className="w-full text-xs text-[#22284E] leading-relaxed bg-[#F7F9FE] border border-[#E2E8F6] rounded p-2.5 focus:outline-none focus:border-[#3559E0] resize-none"
          placeholder="输入本页汇报讲稿..."
        />
      </div>
    </div>
  );
};
