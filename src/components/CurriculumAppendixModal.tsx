import React, { useEffect, useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  CalendarClock,
  CheckCircle2,
  Cpu,
  Layers,
  MapPin,
  Search,
  Sparkles,
  Wrench,
  X,
} from 'lucide-react';
import {
  CAPABILITY_LEVELS,
  CERT_WEIGHT_TABLE,
  FOUR_PARTNERS_INTEGRATION,
  JOB_FAMILIES,
  ONE_PLUS_ONE_STEPS,
  SYLLABUS_CHAPTERS,
  SYLLABUS_MODULES,
  TWENTY_ONE_DAY_WEEKS,
  type SyllabusChapter,
} from '../data/curriculumData';
import { useDeckEdition } from '../context/DeckEditionContext';

export type CurriculumTab = 'syllabus' | 'levels' | 'delivery';

interface CurriculumAppendixModalProps {
  open: boolean;
  initialTab?: CurriculumTab;
  onClose: () => void;
}

const LEVEL_BADGE_STYLE: Record<SyllabusChapter['level'], string> = {
  L1: 'bg-[#323D7A] text-white',
  L2: 'bg-[#3559E0] text-white',
  L3: 'bg-[#7862E8] text-white',
  L4: 'bg-[#E66F33] text-white',
  L5: 'bg-[#22284E] text-white',
  L6: 'bg-[#C84300] text-white',
};

export const CurriculumAppendixModal: React.FC<CurriculumAppendixModalProps> = ({
  open,
  initialTab = 'syllabus',
  onClose,
}) => {
  const { isXiongan } = useDeckEdition();
  const [activeTab, setActiveTab] = useState<CurriculumTab>(initialTab);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [levelFilter, setLevelFilter] = useState<'ALL' | SyllabusChapter['level']>('ALL');
  const [moduleFilter, setModuleFilter] = useState<'ALL' | SyllabusChapter['moduleCode']>('ALL');
  const [selectedChapterNo, setSelectedChapterNo] = useState<number>(1);

  useEffect(() => {
    if (open) {
      setActiveTab(initialTab);
    }
  }, [open, initialTab]);

  const filteredChapters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SYLLABUS_CHAPTERS.filter((ch) => {
      if (levelFilter !== 'ALL' && ch.level !== levelFilter) return false;
      if (moduleFilter !== 'ALL' && ch.moduleCode !== moduleFilter) return false;
      if (!q) return true;
      const haystack = [
        `第${ch.no}章`,
        ch.title,
        ch.part,
        ch.moduleName,
        ch.zone,
        ch.hardware,
        ch.software,
        ch.deliverable || '',
        ...ch.sections,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [searchQuery, levelFilter, moduleFilter]);

  const activeChapter = useMemo(() => {
    return (
      filteredChapters.find((c) => c.no === selectedChapterNo) ||
      filteredChapters[0] ||
      SYLLABUS_CHAPTERS[0]
    );
  }, [filteredChapters, selectedChapterNo]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1F2760]/75 backdrop-blur-[2px] flex items-center justify-center p-4 lg:p-6"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl shadow-2xl border border-[#E2E8F6] w-full max-w-6xl h-[88vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-1 w-full bg-digitwin-gradient shrink-0" />
        {/* Modal Header */}
        <div className="shrink-0 bg-[#323D7A] text-white px-5 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <span className="px-2 py-0.5 rounded bg-[#E66F33] text-[10.5px] font-bold shrink-0">
              附录备查 · 可检索总纲
            </span>
            <div className="min-w-0">
              <h2 className="text-sm font-bold truncate">
                具身智能岗位能力培养方案（L1–L6）与完整模块化课程大纲（8篇 · 36章 · A–I九大模块）
              </h2>
              <p className="text-[10.5px] text-[#B8CAFF] truncate">
                整合优必选 / 云深处 / 智元 / 乐聚四家核心课程，衔接 56 门实训课程包与工信部教考中心职业能力等级认证
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded hover:bg-white/15 transition-colors cursor-pointer shrink-0"
            aria-label="关闭课程总纲附录"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* 3-Tab Switcher Bar */}
        <div className="shrink-0 bg-[#F7F9FE] border-b border-[#E2E8F6] px-5 py-2 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            {(
              [
                { id: 'syllabus', label: '01 八篇36章完整课程大纲（可检索）', icon: BookOpen },
                { id: 'levels', label: '02 L1–L6 能力坐标 × P1–P4 岗位薪资与考证', icon: Award },
                { id: 'delivery', label: '03 21天教学节奏（80%仿真）× “1+1”复制模式', icon: CalendarClock },
              ] as const
            ).map((t) => {
              const Icon = t.icon;
              const active = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTab(t.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#3559E0] text-white shadow-2xs'
                      : 'bg-white text-[#262E5C] border border-[#E2E8F6] hover:border-[#3559E0] hover:text-[#3559E0]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{t.label}</span>
                </button>
              );
            })}
          </div>

          <span className="hidden xl:inline-block text-[11px] font-mono-num text-slate-500">
            主线 36 章 + 18 门场景实训课 = 56 门全口径体系 · 按 Esc 退出
          </span>
        </div>

        {/* TAB 1: Full Searchable 36-Chapter Syllabus */}
        {activeTab === 'syllabus' && (
          <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
            {/* Search & Filters Strip */}
            <div className="shrink-0 px-5 py-2.5 bg-white border-b border-[#E2E8F6] space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="relative flex-1 min-w-[240px] max-w-md">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="检索章节、技术栈或设备（如：VLA、ROS 2、遥操、管廊、四足、Walker）"
                    className="w-full pl-8 pr-7 py-1.5 text-xs bg-[#F7F9FE] border border-[#E2E8F6] rounded focus:outline-none focus:border-[#3559E0]"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#262E5C] cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {/* L1-L6 Level Filter */}
                <div className="flex items-center gap-1">
                  <span className="text-[11px] font-semibold text-slate-500 mr-1">层级：</span>
                  {(['ALL', 'L1', 'L2', 'L3', 'L4', 'L5', 'L6'] as const).map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setLevelFilter(lvl)}
                      className={`px-2 py-0.5 rounded text-[11px] font-mono-num font-bold transition-colors cursor-pointer ${
                        levelFilter === lvl
                          ? 'bg-[#323D7A] text-white'
                          : 'bg-[#F3F5FC] text-[#262E5C] hover:bg-[#E2E8F6]'
                      }`}
                    >
                      {lvl === 'ALL' ? '全部(36)' : lvl}
                    </button>
                  ))}
                </div>
              </div>

              {/* A-I Module Quick Filter */}
              <div className="flex items-center gap-1 overflow-x-auto pb-0.5">
                <button
                  type="button"
                  onClick={() => setModuleFilter('ALL')}
                  className={`px-2 py-0.5 rounded text-[10.5px] font-semibold shrink-0 cursor-pointer ${
                    moduleFilter === 'ALL'
                      ? 'bg-[#E66F33] text-white'
                      : 'bg-[#F3F5FC] text-[#262E5C] hover:bg-[#E2E8F6]'
                  }`}
                >
                  全部 A–I 模块
                </button>
                {SYLLABUS_MODULES.map((m) => (
                  <button
                    key={m.code}
                    type="button"
                    onClick={() => setModuleFilter(m.code)}
                    className={`px-2 py-0.5 rounded text-[10.5px] font-medium shrink-0 cursor-pointer transition-colors ${
                      moduleFilter === m.code
                        ? 'bg-[#E66F33] text-white font-semibold'
                        : 'bg-[#F7F9FE] text-[#262E5C] border border-[#E2E8F6] hover:border-[#3559E0]'
                    }`}
                  >
                    模块{m.code} · {m.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Two-Pane Chapter List + Chapter Inspector */}
            <div className="flex-1 min-h-0 grid grid-cols-12 overflow-hidden">
              {/* Left 5 cols: Filtered Chapter List */}
              <div className="col-span-5 border-r border-[#E2E8F6] overflow-y-auto p-3 space-y-1.5 bg-[#F3F5FC]">
                <div className="flex items-center justify-between px-1 pb-1 text-[11px] text-slate-500">
                  <span>共匹配 {filteredChapters.length} / 36 章</span>
                  <span>点击章节查看逐节与设备配置</span>
                </div>

                {filteredChapters.length === 0 ? (
                  <div className="py-12 text-center text-xs text-slate-500">
                    未找到匹配“{searchQuery}”的章节，请尝试清除筛选条件。
                  </div>
                ) : (
                  filteredChapters.map((ch) => {
                    const selected = activeChapter.no === ch.no;
                    return (
                      <button
                        key={ch.no}
                        type="button"
                        onClick={() => setSelectedChapterNo(ch.no)}
                        className={`w-full text-left px-3 py-2 rounded-lg border transition-all cursor-pointer ${
                          selected
                            ? 'bg-[#323D7A] text-white border-[#323D7A] shadow-xs'
                            : 'bg-white text-[#22284E] border-[#E2E8F6] hover:border-[#3559E0]/60'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5 min-w-0">
                            <span
                              className={`px-1.5 py-0.5 rounded text-[9.5px] font-mono-num font-bold shrink-0 ${
                                LEVEL_BADGE_STYLE[ch.level]
                              }`}
                            >
                              {ch.level}
                            </span>
                            <span
                              className={`text-[10.5px] font-mono-num font-bold shrink-0 ${
                                selected ? 'text-[#E66F33]' : 'text-[#3559E0]'
                              }`}
                            >
                              第{ch.no}章
                            </span>
                            <span className="text-xs font-bold truncate">{ch.title}</span>
                          </div>
                          {ch.badge && (
                            <span
                              className={`px-1.5 py-0.5 rounded text-[9px] font-bold shrink-0 ${
                                selected
                                  ? 'bg-white/20 text-[#FFB894]'
                                  : 'bg-[#FFF8F4] text-[#C84300] border border-[#E66F33]/30'
                              }`}
                            >
                              {ch.badge}
                            </span>
                          )}
                        </div>
                        <div
                          className={`mt-1 flex items-center justify-between text-[10px] ${
                            selected ? 'text-[#B8CAFF]' : 'text-slate-500'
                          }`}
                        >
                          <span className="truncate">
                            模块 {ch.moduleCode} · {ch.zone}
                          </span>
                          <span className="font-mono-num shrink-0 ml-2">{ch.sections.length} 小节</span>
                        </div>
                      </button>
                    );
                  })
                )}
              </div>

              {/* Right 7 cols: Active Chapter Engineering Detail */}
              <div className="col-span-7 overflow-y-auto p-5 bg-white flex flex-col justify-between gap-4">
                <div className="space-y-4">
                  <div className="pb-3 border-b border-[#E2E8F6]">
                    <div className="flex items-center gap-2 text-[11px] font-semibold text-slate-500">
                      <span
                        className={`px-2 py-0.5 rounded font-mono-num font-bold ${
                          LEVEL_BADGE_STYLE[activeChapter.level]
                        }`}
                      >
                        {activeChapter.level} 能力层级
                      </span>
                      <span className="px-2 py-0.5 rounded bg-[#F7F9FE] border border-[#E2E8F6] text-[#262E5C] font-bold">
                        模块 {activeChapter.moduleCode} · {activeChapter.moduleName}
                      </span>
                      <span>{activeChapter.part}</span>
                    </div>
                    <h3 className="text-lg font-bold text-[#262E5C] mt-2">
                      第 {activeChapter.no} 章 · {activeChapter.title}
                    </h3>
                  </div>

                  {/* 3 Engineering Binding Cards: Zone, Hardware, Software Baseline */}
                  <div className="grid grid-cols-3 gap-2.5">
                    <div className="bg-[#F7F9FE] border border-[#E2E8F6] rounded-lg p-2.5">
                      <div className="flex items-center gap-1 text-[10.5px] font-bold text-[#262E5C]">
                        <MapPin className="w-3.5 h-3.5 text-[#E66F33]" />
                        <span>实训区域</span>
                      </div>
                      <p className="text-xs text-[#22284E] font-medium mt-1 leading-snug">
                        {activeChapter.zone}
                      </p>
                    </div>
                    <div className="bg-[#F7F9FE] border border-[#E2E8F6] rounded-lg p-2.5">
                      <div className="flex items-center gap-1 text-[10.5px] font-bold text-[#262E5C]">
                        <Wrench className="w-3.5 h-3.5 text-[#3559E0]" />
                        <span>配套真机 / 环境</span>
                      </div>
                      <p className="text-xs text-[#22284E] mt-1 leading-snug">
                        {activeChapter.hardware}
                      </p>
                    </div>
                    <div className="bg-[#F7F9FE] border border-[#E2E8F6] rounded-lg p-2.5">
                      <div className="flex items-center gap-1 text-[10.5px] font-bold text-[#262E5C]">
                        <Cpu className="w-3.5 h-3.5 text-[#7862E8]" />
                        <span>软件版本基线</span>
                      </div>
                      <p className="text-xs text-[#22284E] mt-1 leading-snug font-mono-num">
                        {activeChapter.software}
                      </p>
                    </div>
                  </div>

                  {/* Subsections List */}
                  <div>
                    <div className="text-xs font-bold text-[#262E5C] mb-2 flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-[#3559E0]" />
                      <span>本章逐节课程内容与实操任务（共 {activeChapter.sections.length} 节）</span>
                    </div>
                    <div className="grid grid-cols-1 gap-1.5">
                      {activeChapter.sections.map((sec) => {
                        const isPractical = sec.includes('实操任务');
                        return (
                          <div
                            key={sec}
                            className={`px-3 py-2 rounded border text-xs flex items-start gap-2 ${
                              isPractical
                                ? 'bg-[#FFF8F4] border-[#E66F33]/45 text-[#C84300] font-semibold'
                                : 'bg-white border-[#E2E8F6] text-[#22284E]'
                            }`}
                          >
                            <CheckCircle2
                              className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                                isPractical ? 'text-[#E66F33]' : 'text-[#3559E0]'
                              }`}
                            />
                            <span>{sec}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {activeChapter.deliverable && (
                  <div className="bg-[#323D7A] text-white rounded-lg p-3.5 flex items-start gap-2.5">
                    <Sparkles className="w-4 h-4 text-[#E66F33] shrink-0 mt-0.5" />
                    <div className="text-xs leading-relaxed">
                      <span className="font-bold text-[#E66F33]">能力落点与考核交付物：</span>
                      <span className="text-slate-100">{activeChapter.deliverable}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: L1-L6 Capability Coordinate x P1-P4 Job Families & Certification */}
        {activeTab === 'levels' && (
          <div className="flex-1 min-h-0 overflow-y-auto p-5 space-y-5 bg-[#F3F5FC]">
            {/* L1-L6 Public Coordinate */}
            <section>
              <div className="flex items-center justify-between mb-2.5">
                <h3 className="text-sm font-bold text-[#262E5C]">
                  一、培养体系公共坐标：L1—L6 六级能力层级与可核验跃迁门槛
                </h3>
                <span className="text-[11px] text-slate-500">
                  每级内部再分四档掌握度：认知 / 操作 / 独立交付 / 研发优化
                </span>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {CAPABILITY_LEVELS.map((lvl) => (
                  <div
                    key={lvl.code}
                    className="bg-white border border-[#E2E8F6] rounded-lg p-3 flex flex-col justify-between shadow-2xs"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5">
                          <span
                            className={`px-2 py-0.5 rounded text-xs font-mono-num font-bold ${
                              LEVEL_BADGE_STYLE[lvl.code]
                            }`}
                          >
                            {lvl.code}
                          </span>
                          <span className="text-xs font-bold text-[#262E5C]">{lvl.name}</span>
                        </div>
                        <span className="text-[10.5px] font-mono-num text-[#3559E0] font-semibold">
                          {lvl.chapters}
                        </span>
                      </div>
                      <p className="text-[11.5px] text-[#22284E] mt-2 leading-snug">
                        <strong className="text-[#262E5C]">能力命题：</strong>
                        {lvl.proposition}
                      </p>
                      <p className="text-[11px] text-slate-600 mt-1.5 bg-[#F7F9FE] border border-[#E2E8F6] rounded p-2 leading-snug">
                        <strong className="text-[#E66F33]">跃迁门槛：</strong>
                        {lvl.threshold}
                      </p>
                    </div>
                    <div className="mt-2 pt-2 border-t border-[#E2E8F6]/60 flex items-center justify-between text-[10.5px]">
                      <span className="text-slate-500">21天基础班：{lvl.base21Coverage}</span>
                      <span className="font-bold text-[#3559E0]">{lvl.certTier}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* P1-P4 Job Families & Salary Bands + Certification Weights */}
            <div className="grid grid-cols-12 gap-4">
              <div className="col-span-7 bg-white border border-[#E2E8F6] rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-bold text-[#262E5C]">
                    二、P1—P4 岗位族群、能力层级与新一线参考薪资带
                  </h3>
                  <span className="text-[10.5px] text-slate-500">2026年11月公开招聘口径（非承诺）</span>
                </div>
                <div className="space-y-2.5">
                  {JOB_FAMILIES.map((jf) => (
                    <div
                      key={jf.code}
                      className="border border-[#E2E8F6] rounded-lg p-2.5 bg-[#F7F9FE]"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="px-1.5 py-0.5 rounded bg-[#323D7A] text-white text-[10.5px] font-mono-num font-bold">
                            {jf.code}
                          </span>
                          <span className="text-xs font-bold text-[#262E5C]">{jf.title}</span>
                          <span className="text-[10.5px] text-slate-500">· {jf.classType}</span>
                        </div>
                        <span className="text-xs font-mono-num font-bold text-[#E66F33]">
                          {jf.salaryRange}
                        </span>
                      </div>
                      {/* Salary visual bar */}
                      <div className="mt-1.5 h-2 bg-[#E2E8F6] rounded-full overflow-hidden relative">
                        <div
                          className="h-full bg-digitwin-gradient rounded-full"
                          style={{
                            marginLeft: `${(jf.salaryMin / 40) * 100}%`,
                            width: `${((jf.salaryMax - jf.salaryMin) / 40) * 100}%`,
                          }}
                        />
                      </div>
                      <div className="mt-1.5 flex items-center justify-between gap-2 text-[11px] text-slate-600">
                        <span className="truncate">{jf.roles}</span>
                        <span className="shrink-0 font-semibold text-[#3559E0]">
                          {jf.levelCoverage}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="col-span-5 flex flex-col gap-4">
                {/* 工信部教考中心认证权重 */}
                <div className="bg-white border border-[#E2E8F6] rounded-lg p-4">
                  <h3 className="text-sm font-bold text-[#262E5C] mb-2.5">
                    三、工信部教考中心《具身智能机器人应用技术员》等级权重
                  </h3>
                  <div className="space-y-2">
                    {CERT_WEIGHT_TABLE.map((c) => (
                      <div key={c.tier} className="bg-[#F7F9FE] border border-[#E2E8F6] rounded p-2.5">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-[#262E5C]">
                            {c.tier} · {c.positioning}
                          </span>
                          <span className="text-[10px] font-semibold text-[#E66F33]">{c.level}</span>
                        </div>
                        <div className="text-[11px] font-mono-num text-[#3559E0] font-semibold mt-1">
                          技能权重：{c.weights}
                        </div>
                        <div className="text-[10px] text-slate-500 mt-0.5">申报：{c.eligibility}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 四家本体课程整合 */}
                <div className="bg-white border border-[#E2E8F6] rounded-lg p-4 flex-1">
                  <h3 className="text-sm font-bold text-[#262E5C] mb-2">
                    四、四家头部本体厂商课程资源整合（32→36章）
                  </h3>
                  <div className="grid grid-cols-2 gap-2">
                    {FOUR_PARTNERS_INTEGRATION.map((p) => (
                      <div key={p.partner} className="bg-[#F7F9FE] border border-[#E2E8F6] rounded p-2">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-[#262E5C]">{p.partner}</span>
                          <span className="text-[9.5px] text-[#E66F33] font-semibold">{p.parts}</span>
                        </div>
                        <div className="text-[10px] font-semibold text-[#3559E0] mt-0.5">{p.focus}</div>
                        <p className="text-[10px] text-slate-600 mt-0.5 leading-snug">{p.highlights}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: 21-Day Delivery Rhythm (80% Sim / 20% Real) x 1+1 Regional Replication */}
        {activeTab === 'delivery' && (
          <div className="flex-1 min-h-0 overflow-y-auto p-5 space-y-5 bg-[#F3F5FC]">
            {/* Core Principle Banner */}
            <div className="bg-[#323D7A] text-white rounded-xl p-4 grid grid-cols-12 gap-4 items-center">
              <div className="col-span-4 border-r border-white/15 pr-4">
                <div className="text-[11px] text-[#E66F33] font-bold">核心教学工程原则</div>
                <div className="text-2xl font-mono-num font-bold mt-0.5">
                  仿真 80% <span className="text-[#B8CAFF] text-base">/</span> 真机 20%
                </div>
                <p className="text-[11px] text-slate-300 mt-1">
                  把昂贵的真机时间留给第 3 周关键验证节点，确保每位学员上真机前已被仿真充分“预热”。
                </p>
              </div>
              <div className="col-span-8 grid grid-cols-3 gap-3">
                {[
                  { k: '50 人标准班并发', v: '10组×5人×7轮矩阵轮转（机械臂/四足/人形/数采/工业/仿真GPU/理论研讨）' },
                  { k: '三步固定质量机制', v: '先理论 → 后实训 → 再验收；逐台开班验收，安全项一票否决' },
                  { k: '四类结业必交物', v: 'D14 仿真闭环 Demo #1 + D21 结业 Demo #2 + 技术报告 + 失败归因档案' },
                ].map((box) => (
                  <div key={box.k} className="bg-white/10 rounded-lg p-2.5 border border-white/10">
                    <div className="text-xs font-bold text-[#B8CAFF]">{box.k}</div>
                    <p className="text-[10.5px] text-slate-200 mt-1 leading-snug">{box.v}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 21-Day Three-Week Rhythm */}
            <section>
              <h3 className="text-sm font-bold text-[#262E5C] mb-2.5">
                一、21 天基础班教学节奏（D1—D21 精准推进至 L1—L3 + 触达 L4 执行档）
              </h3>
              <div className="grid grid-cols-3 gap-3.5">
                {TWENTY_ONE_DAY_WEEKS.map((w, idx) => (
                  <div
                    key={w.week}
                    className="bg-white border border-[#E2E8F6] rounded-lg p-3.5 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span
                          className={`px-2 py-0.5 rounded text-xs font-mono-num font-bold text-white ${
                            idx === 2 ? 'bg-[#E66F33]' : idx === 1 ? 'bg-[#3559E0]' : 'bg-[#323D7A]'
                          }`}
                        >
                          {w.week}
                        </span>
                        <span className="text-[10.5px] font-semibold text-slate-500">{w.ratio}</span>
                      </div>
                      <div className="text-xs font-bold text-[#262E5C] mt-2">{w.phase}</div>
                      <ul className="mt-2.5 space-y-1.5">
                        {w.days.map((d) => (
                          <li key={d} className="text-[11px] text-[#22284E] flex items-start gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#3559E0] shrink-0 mt-0.5" />
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="mt-3 pt-2.5 border-t border-[#E2E8F6]/60 bg-[#FFF8F4] rounded p-2 text-[11px] text-[#C84300] font-medium">
                      阶段里程碑：{w.milestone}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* "1+1" Regional Light-Asset Replication Model */}
            <section className="bg-white border border-[#E2E8F6] rounded-xl p-4">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h3 className="text-sm font-bold text-[#262E5C]">
                    {isXiongan
                      ? '二、“1+1”属地轻资产复制模式——赋能区域中心枢纽辐射周边院校网络'
                      : '二、“1+1”属地轻资产复制模式——赋能重庆中心枢纽辐射成渝双城经济圈'}
                  </h3>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    {isXiongan
                      ? '一次重资产投入（区域旗舰创训中心），联动周边合作高校与区县院校多点轻资产开班，实现“统一标准、统一师资、统一认证”。'
                      : '一次重资产投入（重庆旗舰创训中心），联动川渝高校与区县院校多点轻资产开班，实现“统一标准、统一师资、统一认证”。'}
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded bg-[#FFF8F4] border border-[#E66F33]/35 text-[#C84300] text-[11px] font-bold shrink-0">
                  高校 + 企业双轮驱动
                </span>
              </div>

              <div className="grid grid-cols-3 gap-3.5">
                {ONE_PLUS_ONE_STEPS.map((st, idx) => (
                  <div
                    key={st.step}
                    className={`rounded-lg p-3 border ${
                      idx === 1
                        ? 'bg-[#323D7A] text-white border-[#323D7A]'
                        : 'bg-[#F7F9FE] text-[#22284E] border-[#E2E8F6]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`text-xs font-bold ${
                          idx === 1 ? 'text-[#E66F33]' : 'text-[#262E5C]'
                        }`}
                      >
                        {st.step}
                      </span>
                      <span
                        className={`px-1.5 py-0.5 rounded text-[10px] font-mono-num font-bold ${
                          idx === 1 ? 'bg-white/15 text-[#B8CAFF]' : 'bg-[#3559E0] text-white'
                        }`}
                      >
                        {st.level}
                      </span>
                    </div>
                    <div
                      className={`text-[10.5px] font-semibold mt-1.5 ${
                        idx === 1 ? 'text-[#B8CAFF]' : 'text-[#3559E0]'
                      }`}
                    >
                      承担主体：{st.owner}
                    </div>
                    <p
                      className={`text-[11px] mt-1.5 leading-relaxed ${
                        idx === 1 ? 'text-slate-200' : 'text-slate-600'
                      }`}
                    >
                      {st.content}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
};
