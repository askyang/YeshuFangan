import React, { useState } from 'react';
import { ArrowRight, Building2, Compass, Cpu, Factory, Layers, ShieldCheck, Users } from 'lucide-react';
import { DualCityBackdrop } from '../DualCityBackdrop';
import { useDeckEdition } from '../../context/DeckEditionContext';

export const Slide01Cover: React.FC = () => {
  const { edition, isXiongan, isXionganExec, isUniversity } = useDeckEdition();

  /* ==========================================================================
   * 1. UNIVERSITY EDITION — Light Archival Academic Monograph Cover
   * ======================================================================== */
  if (isUniversity) {
    return (
      <div
        data-edition={edition}
        className="relative w-full h-full flex flex-col justify-between p-10 xl:p-12 overflow-hidden bg-[#FAF8F2] text-[#1B254A]"
      >
        {/* Top Academic Double-Hairline Bar */}
        <div className="absolute top-0 inset-x-0 h-[3px] bg-[#1B254A]" />
        <div className="absolute top-[5px] inset-x-0 h-px bg-[#CC5B24]/70" />

        <DualCityBackdrop variant="cover" />

        {/* Masthead */}
        <div className="relative z-10 flex items-center justify-between border-b border-[#DCD5C7] pb-4">
          <div className="flex items-center gap-2.5 text-xs tracking-[0.14em] text-[#4C4A44] font-semibold">
            <span className="inline-block w-2 h-2 bg-[#CC5B24]" />
            <span>雄安新区首批疏解高校 · 具身智能产教融合合作方案</span>
          </div>
          <div className="flex items-center gap-4 text-xs font-mono-num text-[#5C5952] tracking-wider">
            <span>2026.12 ｜ 雄安高校专版 V1.1</span>
            <div className="pl-3.5 border-l border-[#DCD5C7] flex items-center">
              <img
                src="/assets/aistudio/__logo1_d5ea5564.png"
                alt="Digitwin 孪数科技"
                className="h-[34px] w-auto object-contain select-none"
              />
            </div>
          </div>
        </div>

        {/* Left-Aligned Monumental Academic Serif Headline */}
        <div className="relative z-10 my-auto max-w-[720px]">
          <p className="text-[11px] font-semibold tracking-[0.22em] text-[#2547BD] mb-3.5 font-mono-num uppercase">
            EMBODIED AI INDUSTRY-EDUCATION FUSION · ACADEMIC EDITION
          </p>
          <h1 className="font-serif-editorial text-[42px] xl:text-[48px] font-bold tracking-tight text-[#1B254A] leading-[1.18]">
            具身智能训练场
            <br />
            <span className="text-[#2547BD]">雄安高校产教融合合作方案</span>
          </h1>
          <div className="flex items-center gap-2 my-6">
            <span className="w-12 h-[2px] bg-[#CC5B24]" />
            <span className="w-24 h-px bg-[#1B254A]/35" />
          </div>
          <p className="text-[17px] xl:text-[18px] text-[#1B254A] font-semibold leading-relaxed">
            面向北京交通大学 · 北京科技大学 · 北京林业大学 · 中国地质大学（北京）雄安校区
          </p>
          <p className="mt-2.5 text-[13.5px] text-[#55524B] max-w-[660px] leading-relaxed">
            以已投运的「设备 · 场景 · 存储 · 基地 · 培训」五大共享资源，精准对接高校实习实训、科研课题与算力需求，打通校企联合研发与央国企高质量就业出口
          </p>
        </div>

        {/* Bottom 4-Column Academic Monograph Catalog Table */}
        <div className="relative z-10 grid grid-cols-4 border-t border-b border-[#D5CEBF] bg-[#FAF8F2]/90 py-3.5">
          <div className="pr-4 border-r border-[#DFD9CD]">
            <div className="text-[10.5px] font-mono-num tracking-wider text-[#6E6A61] mb-1">
              01 · 我方五大核心资源
            </div>
            <div className="text-[15px] font-bold text-[#1B254A]">设备·场景·存储·基地·培训</div>
            <div className="text-[11px] text-[#5C5952] mt-0.5">7万㎡基地+1000㎡实景已投运</div>
          </div>
          <div className="px-4 border-r border-[#DFD9CD]">
            <div className="text-[10.5px] font-mono-num tracking-wider text-[#6E6A61] mb-1">
              02 · 高校四大刚需
            </div>
            <div className="text-[15px] font-bold text-[#1B254A]">实习·实训·课题·算力</div>
            <div className="text-[11px] text-[#5C5952] mt-0.5">免重资产自建 · 数量质量并重</div>
          </div>
          <div className="px-4 border-r border-[#DFD9CD]">
            <div className="text-[10.5px] font-mono-num tracking-wider text-[#6E6A61] mb-1">
              03 · 三大校企合作模式
            </div>
            <div className="text-[15px] font-bold text-[#1B254A]">实践 · 研发 · 硕博讲师</div>
            <div className="text-[11px] text-[#5C5952] mt-0.5">高阶实训 · 联合课题 · 双师共建</div>
          </div>
          <div className="pl-4">
            <div className="text-[10.5px] font-mono-num tracking-wider text-[#6E6A61] mb-1">
              04 · 高质量就业出口
            </div>
            <div className="text-[15px] font-bold text-[#CC5B24]">央国企 & 500强直通</div>
            <div className="text-[11px] text-[#5C5952] mt-0.5">真实产线联合研发 · 定向实习录用</div>
          </div>
        </div>
      </div>
    );
  }

  /* ==========================================================================
   * 2A. XIONG'AN CONCISE EXECUTIVE EDITION (V3.3) — Back-Row High-Impact Cover
   * ======================================================================== */
  if (isXionganExec) {
    return (
      <div
        data-edition={edition}
        className="relative w-full h-full flex flex-col justify-between p-11 xl:p-12 overflow-hidden bg-[#141D40] text-white"
      >
        <div className="absolute top-0 inset-x-0 h-[3.5px] bg-[#2B50D8]" />
        <div className="absolute top-0 left-0 w-44 h-[3.5px] bg-[#E66F33]" />

        <DualCityBackdrop variant="cover" />

        {/* Top Institutional Blueprint Bar */}
        <div className="relative z-10 flex items-center justify-between border-b border-white/15 pb-4">
          <div className="flex items-center gap-3 text-[14px] tracking-[0.14em] text-[#D8E5FF] font-semibold">
            <span className="inline-block w-2.5 h-2.5 bg-[#E66F33]" />
            <span>国家具身智能战略 · 雄安示范 → 区域复制</span>
          </div>
          <div className="flex items-center gap-4 text-[13.5px] font-mono-num text-[#D8E5FF] tracking-wider">
            <span>2026年12月 ｜ 雄安精简汇报版 V3.3</span>
            <div className="bg-white rounded px-2.5 py-1 border border-white/30 flex items-center justify-center">
              <img
                src="/assets/aistudio/__logo1_d5ea5564.png"
                alt="Digitwin 孪数科技"
                className="h-[34px] w-auto object-contain select-none"
              />
            </div>
          </div>
        </div>

        {/* Main Hero Headline — Clean, High-Impact, Zero Clutter */}
        <div className="relative z-10 my-auto max-w-[820px]">
          <p className="text-[13px] font-semibold tracking-[0.22em] text-[#8EB0FF] mb-4 font-mono-num">
            EMBODIED AI TRAINING FIELD · XIONG&apos;AN FLAGSHIP STANDARD
          </p>
          <h1 className="text-[52px] xl:text-[58px] font-bold tracking-tight text-white leading-[1.15]">
            具身智能训练场
            <br />
            <span className="text-[#B8CEFF]">雄安建设与运营标准方案</span>
          </h1>
          <div className="flex items-center gap-2 my-7">
            <span className="w-14 h-[4px] bg-[#E66F33]" />
            <span className="w-32 h-[4px] bg-[#2B50D8]" />
          </div>
          <p className="text-[24px] xl:text-[26px] text-white font-semibold leading-snug tracking-wide">
            <span className="text-[#F4935E] font-bold">训人 · 训机器 · 训模型</span>
            <span className="mx-3.5 text-white/40">|</span>
            <span className="text-white font-bold">可信高质量数据</span>
          </p>
        </div>

        {/* Bottom 4-Column Architectural Spec Strip — Large Back-Row Typography */}
        <div className="relative z-10 grid grid-cols-4 gap-6 pt-5 border-t border-white/25">
          <div>
            <div className="text-[12.5px] font-mono-num text-[#8EB0FF] font-semibold mb-1.5">
              01 · 旗舰样板底座
            </div>
            <div className="text-[20px] xl:text-[22px] font-bold font-mono-num text-white leading-tight">
              7万㎡ / 1000㎡核心
            </div>
            <div className="text-[13px] text-[#D2DFFA] mt-1">多形态异构本体 · 已投运</div>
          </div>
          <div className="border-l border-white/20 pl-5">
            <div className="text-[12.5px] font-mono-num text-[#8EB0FF] font-semibold mb-1.5">
              02 · 确权加密平台
            </div>
            <div className="text-[20px] xl:text-[22px] font-bold text-white leading-tight">
              OPC数据可信空间
            </div>
            <div className="text-[13px] text-[#D2DFFA] mt-1">采集即加密 · 平台不见明文</div>
          </div>
          <div className="border-l border-white/20 pl-5">
            <div className="text-[12.5px] font-mono-num text-[#8EB0FF] font-semibold mb-1.5">
              03 · 实景生态共建
            </div>
            <div className="text-[20px] xl:text-[22px] font-bold font-mono-num text-white leading-tight">
              7大行业已落位
            </div>
            <div className="text-[13px] text-[#D2DFFA] mt-1">央国企与500强联合实训</div>
          </div>
          <div className="border-l border-white/20 pl-5">
            <div className="text-[12.5px] font-mono-num text-[#8EB0FF] font-semibold mb-1.5">
              04 · 标准快建周期
            </div>
            <div className="text-[20px] xl:text-[22px] font-bold font-mono-num text-[#F4935E] leading-tight">
              90天标准复刻
            </div>
            <div className="text-[13px] text-[#D2DFFA] mt-1">雄安示范引领 · 模块化复制</div>
          </div>
        </div>
      </div>
    );
  }

  /* ==========================================================================
   * 2B. XIONG'AN STANDARD EDITION (V3.2) — Original Full Architectural Blueprint Cover
   * ======================================================================== */
  if (isXiongan) {
    return (
      <div
        data-edition={edition}
        className="relative w-full h-full flex flex-col justify-between p-10 xl:p-12 overflow-hidden bg-[#141D40] text-white"
      >
        <div className="absolute top-0 inset-x-0 h-[3px] bg-[#2B50D8]" />
        <div className="absolute top-0 left-0 w-36 h-[3px] bg-[#E66F33]" />

        <DualCityBackdrop variant="cover" />

        {/* Top Institutional Blueprint Bar */}
        <div className="relative z-10 flex items-center justify-between border-b border-white/15 pb-4">
          <div className="flex items-center gap-2.5 text-xs tracking-[0.15em] text-[#C8D7FA] font-semibold">
            <span className="inline-block w-2 h-2 bg-[#E66F33]" />
            <span>国家具身智能战略 · 雄安示范 → 区域复制</span>
          </div>
          <div className="flex items-center gap-4 text-xs font-mono-num text-[#C8D7FA] tracking-wider">
            <span>2026年12月 ｜ 雄安示范标准建设版</span>
            <div className="bg-white rounded-[3px] px-2.5 py-1 flex items-center justify-center">
              <img
                src="/assets/aistudio/__logo1_d5ea5564.png"
                alt="Digitwin 孪数科技"
                className="h-[32px] w-auto object-contain select-none"
              />
            </div>
          </div>
        </div>

        {/* Main Hero Headline — Original Full Standard Edition */}
        <div className="relative z-10 my-auto max-w-[700px]">
          <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8EB0FF] mb-3 font-mono-num">
            EMBODIED AI TRAINING FIELD · XIONG&apos;AN FLAGSHIP STANDARD
          </p>
          <h1 className="text-4xl xl:text-[46px] font-bold tracking-tight text-white leading-[1.16]">
            具身智能训练场
            <br />
            <span className="text-[#B8CEFF]">雄安建设与运营标准方案</span>
          </h1>
          <div className="flex items-center gap-1.5 my-5">
            <span className="w-10 h-[3px] bg-[#E66F33]" />
            <span className="w-24 h-[3px] bg-[#2B50D8]" />
          </div>
          <p className="text-[17px] xl:text-[18.5px] text-white/95 font-medium leading-relaxed">
            训人 · 训机器 · 训模型 —— 以可信高质量数据集为核心的训练场生产系统
          </p>
          <p className="mt-2.5 text-[13.5px] text-[#C8D7FA]/90 max-w-[640px] leading-relaxed">
            依托雄安新区已投运旗舰基地与标准化生产系统，面向重点产业区域复制“培训人 → 留下人 → 服务产业 → 聚集产业”高质量聚产闭环
          </p>
        </div>

        {/* Bottom 4-Column Architectural Spec Strip */}
        <div className="relative z-10 grid grid-cols-4 gap-5 pt-4 border-t border-white/20">
          <div>
            <div className="text-[10.5px] font-mono-num text-[#8EB0FF] mb-1">
              01 · 旗舰样板底座
            </div>
            <div className="text-[15.5px] font-bold font-mono-num text-white">
              7万㎡ / 1000㎡核心
            </div>
            <div className="text-[11px] text-[#C8D7FA]/85 mt-0.5">多形态异构本体 · 已实景投运</div>
          </div>
          <div className="border-l border-white/15 pl-4">
            <div className="text-[10.5px] font-mono-num text-[#8EB0FF] mb-1">
              02 · 确权加密平台
            </div>
            <div className="text-[15.5px] font-bold text-white">
              OPC数据可信空间
            </div>
            <div className="text-[11px] text-[#C8D7FA]/85 mt-0.5">采集即加密 · 平台不见明文</div>
          </div>
          <div className="border-l border-white/15 pl-4">
            <div className="text-[10.5px] font-mono-num text-[#8EB0FF] mb-1">
              03 · 实景生态共建
            </div>
            <div className="text-[15.5px] font-bold font-mono-num text-white">
              7大行业已落位
            </div>
            <div className="text-[11px] text-[#C8D7FA]/85 mt-0.5">央国企与世界500强联合实训</div>
          </div>
          <div className="border-l border-white/15 pl-4">
            <div className="text-[10.5px] font-mono-num text-[#8EB0FF] mb-1">
              04 · 标准快建周期
            </div>
            <div className="text-[15.5px] font-bold font-mono-num text-[#F4935E]">
              90天标准复刻
            </div>
            <div className="text-[11px] text-[#C8D7FA]/85 mt-0.5">雄安示范引领 · 模块化复制</div>
          </div>
        </div>
      </div>
    );
  }

  /* ==========================================================================
   * 3. CHONGQING SPECIAL EDITION — Obsidian-Zinc Industrial Editorial Cover
   * ======================================================================== */
  return (
    <div
      data-edition={edition}
      className="relative w-full h-full flex flex-col justify-between p-10 xl:p-12 overflow-hidden bg-[#101526] text-white"
    >
      {/* Crisp Dual-Tone Industrial Top Bar (Orange Dominant Lead) */}
      <div className="absolute top-0 inset-x-0 h-[3px] bg-[#2B4ED0]" />
      <div className="absolute top-0 left-0 w-72 h-[3px] bg-[#E66F33]" />

      <DualCityBackdrop variant="cover" />

      {/* Top Industrial Header */}
      <div className="relative z-10 flex items-center justify-between border-b border-white/15 pb-4">
        <div className="flex items-center gap-3 text-xs tracking-[0.16em] text-slate-200 font-semibold">
          <span className="inline-block w-3 h-3 bg-[#E66F33]" />
          <span>国家具身智能战略 · 雄安示范 → 重庆复制</span>
        </div>
        <div className="flex items-center gap-4 text-xs font-mono-num text-slate-300 tracking-wider">
          <span>2026年12月 ｜ 重庆专项汇报版</span>
          <div className="bg-white rounded-[3px] px-2.5 py-1 flex items-center justify-center">
            <img
              src="/assets/aistudio/__logo1_d5ea5564.png"
              alt="Digitwin 孪数科技"
              className="h-[32px] w-auto object-contain select-none"
            />
          </div>
        </div>
      </div>

      {/* Main Industrial Editorial Headline with Bold Orange Structural Spine */}
      <div className="relative z-10 my-auto max-w-[700px] pl-6 border-l-[3px] border-[#E66F33]">
        <p className="text-[11px] font-semibold tracking-[0.22em] text-[#F4935E] mb-3 font-mono-num">
          EMBODIED AI TRAINING FIELD · CHONGQING 33618 DUAL-HUB
        </p>
        <h1 className="text-4xl xl:text-[46px] font-bold tracking-tight text-white leading-[1.15]">
          具身智能训练场产品与
          <br />
          <span className="text-[#CBD8FF]">重庆落地汇报方案</span>
        </h1>
        <p className="mt-5 text-lg xl:text-[19px] text-white/95 font-medium leading-relaxed">
          训人 · 训机器 · 训模型 —— 以可信高质量数据集为核心的训练场生产系统
        </p>
        <p className="mt-2.5 text-sm text-slate-300/90 max-w-[640px] leading-relaxed">
          复制雄安新区已投运旗舰范式，锚定重庆“33618”现代制造业集群，跑通“培训人 → 留下人 → 服务产业 → 聚集产业”高质量聚产闭环
        </p>
      </div>

      {/* Bottom Industrial Spec-Sheet 4-Column Bar */}
      <div className="relative z-10 grid grid-cols-4 gap-4 pt-3">
        {[
          {
            idx: 'SPEC / 01',
            label: '旗舰样板底座',
            val: '7万㎡ / 1000㎡核心',
            sub: '多形态异构本体 · 已实景投运',
            highlight: false,
          },
          {
            idx: 'SPEC / 02',
            label: '确权加密平台',
            val: 'OPC数据可信空间',
            sub: '采集即加密 · 平台不见明文',
            highlight: false,
          },
          {
            idx: 'SPEC / 03',
            label: '实景生态共建',
            val: '7大行业已落位',
            sub: '央国企与世界500强联合实训',
            highlight: false,
          },
          {
            idx: 'SPEC / 04',
            label: '重庆快建周期',
            val: '90天标准复刻',
            sub: '赋能“33618”集群与成渝双核',
            highlight: true,
          },
        ].map((item) => (
          <div
            key={item.idx}
            className={`border-t-2 pt-2.5 ${
              item.highlight ? 'border-[#E66F33]' : 'border-white/25'
            }`}
          >
            <div className="flex items-center justify-between text-[10px] font-mono-num text-slate-400 mb-1">
              <span>{item.label}</span>
              <span className={item.highlight ? 'text-[#F4935E]' : 'text-slate-500'}>{item.idx}</span>
            </div>
            <div
              className={`text-[15.5px] font-bold font-mono-num ${
                item.highlight ? 'text-[#F4935E]' : 'text-white'
              }`}
            >
              {item.val}
            </div>
            <div className="text-[11px] text-slate-300/80 mt-0.5">{item.sub}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const Slide02Strategy: React.FC = () => {
  const { isXionganExec } = useDeckEdition();
  const [activeStage, setActiveStage] = useState<number>(1);

  if (isXionganExec) {
    const execStages = [
      { num: '01', title: '技术验证期', sub: '实验室演示', desc: '单点 Demo，难以进入真实工位' },
      { num: '02', title: '规模交付期（当前拐点）', sub: '2026H1 +432.1%', desc: '全球出货 2.5 万台，急需实景训练场' },
      { num: '03', title: '常态作业期', sub: '规模化进厂', desc: '多形态机器人稳定接入产线用工' },
    ];
    const execPolicies = [
      { code: '01', title: '“十五五”规划建议', tag: '顶层定调', desc: '前瞻布局具身智能，培育新质生产力', accent: 'blue' as const },
      { code: '02', title: '国务院“人工智能+”行动', tag: '产融结合', desc: '大模型深度融合先进制造与实体经济', accent: 'purple' as const },
      { code: '03', title: '工信部 & 国资委专项行动', tag: '刚性落点', desc: '真景训练人形机器人，沉淀合规数据集', accent: 'orange' as const },
    ];

    return (
      <div className="h-full flex flex-col gap-3">
        {/* Top 3-Stage Progression — Crisp & Large */}
        <div className="shrink-0 grid grid-cols-3 gap-3.5">
          {execStages.map((st, idx) => {
            const isActive = activeStage === idx;
            return (
              <button
                key={st.num}
                type="button"
                onClick={() => setActiveStage(idx)}
                className={`text-left px-4 py-2.5 rounded border transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#EEF3FE] text-[#141D40] border-[#2B50D8] ring-1 ring-[#2B50D8]/25'
                    : 'bg-[#F8FAFE] text-[#141D40] border-[#DDE5F5] hover:border-[#2B50D8]/50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`text-[12.5px] font-mono-num font-bold ${isActive ? 'text-[#E66F33]' : 'text-[#2B50D8]'}`}>
                    STAGE {st.num}
                  </span>
                  <span className={`text-[12.5px] font-mono-num font-bold ${isActive ? 'text-[#2B50D8]' : 'text-slate-500'}`}>
                    {st.sub}
                  </span>
                </div>
                <div className="text-[16px] font-bold text-[#141D40] mt-0.5 flex items-center gap-1.5">
                  <span>{st.title}</span>
                  {idx < 2 && <ArrowRight className="w-4 h-4 text-[#2B50D8]/60 shrink-0" />}
                </div>
                <p className="text-[13px] text-slate-600 mt-0.5 truncate">{st.desc}</p>
              </button>
            );
          })}
        </div>

        {/* Middle Split: 7:5 Executive Visual Hierarchy */}
        <div className="flex-1 min-h-0 grid grid-cols-12 gap-3.5">
          {/* Left 7 cols: 3 Big-Number Gap Cards */}
          <div className="col-span-7 flex flex-col gap-3 min-h-0">
            {[
              {
                icon: Users,
                color: '#E66F33',
                borderL: 'border-l-[#E66F33]',
                title: '缺人 · 复合型工程人才极度稀缺',
                sub: '急需“懂机器人 + 懂数据 + 懂产线”实战人才',
                hero: '约 100 万',
                heroSub: '全国具身人才缺口',
                chips: [
                  { k: '数采岗需求', v: '+769%', vc: 'text-[#E66F33]' },
                  { k: '训练师需求', v: '+2250%', vc: 'text-[#E66F33]' },
                  { k: '能力要求', v: '懂机+懂数+懂产', vc: 'text-[#141D40]' },
                ],
              },
              {
                icon: Layers,
                color: '#2B50D8',
                borderL: 'border-l-[#2B50D8]',
                title: '缺数据 · 真机数据 60 倍供需鸿沟',
                sub: '真机存量仅百万小时级，距离亿小时差距悬殊',
                hero: '60 倍缺口',
                heroSub: '百万 → 亿小时级',
                chips: [
                  { k: '合规存量', v: '50–100万h', vc: 'text-[#2B50D8]' },
                  { k: '遥操均价', v: '500–1000元/h', vc: 'text-[#141D40]' },
                  { k: '破局路径', v: '实训产数 · 降本60%', vc: 'text-[#2B50D8]' },
                ],
              },
              {
                icon: Factory,
                color: '#5A48C8',
                borderL: 'border-l-[#7862E8]',
                title: '缺场景 · 工业真工位亟需前置验证',
                sub: '真实产线停机代价高，亟需高保真试炼空间',
                hero: '2.5 万台+',
                heroSub: '2026H1 规模放量',
                chips: [
                  { k: '生产作业收入', v: '0.78亿美元', vc: 'text-[#5A48C8]' },
                  { k: '行业增速', v: '全场景第 1', vc: 'text-[#E66F33]' },
                  { k: '刚需基建', v: '1:1复刻真工位', vc: 'text-[#141D40]' },
                ],
              },
            ].map((gap) => {
              const Icon = gap.icon;
              return (
                <div
                  key={gap.title}
                  className={`flex-1 bg-[#F7F9FE] border border-[#DCE5F7] border-l-[4px] ${gap.borderL} rounded px-4 py-3 flex flex-col justify-between`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-[15.5px] font-bold" style={{ color: gap.color }}>
                        <Icon className="w-4 h-4 shrink-0" />
                        <span>{gap.title}</span>
                      </div>
                      <p className="text-[13.5px] text-slate-700 font-medium mt-1 truncate">{gap.sub}</p>
                    </div>
                    <div className="shrink-0 text-right pl-4 border-l border-[#D6E0F5]">
                      <div
                        className="text-[28px] font-extrabold font-mono-num leading-none"
                        style={{ color: gap.color }}
                      >
                        {gap.hero}
                      </div>
                      <div className="text-[12px] text-slate-500 font-medium mt-1">{gap.heroSub}</div>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2.5 pt-2 border-t border-[#E2E9F8]">
                    {gap.chips.map((c) => (
                      <div
                        key={c.k}
                        className="bg-white border border-[#E2E9F8] rounded px-2.5 py-1.5 flex items-center justify-between text-[12px]"
                      >
                        <span className="text-slate-500">{c.k}</span>
                        <span className={`font-mono-num font-bold ${c.vc}`}>{c.v}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right 5 cols: Crisp Policy Stack + Dual Pain Points */}
          <div className="col-span-5 flex flex-col gap-3 min-h-0">
            <div className="flex-1 bg-[#F2F6FF] border border-[#D0DFFA] rounded p-3.5 flex flex-col gap-2.5 min-h-0">
              <div className="shrink-0 flex items-center justify-between pb-2 border-b border-[#D4E1FA]">
                <div className="flex items-center gap-2 text-[14.5px] font-bold text-[#141D40]">
                  <Compass className="w-4 h-4 text-[#E66F33]" />
                  <span>国家战略顶层牵引</span>
                </div>
                <span className="text-[11.5px] font-bold text-[#2B50D8] bg-white border border-[#D0DFFA] px-2 py-0.5 rounded">
                  政策同向叠加
                </span>
              </div>

              <div className="flex-1 flex flex-col gap-2.5 min-h-0">
                {execPolicies.map((pol) => (
                  <div
                    key={pol.code}
                    className="flex-1 bg-white border border-[#D8E3FA] rounded px-3.5 py-2 flex flex-col justify-center"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <span
                          className={`text-[13px] font-mono-num font-extrabold ${
                            pol.accent === 'orange'
                              ? 'text-[#E66F33]'
                              : pol.accent === 'purple'
                                ? 'text-[#6A56D6]'
                                : 'text-[#2B50D8]'
                          }`}
                        >
                          {pol.code}
                        </span>
                        <span className="text-[14.5px] font-bold text-[#141D40] truncate">{pol.title}</span>
                      </div>
                      <span
                        className={`text-[11px] font-bold px-2 py-0.5 rounded shrink-0 ${
                          pol.accent === 'orange'
                            ? 'bg-[#FFF5EE] text-[#D45C20]'
                            : pol.accent === 'purple'
                              ? 'bg-[#F4F1FF] text-[#6A56D6]'
                              : 'bg-[#EEF3FE] text-[#2B50D8]'
                        }`}
                      >
                        {pol.tag}
                      </span>
                    </div>
                    <p className="text-[13px] text-slate-600 font-medium mt-1 truncate">{pol.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="shrink-0 bg-[#FFF8F4] border border-[#F2CEB8] rounded p-3.5">
              <div className="text-[14px] font-bold text-[#141D40] mb-2 flex items-center gap-2">
                <span className="w-2 h-2 bg-[#E66F33] inline-block" />
                <span>两大深层痛点诊断</span>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <div className="bg-white rounded p-2.5 border border-[#F2CEB8]">
                  <div className="text-[14px] font-bold text-[#141D40]">01 学术与工业脱节</div>
                  <p className="text-[12.5px] text-slate-600 mt-1 leading-snug">
                    重论文仿真 · 缺真产线与真机
                  </p>
                </div>
                <div className="bg-white rounded p-2.5 border border-[#F2CEB8]">
                  <div className="text-[14px] font-bold text-[#141D40]">02 算法与设备割裂</div>
                  <p className="text-[12.5px] text-slate-600 mt-1 leading-snug">
                    懂模型不懂运维 · 懂机电不懂数据
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const stages = [
    {
      num: '01',
      title: '技术验证期',
      sub: '实验室演示与单点突破',
      desc: '单任务 Demo 演示，非标环境泛化弱，尚无法进入真实工位。',
    },
    {
      num: '02',
      title: '规模交付期（当前拐点）',
      sub: '2026H1 全球出货 +432.1%',
      desc: '出货近 2.5 万台，生产作业场景收入 0.78 亿美元、增速第一，急需实景训练场补齐数据与人才。',
    },
    {
      num: '03',
      title: '常态作业期',
      sub: '真实产线规模化用工',
      desc: '多形态机器人稳定接入央国企与制造业产线，成为新质生产力核心要素。',
    },
  ];

  const policies = [
    {
      code: '01',
      title: '“十五五”规划建议',
      tag: '顶层定调',
      desc: '明确前瞻布局具身智能、量子科技等未来产业，将具身智能确立为培育新质生产力的核心引擎。',
      accent: 'blue' as const,
    },
    {
      code: '02',
      title: '国务院“人工智能+”行动与未来产业机制',
      tag: '产融结合',
      desc: '深化大模型与先进制造业、实体经济融合，建立面向未来产业基础设施的长效投入增长机制。',
      accent: 'purple' as const,
    },
    {
      code: '03',
      title: '工信部 & 国资委 · 2026实景实训专项行动',
      tag: '刚性落点',
      desc: '明确要求在工业、能源、市政等真实作业场景系统训练人形机器人，沉淀高质量合规行业数据集。',
      accent: 'orange' as const,
    },
  ];

  return (
    <div className="h-full flex flex-col gap-3">
      {/* Top 3-Stage Industry Progression (Lightened Soft-Indigo Highlight for Current Stage) */}
      <div className="shrink-0 grid grid-cols-3 gap-3">
        {stages.map((st, idx) => {
          const isActive = activeStage === idx;
          return (
            <button
              key={st.num}
              type="button"
              onClick={() => setActiveStage(idx)}
              className={`text-left px-4 py-2.5 rounded border transition-colors cursor-pointer ${
                isActive
                  ? 'bg-[#EEF3FE] text-[#22284E] border-[#3559E0] shadow-2xs ring-1 ring-[#3559E0]/20'
                  : 'bg-[#F8FAFE] text-[#22284E] border-[#E2E8F6] hover:border-[#3559E0]/50'
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`text-xs font-mono-num font-bold ${
                    isActive ? 'text-[#E66F33]' : 'text-[#3559E0]'
                  }`}
                >
                  STAGE {st.num}
                </span>
                <span
                  className={`text-[11px] font-mono-num ${
                    isActive ? 'text-[#3559E0] font-semibold' : 'text-slate-500'
                  }`}
                >
                  {st.sub}
                </span>
              </div>
              <div className="text-[13.5px] font-bold text-[#262E5C] mt-0.5 flex items-center gap-1.5">
                <span>{st.title}</span>
                {idx < 2 && <ArrowRight className="w-3.5 h-3.5 text-[#3559E0]/60 shrink-0" />}
              </div>
              <p className="text-[11px] text-slate-600 mt-1 leading-snug">{st.desc}</p>
            </button>
          );
        })}
      </div>

      {/* Middle Split: Left 3 Balanced Industry Gap Cards, Right Zero-Gap Policy Stack + Pain Points */}
      <div className="flex-1 min-h-0 grid grid-cols-12 gap-3.5">
        {/* Left 7 cols: Three Structured Rigid Gap Cards (Zero Empty Void) */}
        <div className="col-span-7 flex flex-col gap-2.5 min-h-0">
          {/* Gap 1: Talent */}
          <div className="flex-1 bg-[#F7F9FE] border border-[#E2E8F6] border-l-[3.5px] border-l-[#E66F33] rounded px-4 py-3 flex flex-col justify-between gap-2">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-xs font-bold text-[#E66F33]">
                  <Users className="w-3.5 h-3.5 shrink-0" />
                  <span>缺人 · 复合型工程与运维人才极度稀缺</span>
                </div>
                <p className="text-[12px] text-slate-700 mt-1 leading-relaxed">
                  具身智能由实验室走向产线交付，急需兼具机器人运维、数据采集质检与策略部署能力的复合型工程人才，传统高校培养体系严重滞后。
                </p>
              </div>
              <div className="shrink-0 text-right pl-4 border-l border-[#DCE4F5]">
                <div className="text-[24px] font-bold font-mono-num text-[#E66F33] leading-none">
                  约 100 万
                </div>
                <div className="text-[10.5px] text-slate-500 mt-1">全国具身人才缺口</div>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[#E6ECF8]">
              <div className="bg-white border border-[#E6ECF8] rounded px-2.5 py-1 flex items-center justify-between text-[10.5px]">
                <span className="text-slate-500">数据采集岗需求</span>
                <span className="font-mono-num font-bold text-[#E66F33]">+769%</span>
              </div>
              <div className="bg-white border border-[#E6ECF8] rounded px-2.5 py-1 flex items-center justify-between text-[10.5px]">
                <span className="text-slate-500">标注/训练师需求</span>
                <span className="font-mono-num font-bold text-[#E66F33]">+2250%</span>
              </div>
              <div className="bg-white border border-[#E6ECF8] rounded px-2.5 py-1 flex items-center justify-between text-[10.5px]">
                <span className="text-slate-500">缺口核心结构</span>
                <span className="font-semibold text-[#262E5C]">懂机 + 懂数 + 懂产</span>
              </div>
            </div>
          </div>

          {/* Gap 2: Data */}
          <div className="flex-1 bg-[#F7F9FE] border border-[#E2E8F6] border-l-[3.5px] border-l-[#3559E0] rounded px-4 py-3 flex flex-col justify-between gap-2">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-xs font-bold text-[#3559E0]">
                  <Layers className="w-3.5 h-3.5 shrink-0" />
                  <span>缺数据 · 高质量真机数据存在 60 倍供需鸿沟</span>
                </div>
                <p className="text-[12px] text-slate-700 mt-1 leading-relaxed">
                  全国合规真机有效存量仅 50万–百万小时级，距离具身大模型训练所需亿小时级规模差距巨大，且单靠零散遥操成本居高不下。
                </p>
              </div>
              <div className="shrink-0 text-right pl-4 border-l border-[#DCE4F5]">
                <div className="text-[22px] font-bold font-mono-num text-[#3559E0] leading-none">
                  百万 → 亿h
                </div>
                <div className="text-[10.5px] text-slate-500 mt-1">约 60 倍真机缺口</div>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[#E6ECF8]">
              <div className="bg-white border border-[#E6ECF8] rounded px-2.5 py-1 flex items-center justify-between text-[10.5px]">
                <span className="text-slate-500">行业合规存量</span>
                <span className="font-mono-num font-bold text-[#3559E0]">50–100万h</span>
              </div>
              <div className="bg-white border border-[#E6ECF8] rounded px-2.5 py-1 flex items-center justify-between text-[10.5px]">
                <span className="text-slate-500">遥操采集均价</span>
                <span className="font-mono-num font-bold text-[#262E5C]">500–1000元/h</span>
              </div>
              <div className="bg-white border border-[#E6ECF8] rounded px-2.5 py-1 flex items-center justify-between text-[10.5px]">
                <span className="text-slate-500">核心破局路径</span>
                <span className="font-semibold text-[#3559E0]">实训即产数 · 降本60%</span>
              </div>
            </div>
          </div>

          {/* Gap 3: Scenarios */}
          <div className="flex-1 bg-[#F7F9FE] border border-[#E2E8F6] border-l-[3.5px] border-l-[#7862E8] rounded px-4 py-3 flex flex-col justify-between gap-2">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-xs font-bold text-[#5A48C8]">
                  <Factory className="w-3.5 h-3.5 shrink-0" />
                  <span>缺场景 · 工业与城市场景亟需高保真前置验证</span>
                </div>
                <p className="text-[12px] text-slate-700 mt-1 leading-relaxed">
                  真实工厂产线停机试错代价极高，本体厂商与算法团队普遍缺乏标准化、可复用、低风险的工业与城市实景试炼验证空间。
                </p>
              </div>
              <div className="shrink-0 text-right pl-4 border-l border-[#DCE4F5]">
                <div className="text-[22px] font-bold font-mono-num text-[#5A48C8] leading-none">
                  2.5万台+
                </div>
                <div className="text-[10.5px] text-slate-500 mt-1">2026H1 规模放量</div>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[#E6ECF8]">
              <div className="bg-white border border-[#E6ECF8] rounded px-2.5 py-1 flex items-center justify-between text-[10.5px]">
                <span className="text-slate-500">生产作业收入</span>
                <span className="font-mono-num font-bold text-[#5A48C8]">0.78 亿美元</span>
              </div>
              <div className="bg-white border border-[#E6ECF8] rounded px-2.5 py-1 flex items-center justify-between text-[10.5px]">
                <span className="text-slate-500">增速行业排名</span>
                <span className="font-semibold text-[#E66F33]">全场景第 1</span>
              </div>
              <div className="bg-white border border-[#E6ECF8] rounded px-2.5 py-1 flex items-center justify-between text-[10.5px]">
                <span className="text-slate-500">刚需基础设施</span>
                <span className="font-semibold text-[#262E5C]">前置复刻真工位</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right 5 cols: Lightened Airy National Policy Stack (Zero Empty Hole!) + Dual Pain Points */}
        <div className="col-span-5 flex flex-col gap-2.5 min-h-0">
          <div className="flex-1 bg-[#F2F6FF] border border-[#D4E0FA] rounded p-3.5 flex flex-col gap-2.5 min-h-0">
            <div className="shrink-0 flex items-center justify-between pb-2 border-b border-[#D8E3FA]">
              <div className="flex items-center gap-2 text-xs font-bold text-[#262E5C] tracking-wide">
                <Compass className="w-4 h-4 text-[#E66F33]" />
                <span>国家战略顶层牵引 · 新质生产力核心赛道</span>
              </div>
              <span className="text-[10px] font-semibold text-[#3559E0] bg-white border border-[#D4E0FA] px-2 py-0.5 rounded">
                政策同向叠加
              </span>
            </div>

            {/* 3 Evenly Distributed White Policy Cards — Zero Vertical Blank Space */}
            <div className="flex-1 flex flex-col gap-2 min-h-0">
              {policies.map((pol) => (
                <div
                  key={pol.code}
                  className="flex-1 bg-white border border-[#DCE5FA] rounded px-3 py-2 flex flex-col justify-center"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span
                        className={`text-[10.5px] font-mono-num font-bold ${
                          pol.accent === 'orange'
                            ? 'text-[#E66F33]'
                            : pol.accent === 'purple'
                              ? 'text-[#6A56D6]'
                              : 'text-[#3559E0]'
                        }`}
                      >
                        {pol.code}
                      </span>
                      <span className="text-[12px] font-bold text-[#262E5C] truncate">
                        {pol.title}
                      </span>
                    </div>
                    <span
                      className={`text-[9.5px] font-semibold px-1.5 py-0.5 rounded shrink-0 ${
                        pol.accent === 'orange'
                          ? 'bg-[#FFF5EE] text-[#D45C20]'
                          : pol.accent === 'purple'
                            ? 'bg-[#F4F1FF] text-[#6A56D6]'
                            : 'bg-[#EEF3FE] text-[#3559E0]'
                      }`}
                    >
                      {pol.tag}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600 mt-1 leading-snug">{pol.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Dual Structural Pain Points */}
          <div className="shrink-0 bg-[#FFF8F4] border border-[#F5D8C8] rounded p-3">
            <div className="text-xs font-bold text-[#262E5C] mb-2 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-[#E66F33] inline-block" />
              <span>产业深层痛点诊断（产教融合视角）</span>
            </div>
            <div className="grid grid-cols-2 gap-2.5 text-[11px]">
              <div className="bg-white rounded p-2.5 border border-[#F5D8C8]">
                <div className="font-bold text-[#262E5C]">01 学术与工业脱节</div>
                <p className="text-slate-600 mt-0.5 leading-snug">
                  高校重论文仿真、缺真实产线工艺与多品牌硬件实操。
                </p>
              </div>
              <div className="bg-white rounded p-2.5 border border-[#F5D8C8]">
                <div className="font-bold text-[#262E5C]">02 算法与设备割裂</div>
                <p className="text-slate-600 mt-0.5 leading-snug">
                  懂大模型不懂本体运维，懂机电集成不懂 VLA 数据工程。
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const Slide03TopDesign: React.FC = () => {
  const { isXiongan, isXionganExec, isUniversity } = useDeckEdition();

  const commercialSteps = [
    {
      idx: '01',
      tag: '培训人',
      title: '先落地实训基地',
      desc: isXionganExec
        ? '56门课程 + 实景工位，规模化开展真机实训'
        : '依托标准创训核心与56门课程，面向高校、社会与央国企规模化开展具身智能实景实训。',
      output: isXionganExec
        ? '年培认证 1400+ 人次 · 稳健现金流'
        : '年培养认证 1400+ 人次，奠定稳定现金流与人才池',
      accent: 'blue' as const,
      icon: Users,
    },
    {
      idx: '02',
      tag: '留下人',
      title: '筛选人才与 OPC 创业',
      desc: isXionganExec
        ? '以考评与赛事选拔人才，低成本算力扶持创业'
        : '通过实训考核与全球具身智能挑战赛/OPC大赛，甄选顶尖开发者入驻 OPC 社区并提供低成本数采算力与创业孵化。',
      output: isXionganExec
        ? '孵化 20+ OPC 超级个体与初创团队'
        : '孵化 20+ 具身智能超级个体与初创团队扎根本地',
      accent: 'blue' as const,
      icon: Cpu,
    },
    {
      idx: '03',
      tag: '服务产业',
      title: '输送央国企与链主产线',
      desc: isXionganExec
        ? '定向输送运维/数采/FAE工程师与定制场景模型'
        : isXiongan
          ? '定向为本地央国企、区域制造龙头输送急缺的运维/调试/数采/FAE 工程师及定制化场景模型。'
          : '定向为本地央国企、33618 制造龙头输送急缺的运维/调试/数采/FAE 工程师及定制化场景模型。',
      output: isXionganExec
        ? '交付 30+ 垂直场景二开与产线订单'
        : '交付 30+ 垂直场景二开订单，打通产业用工最后一公里',
      accent: 'purple' as const,
      icon: Building2,
    },
    {
      idx: '04',
      tag: '聚集产业',
      title: '以人才和场景反向聚产',
      desc: isXionganExec
        ? '凭“人才 + 数据 + 真景”磁吸本体与算法企业落户'
        : '凭“即插即用的人才供给 + 真实可信数据 + 开放实景场”，强力磁吸全国本体厂商、算法公司与集成商落户。',
      output: isXionganExec
        ? '跃升国家级具身智能区域产业集聚高地'
        : '从单一基地跃升为国家具身智能区域产业集聚高地',
      accent: 'orange' as const,
      icon: ShieldCheck,
    },
  ];

  return (
    <div className="h-full flex flex-col justify-between gap-3">
      {/* Top Split: Left Trident SVG Architecture, Right 4-Step Static Commercial Flywheel */}
      <div className="flex-1 min-h-0 grid grid-cols-12 gap-4">
        {/* Left 5 cols: Xiong'an Trident Model */}
        <div className="col-span-5 bg-[#F7F9FE] border border-[#E2E8F6] rounded p-4 flex flex-col justify-between">
          <div>
            <div className={`${isXionganExec ? 'text-[15.5px]' : 'text-xs'} font-bold text-[#141D40] tracking-wide`}>
              雄安已验证“三叉戟”载体协同范式
            </div>
            <p className={`${isXionganExec ? 'text-[12.5px]' : 'text-[11px]'} text-slate-500 mt-0.5`}>
              {isXionganExec ? '技术策源 · 实景实训 · 创业孵化三位一体' : '技术策源、实景实训与创业孵化三位一体，打破“建完闲置”魔咒'}
            </p>
          </div>

          {/* Crisp Softened Digitwin SVG Trident Diagram */}
          <svg viewBox="0 0 380 230" className="w-full h-auto my-1" role="img" aria-label="雄安三叉戟协同架构图">
            <defs>
              <linearGradient id="tridentGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#3559E0" />
                <stop offset="55%" stopColor="#7862E8" />
                <stop offset="100%" stopColor="#E66F33" />
              </linearGradient>
            </defs>
            {/* Connector paths */}
            <path d="M 190 54 L 190 120" stroke="#323D7A" strokeWidth="2.2" />
            <path d="M 190 95 L 72 95 L 72 128" fill="none" stroke="#3559E0" strokeWidth="1.8" />
            <path d="M 190 95 L 308 95 L 308 128" fill="none" stroke="#E66F33" strokeWidth="1.8" />
            <path d="M 72 192 L 190 212 L 308 192" fill="none" stroke="#7862E8" strokeWidth="1.5" strokeDasharray="4 3" />

            {/* Top Apex */}
            <rect x="64" y="6" width="252" height="48" rx="6" fill="#263166" />
            <rect x="64" y="6" width="252" height="4" rx="1.5" fill="url(#tridentGrad)" />
            <text x="190" y="29" textAnchor="middle" fill="#FFFFFF" fontSize={isXionganExec ? '14' : '12.5'} fontWeight="700">
              具身智能创新发展高地
            </text>
            <text x="190" y="46" textAnchor="middle" fill="#C9D8FF" fontSize={isXionganExec ? '11' : '10'}>
              {isUniversity
                ? '国家具身智能战略 · 雄安首批疏解高校产教协同'
                : isXionganExec
                  ? '雄安示范 → 区域标准化复制'
                  : isXiongan
                    ? '国家具身智能战略 · 雄安示范 → 区域标准化复制'
                    : '国家具身智能战略 · 雄安示范 × 重庆复制'}
            </text>

            {/* Left Prong */}
            <rect x="10" y="126" width="120" height="66" rx="5" fill="#FFFFFF" stroke="#3559E0" strokeWidth="1.6" />
            <text x="70" y="149" textAnchor="middle" fill="#141D40" fontSize={isXionganExec ? '13.5' : '12'} fontWeight="700">
              具身研究院
            </text>
            <text x="70" y="167" textAnchor="middle" fill="#475569" fontSize={isXionganExec ? '10.5' : '9.5'}>
              顶层标准 · 科研攻关
            </text>
            <text x="70" y="182" textAnchor="middle" fill="#2B50D8" fontSize={isXionganExec ? '10.5' : '9.5'} fontWeight="700">
              技术策源引擎
            </text>

            {/* Center Prong (Core Focus) */}
            <rect x="135" y="118" width="110" height="74" rx="5" fill="#EEF3FE" stroke="#2B50D8" strokeWidth="2" />
            <text x="190" y="143" textAnchor="middle" fill="#141D40" fontSize={isXionganExec ? '13.5' : '12'} fontWeight="700">
              AI 创训基地
            </text>
            <text x="190" y="161" textAnchor="middle" fill="#334155" fontSize={isXionganExec ? '10.5' : '9.5'}>
              1000㎡实景训练场
            </text>
            <text x="190" y="177" textAnchor="middle" fill="#2B50D8" fontSize={isXionganExec ? '10.5' : '9.5'} fontWeight="700">
              育人 + 训机 + 产数
            </text>

            {/* Right Prong */}
            <rect x="250" y="126" width="120" height="66" rx="5" fill="#FFF8F4" stroke="#E66F33" strokeWidth="1.6" />
            <text x="310" y="149" textAnchor="middle" fill="#141D40" fontSize={isXionganExec ? '13.5' : '12'} fontWeight="700">
              OPC 创新社区
            </text>
            <text x="310" y="167" textAnchor="middle" fill="#475569" fontSize={isXionganExec ? '10.5' : '9.5'}>
              可信模数空间 · 孵化
            </text>
            <text x="310" y="182" textAnchor="middle" fill="#E66F33" fontSize={isXionganExec ? '10.5' : '9.5'} fontWeight="700">
              留人创业引擎
            </text>

            <text x="190" y="224" textAnchor="middle" fill="#141D40" fontSize={isXionganExec ? '11.5' : '10'} fontWeight="700">
              可信数据底座 ＋ 联合认证体系打通三方协同
            </text>
          </svg>

          <div className="grid grid-cols-3 gap-2 pt-2.5 border-t border-[#E2E8F6] text-center">
            <div>
              <div className={`${isXionganExec ? 'text-[14px]' : 'text-[11px]'} font-bold text-[#141D40]`}>重资产共用</div>
              <div className={`${isXionganExec ? 'text-[12px]' : 'text-[10px]'} text-slate-500 mt-0.5`}>多形态本体共享</div>
            </div>
            <div>
              <div className={`${isXionganExec ? 'text-[14px]' : 'text-[11px]'} font-bold text-[#2B50D8]`}>轻资产创业</div>
              <div className={`${isXionganExec ? 'text-[12px]' : 'text-[10px]'} text-slate-500 mt-0.5`}>OPC 拎包研发</div>
            </div>
            <div>
              <div className={`${isXionganExec ? 'text-[14px]' : 'text-[11px]'} font-bold text-[#E66F33]`}>高确定招商</div>
              <div className={`${isXionganExec ? 'text-[12px]' : 'text-[10px]'} text-slate-500 mt-0.5`}>以才引产聚链</div>
            </div>
          </div>
        </div>

        {/* Right 7 cols: 4-Step Commercial Logic */}
        <div className="col-span-7 flex flex-col justify-between gap-2.5">
          <div className="flex items-center justify-between">
            <div className={`${isXionganExec ? 'text-[15.5px]' : 'text-xs'} font-bold text-[#141D40]`}>
              四步聚产商业闭环
            </div>
            <span className={`${isXionganExec ? 'text-[13px]' : 'text-[11px]'} font-bold text-[#2B50D8]`}>
              培训人 → 留下人 → 服务产业 → 聚集产业
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 flex-1">
            {commercialSteps.map((step) => {
              const Icon = step.icon;
              const isFinal = step.accent === 'orange';
              const isPurple = step.accent === 'purple';
              return (
                <div
                  key={step.idx}
                  className={`${isXionganExec ? 'p-4' : 'p-3.5'} rounded border flex flex-col justify-between ${
                    isFinal
                      ? 'bg-[#FFF8F4] text-[#141D40] border-[#F2C9B3]'
                      : isPurple
                        ? 'bg-[#F5F7FE] text-[#141D40] border-[#D4E0FA]'
                        : 'bg-white text-[#141D40] border-[#E2E8F6]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <span
                        className={`${isXionganExec ? 'text-[13px]' : 'text-xs'} font-mono-num font-extrabold ${
                          isFinal
                            ? 'text-[#E66F33]'
                            : isPurple
                              ? 'text-[#6A56D6]'
                              : 'text-[#2B50D8]'
                        }`}
                      >
                        STEP {step.idx} · {step.tag}
                      </span>
                      <Icon
                        className={`${isXionganExec ? 'w-4 h-4' : 'w-3.5 h-3.5'} ${
                          isFinal ? 'text-[#E66F33]' : 'text-[#2B50D8]/70'
                        }`}
                      />
                    </div>
                    <div className={`${isXionganExec ? 'text-[18px]' : 'text-[14px]'} font-bold text-[#141D40]`}>
                      {step.title}
                    </div>
                    <p
                      className={`${
                        isXionganExec ? 'text-[13.5px] mt-2 leading-relaxed font-medium text-slate-700' : 'text-[11px] mt-1 leading-snug text-slate-600'
                      }`}
                    >
                      {step.desc}
                    </p>
                  </div>
                  <div
                    className={`mt-2.5 pt-2.5 border-t ${isXionganExec ? 'text-[13px]' : 'text-[10.5px]'} font-bold ${
                      isFinal
                        ? 'border-[#F2C9B3] text-[#C8531A]'
                        : 'border-[#E6ECF8] text-[#141D40]'
                    }`}
                  >
                    {isXionganExec ? step.output : `量化产出：${step.output}`}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom National 3-Tier Positioning Elevation Bar */}
      <div className={`bg-[#EEF3FE] border border-[#D4E0FA] text-[#141D40] rounded px-5 ${isXionganExec ? 'py-3' : 'py-2.5'} grid grid-cols-3 gap-4 items-center`}>
        <div className="flex items-center gap-3">
          <span className={`${isXionganExec ? 'text-[22px]' : 'text-lg'} font-extrabold font-mono-num text-[#E66F33]`}>01</span>
          <div>
            <div className={`${isXionganExec ? 'text-[14.5px]' : 'text-xs'} font-bold text-[#141D40]`}>
              {isUniversity
                ? '五大资源打包 · 直供雄安四校'
                : isXiongan
                  ? '雄安示范 · 跑通全链路标准'
                  : '立足重庆 · 精准赋能“33618”'}
            </div>
            <div className={`${isXionganExec ? 'text-[12px]' : 'text-[10.5px]'} text-slate-600`}>
              {isUniversity
                ? '设备、场景、存储、基地、培训全量开放共享'
                : isXiongan
                  ? '载体 + 56门课 + 7大实景 + 可信数据'
                  : '紧扣智能网联汽车、电子制造与山地治理'}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3 border-l border-[#D4E0FA] pl-4">
          <span className={`${isXionganExec ? 'text-[22px]' : 'text-lg'} font-extrabold font-mono-num text-[#2B50D8]`}>02</span>
          <div>
            <div className={`${isXionganExec ? 'text-[14.5px]' : 'text-xs'} font-bold text-[#141D40]`}>
              {isUniversity
                ? '数量与质量并重 · 补齐四大刚需'
                : isXiongan
                  ? '区域复制 · 精准锚定主导产业'
                  : '辐射成渝 · 打造西部具身枢纽'}
            </div>
            <div className={`${isXionganExec ? 'text-[12px]' : 'text-[10.5px]'} text-slate-600`}>
              {isUniversity
                ? '全面承接高校实习、实训、科研课题与算力需求'
                : isXiongan
                  ? '模块化快建 · 联动区域高校与本地链主'
                  : '联动川渝高校与陆海新通道构建区域标准'}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3 border-l border-[#D4E0FA] pl-4">
          <span className={`${isXionganExec ? 'text-[22px]' : 'text-lg'} font-extrabold font-mono-num text-[#6A56D6]`}>03</span>
          <div>
            <div className={`${isXionganExec ? 'text-[14.5px]' : 'text-xs'} font-bold text-[#141D40]`}>
              {isUniversity
                ? '名企就业出口 · 夯实高质量就业'
                : isXiongan
                  ? '服务国家 · 跨区标准与数据互联'
                  : '服务国家 · 雄安×重庆南北双核'}
            </div>
            <div className={`${isXionganExec ? 'text-[12px]' : 'text-[10.5px]'} text-slate-600`}>
              {isUniversity
                ? '联合研发与实训直通昆仑数智、华能、施耐德等央国企'
                : isXiongan
                  ? '多基地标准互通 · 数据可信互联'
                  : '多基地标准互通、数据可信互联、领跑国家战略'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
