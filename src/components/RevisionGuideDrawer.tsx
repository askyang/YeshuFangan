import React from 'react';
import { CheckCircle2, FileText, X } from 'lucide-react';
import { REVISION_PILLARS, SLIDES, SlideMeta } from '../data/deckData';
import { useDeckEdition } from '../context/DeckEditionContext';
import { EDITION_META } from '../data/editionAdapter';

interface RevisionGuideDrawerProps {
  open: boolean;
  onClose: () => void;
  currentSlide: SlideMeta;
}

export const RevisionGuideDrawer: React.FC<RevisionGuideDrawerProps> = ({
  open,
  onClose,
  currentSlide,
}) => {
  const { edition, isXiongan } = useDeckEdition();
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-[#1F2760]/45 backdrop-blur-[1px]">
      <div
        className="absolute inset-0"
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className="relative z-10 w-full max-w-xl bg-white h-full shadow-2xl border-l border-[#E2E8F6] flex flex-col">
        <div className="h-1 w-full bg-digitwin-gradient shrink-0" />
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#E2E8F6] flex items-center justify-between bg-[#323D7A] text-white">
          <div>
            <div className="text-[11px] text-[#B8CAFF] tracking-wider font-medium">
              Digitwin VI 标准色 × 16:9 静态 PPT 汇报版 (V3.0) × {EDITION_META[edition].name}
            </div>
            <h3 className="text-base font-bold mt-0.5">方案修改指导意见与总纲对照</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded hover:bg-white/10 text-slate-200 cursor-pointer"
            aria-label="关闭修改指导抽屉"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {/* Current Slide Revision Highlight */}
          <div className="bg-[#FFF8F4] border border-[#E66F33]/35 rounded p-4">
            <div className="flex items-center justify-between text-xs font-bold text-[#C84300] mb-1.5">
              <span className="flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-[#E66F33]" />
                当前页修改说明（第 {String(currentSlide.id).padStart(2, '0')} 页 · {currentSlide.shortTitle}）
              </span>
            </div>
            <p className="text-xs text-[#22284E] leading-relaxed">{currentSlide.revisionFocus}</p>
            <div className="mt-2 pt-2 border-t border-[#E66F33]/20 text-[11px] text-slate-600">
              素材溯源：{currentSlide.revisionOrigin}
            </div>
          </div>

          {/* 5 Executive Pillars */}
          <div>
            <div className="text-xs font-bold text-[#262E5C] mb-3 tracking-wide">
              五大核心重构与修改原则（V3.0 静态 PPT 正式版）
            </div>
            <div className="space-y-3">
              {REVISION_PILLARS.map((pillar) => (
                <div
                  key={pillar.index}
                  className="bg-[#F7F9FE] border border-[#E2E8F6] rounded p-3.5"
                >
                  <div className="flex items-start gap-2">
                    <span className="font-mono-num text-xs font-bold text-[#E66F33] mt-0.5">
                      {pillar.index}
                    </span>
                    <div className="flex-1">
                      <h4 className="text-xs font-bold text-[#262E5C] leading-snug">
                        {pillar.title}
                      </h4>
                      <div className="mt-2 space-y-1.5 text-[11.5px]">
                        <div className="text-slate-500 leading-snug">
                          <span className="font-semibold text-slate-600">原版局限：</span>
                          {pillar.before}
                        </div>
                        <div className="text-[#22284E] leading-snug">
                          <span className="font-semibold text-[#3559E0]">现版升级：</span>
                          {pillar.after}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Strict Compliance Checklist */}
          <div className="bg-[#F3F5FC] border border-[#E2E8F6] rounded p-4">
            <div className="text-xs font-bold text-[#262E5C] mb-2">
              {isXiongan ? '雄安标准版 PPT 汇报红线与版式核对清单' : '重庆领导 PPT 汇报红线与版式核对清单'}
            </div>
            <ul className="space-y-1.5 text-[11.5px] text-[#22284E]">
              {[
                `全案重构为 ${SLIDES.length} 页标准 16:9 静态 PPT 页面，0 隐藏 Tab / 0 点击折叠，支持直接导出可编辑 PPTX 与 16:9 PDF。`,
                '已同时保留「雄安标准版（区域复制）」与「重庆专版（已存档）」两套完整汇报版本，可一键切换与分别导出。',
                'P10/P11 重点提炼龙头企业「三维赋能」（场景共建筑真景、业务定训定能力、就业托底稳出口），融入实景共建伙伴名单并覆盖 7 大类 11 子场景。',
                'OPC 数据可信平台（P16）聚焦采集、清洗、标注、近源国密加密与平台不见明文，未展开数据交易与佣金。',
                '空间规划（P05）已更新为 1000㎡ 标准创训核心实测 CAD 平面图；P19 实施路线已优化上下比例并补齐阶段交付物。',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#3559E0] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </aside>
    </div>
  );
};
