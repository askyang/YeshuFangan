import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckSquare,
  Cpu,
  GraduationCap,
  Layers,
  ShieldAlert,
  Wrench,
  X,
} from 'lucide-react';
import {
  CAPABILITY_LEVELS,
  FOUR_PARTNERS_INTEGRATION,
  ONE_PLUS_ONE_STEPS,
} from '../../data/curriculumData';
import { useDeckEdition } from '../../context/DeckEditionContext';

export const Slide07TalentSystem: React.FC = () => {
  const { isUniversity } = useDeckEdition();
  const stems = [
    {
      code: 'A',
      title: '算法与仿真',
      sub: 'VLA / 2Sim',
      core: 'ACT / Diffusion / VLA 微调与 2Sim 虚实迁移',
      role: '算法 / 仿真工程师',
      accent: '#3559E0',
    },
    {
      code: 'B',
      title: '多模态数据',
      sub: '数采 / 质控',
      core: isUniversity
        ? '遥操/UMI 规范采集、标准化封装与四编号清洗质控'
        : '遥操/UMI 规范采集、OPC 加密与四编号清洗质控',
      role: '数采 / AI数据训练师',
      accent: '#E66F33',
    },
    {
      code: 'C',
      title: '部署与运维',
      sub: '真机 / FAE',
      core: '异构本体运控联调、ROS 排障与产线 FAE 运维',
      role: '部署 / 产线 FAE',
      accent: '#7862E8',
    },
  ];

  return (
    <div className="h-full grid grid-cols-12 gap-3.5">
      {/* Left 6 cols: Architectural T-Shaped Competency Model + All 3 Stems Statically Visible */}
      <div className="col-span-6 bg-[#F7F9FE] border border-[#E2E8F6] rounded p-3 flex flex-col justify-between gap-2 min-h-0">
        <div className="shrink-0 flex items-center justify-between">
          <span className="text-[13px] font-bold text-[#262E5C]">
            T 型复合型具身智能人才能力模型
          </span>
          <span className="text-[11px] font-semibold text-[#3559E0]">宽底盘 × 三大专精纵柱</span>
        </div>

        {/* Full-Height Iconic T-Shape SVG */}
        <div className="flex-1 min-h-0 flex items-center justify-center">
          <svg
            viewBox="0 0 420 256"
            className="w-full h-full"
            preserveAspectRatio="xMidYMid meet"
            role="img"
            aria-label="T型复合型人才能力模型图"
          >
            {/* Unified Bold T-Silhouette in Digitwin Tech Dark Blue */}
            <path d="M 4 6 H 416 V 82 H 284 V 250 H 136 V 82 H 4 Z" fill="#323D7A" />

            {/* Top Horizontal Bar Subtitle */}
            <text
              x="210"
              y="24"
              textAnchor="middle"
              fill="#B8CAFF"
              fontSize="11"
              fontWeight="600"
              letterSpacing="0.5"
            >
              横向广度 · 通用工程素养与跨学科认知底盘
            </text>

            {/* 4 Horizontal Breadth Modules */}
            {[
              { x: 12, t: '工程基础', s: '机电 · 传感 · 安全' },
              { x: 112, t: '数据素养', s: '标准 · 质控 · 合规' },
              { x: 212, t: '系统思维', s: '云边端协同架构' },
              { x: 312, t: '行业洞察', s: '工业与城市工艺' },
            ].map((b) => (
              <g key={b.t}>
                <rect x={b.x} y="32" width="96" height="42" rx="4" fill="#FFFFFF" fillOpacity="0.14" />
                <text x={b.x + 48} y="50" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700">
                  {b.t}
                </text>
                <text x={b.x + 48} y="66" textAnchor="middle" fill="#C7D4FF" fontSize="9.5">
                  {b.s}
                </text>
              </g>
            ))}

            {/* 3 Vertical Stem Blocks inside Center Pillar of T */}
            {[
              { label: '算法与仿真', sub: 'VLA / 2Sim', y: 90, fill: '#3559E0' },
              { label: '多模态数据', sub: '数采 / 质控', y: 142, fill: '#E66F33' },
              { label: '部署与运维', sub: '真机 / FAE', y: 194, fill: '#7862E8' },
            ].map((col) => (
              <g key={col.label}>
                <rect x="146" y={col.y} width="128" height="46" rx="4" fill={col.fill} />
                <text x="210" y={col.y + 21} textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="700">
                  {col.label}
                </text>
                <text
                  x="210"
                  y={col.y + 38}
                  textAnchor="middle"
                  fill="#F1F5FF"
                  fontSize="10.5"
                  className="font-mono-num"
                >
                  {col.sub}
                </text>
              </g>
            ))}

            {/* Left Wing Annotation */}
            <g>
              <line x1="14" y1="96" x2="124" y2="96" stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="3 3" />
              <text x="69" y="120" textAnchor="middle" fill="#323D7A" fontSize="13" fontWeight="700">
                ← 横向广度 →
              </text>
              <text x="69" y="142" textAnchor="middle" fill="#475569" fontSize="10.5">
                拓宽跨学科协作半径
              </text>
              <text x="69" y="160" textAnchor="middle" fill="#64748B" fontSize="10">
                打破算法与设备割裂
              </text>
              <rect x="14" y="182" width="110" height="50" rx="4" fill="#FFFFFF" stroke="#E2E8F6" strokeWidth="1.2" />
              <text x="69" y="204" textAnchor="middle" fill="#323D7A" fontSize="11.5" fontWeight="700">
                全员必修底盘
              </text>
              <text x="69" y="222" textAnchor="middle" fill="#3559E0" fontSize="10" fontWeight="600">
                安全规程 · 合规
              </text>
            </g>

            {/* Right Wing Annotation */}
            <g>
              <line x1="298" y1="94" x2="298" y2="240" stroke="#E66F33" strokeWidth="1.6" />
              <polygon points="298,89 294,97 302,97" fill="#E66F33" />
              <polygon points="298,245 294,237 302,237" fill="#E66F33" />

              <text x="362" y="120" textAnchor="middle" fill="#E66F33" fontSize="13" fontWeight="700">
                纵向深度
              </text>
              <text x="362" y="142" textAnchor="middle" fill="#475569" fontSize="10.5">
                锻造硬核岗位壁垒
              </text>
              <rect x="312" y="166" width="100" height="66" rx="4" fill="#FFF8F4" stroke="#F5D8C8" strokeWidth="1.2" />
              <text x="362" y="188" textAnchor="middle" fill="#323D7A" fontSize="11.5" fontWeight="700">
                三大专精柱
              </text>
              <text x="362" y="207" textAnchor="middle" fill="#E66F33" fontSize="10.5" fontWeight="600">
                算法 · 数据 · 运维
              </text>
              <text x="362" y="224" textAnchor="middle" fill="#475569" fontSize="9.5">
                直通产线岗位JD
              </text>
            </g>
          </svg>
        </div>

        {/* All 3 Vertical Stems Shown Simultaneously (Static PPT Readability) */}
        <div className="shrink-0 grid grid-cols-3 gap-2">
          {stems.map((st) => (
            <div key={st.code} className="bg-white border border-[#E2E8F6] rounded px-2.5 py-2">
              <div className="flex items-center justify-between gap-1">
                <span className="text-[11px] font-bold" style={{ color: st.accent }}>
                  {st.code}·{st.title}
                </span>
                <span className="text-[9.5px] font-mono-num text-slate-400">{st.sub}</span>
              </div>
              <p className="text-[10px] text-slate-600 mt-1 leading-snug">{st.core}</p>
              <div className="text-[9.5px] font-semibold text-[#262E5C] mt-1 pt-1 border-t border-[#E6ECFA]">
                出口：{st.role}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right 6 cols: Geometric 3-Tier Triangular Pyramid + Full Static 3-Tier Breakdown */}
      <div className="col-span-6 bg-white border border-[#E2E8F6] rounded p-3 flex flex-col justify-between gap-2 min-h-0">
        <div className="shrink-0 flex items-center justify-between gap-2">
          <span className="text-[13px] font-bold text-[#262E5C]">
            三层金字塔课程体系 · 56 门课
          </span>
          <span className="text-[11px] font-semibold text-[#E66F33] shrink-0">
            8篇36章 ＋ 18门场景
          </span>
        </div>

        {/* Full-Width Large Triangular Pyramid SVG (Preserving Zero-Overflow Middle Trapezoid Geometry) */}
        <div className="flex-1 min-h-0 flex items-center justify-center">
          <svg
            viewBox="0 0 440 258"
            className="w-full h-full"
            preserveAspectRatio="xMidYMid meet"
            role="img"
            aria-label="三层金字塔课程体系图"
          >
            {/* Tier 3: Top Apex Triangle in Digitwin Energetic Orange */}
            <g>
              <polygon points="220,6 295,94 145,94" fill="#E66F33" />
              <text x="220" y="62" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="700">
                03 实战层
              </text>
              <text x="220" y="82" textAnchor="middle" fill="#FFF0E6" fontSize="11" className="font-mono-num" fontWeight="600">
                18 门场景课
              </text>

              <line x1="120" y1="62" x2="165" y2="62" stroke="#E66F33" strokeWidth="1.2" strokeDasharray="3 2" />
              <text x="114" y="58" textAnchor="end" fill="#E66F33" fontSize="11.5" fontWeight="700">
                Application
              </text>
              <text x="114" y="74" textAnchor="end" fill="#64748B" fontSize="10.5">
                塔尖真机冲刺
              </text>

              <line x1="275" y1="62" x2="320" y2="62" stroke="#E66F33" strokeWidth="1.2" strokeDasharray="3 2" />
              <text x="326" y="58" textAnchor="start" fill="#323D7A" fontSize="11.5" fontWeight="700">
                楼下 1000㎡ 实景
              </text>
              <text x="326" y="74" textAnchor="start" fill="#64748B" fontSize="10.5">
                7大行业任务书实战
              </text>
            </g>

            {/* Tier 2: Middle Trapezoid in Digitwin Scientific Blue (Verified Zero-Overflow Coordinates) */}
            <g>
              <polygon points="140,101 300,101 362,174 78,174" fill="#3559E0" />
              <text x="220" y="134" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="700">
                02 专业层（24 门核心课）
              </text>
              <text x="220" y="158" textAnchor="middle" fill="#D5E0FF" fontSize="11">
                遥操数采 · 仿真 · 模型训练 · ROS运维
              </text>

              <text x="92" y="133" textAnchor="end" fill="#3559E0" fontSize="11" fontWeight="700">
                Specialization
              </text>
              <text x="92" y="149" textAnchor="end" fill="#64748B" fontSize="10">
                核心硬技能深耕
              </text>

              <text x="348" y="133" textAnchor="start" fill="#3559E0" fontSize="11" fontWeight="700">
                桌面 → 真机
              </text>
              <text x="348" y="149" textAnchor="start" fill="#64748B" fontSize="10">
                六类工位衔接
              </text>
            </g>

            {/* Tier 1: Base Trapezoid in Digitwin Tech Dark Blue */}
            <g>
              <polygon points="72,181 368,181 428,252 12,252" fill="#323D7A" />
              <text x="220" y="213" textAnchor="middle" fill="#FFFFFF" fontSize="14.5" fontWeight="700">
                01 通识层 · Foundation（14 门筑基）
              </text>
              <text x="220" y="237" textAnchor="middle" fill="#B8CAFF" fontSize="11">
                楼上 25 间特色实训室 · 导论 · 多模态感知 · 工业安全与合规
              </text>
            </g>
          </svg>
        </div>

        {/* All 3 Tiers + Spatial Progression Summary (Static PPT Readability) */}
        <div className="shrink-0 bg-[#323D7A] text-white rounded px-3.5 py-2 grid grid-cols-12 gap-2 items-center">
          <div className="col-span-9 grid grid-cols-3 gap-2 text-[10px]">
            <div className="bg-white/10 rounded px-2 py-1">
              <div className="font-bold text-[#B8CAFF]">01 通识 · 14门</div>
              <div className="text-white/85 truncate">楼上25间实训室筑基</div>
            </div>
            <div className="bg-white/10 rounded px-2 py-1">
              <div className="font-bold text-[#7EA2FF]">02 专业 · 24门</div>
              <div className="text-white/85 truncate">数采/仿真/训练/ROS</div>
            </div>
            <div className="bg-white/10 rounded px-2 py-1">
              <div className="font-bold text-[#E66F33]">03 实战 · 18门</div>
              <div className="text-white/85 truncate">11综合+7通用场景课</div>
            </div>
          </div>
          <div className="col-span-3 pl-2.5 border-l border-white/15 text-right">
            <div className="text-[9.5px] text-[#B8CAFF]">空间递进教学</div>
            <div className="text-[11.5px] font-bold text-white whitespace-nowrap">楼上桌面 → 楼下实景</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const Slide08WorkstationCert: React.FC = () => {
  const { isXiongan, isUniversity } = useDeckEdition();
  const [inspectCert, setInspectCert] = useState<{
    issuer: string;
    title: string;
    img: string;
    levels: string;
  } | null>(null);

  const nationalCerts = [
    {
      issuer: '工信部教育与考试中心',
      shortIssuer: '工信部教考中心 (EEC)',
      title: '具身智能技术员',
      certType: '职业能力等级评价证书',
      levels: '初级 · 中级 · 高级',
      img: '/assets/aistudio/__-___________-________bab50446.png',
      accent: '#7A3E52',
      bgTint: 'bg-[#FAF5F7] border-[#E8D5DC]',
    },
    {
      issuer: '人社部社会保障能力建设中心',
      shortIssuer: '人社部能建中心 (SSCBC)',
      title: '具身智能技术员',
      certType: '国家级权威培训证书',
      levels: '初级 · 中级 · 高级',
      img: '/assets/aistudio/__-_____________761a4f0a.png',
      accent: '#1E355E',
      bgTint: 'bg-[#F2F6FF] border-[#D4E0FA]',
    },
  ];

  const stations = [
    {
      num: '01',
      name: '数据采集',
      desc: '遥操/UMI/Ego 多模态采集与零信任加密上传',
      evidence: '有效时长 + 合格率≥95%',
    },
    {
      num: '02',
      name: '模型推理训练',
      desc: 'ACT / Diffusion / VLA 策略训练与版本绑定',
      evidence: '训练日志 + 检查点对比',
    },
    {
      num: '03',
      name: '仿真搭建',
      desc: '数字孪生场景构建与 2Sim 前置碰撞评估',
      evidence: '仿真工程 + 评估报告',
    },
    {
      num: '04',
      name: '真机部署',
      desc: '9工位模型烧写、ROS联调与急停安全联锁',
      evidence: '真机通过率 + 安全签字',
    },
    {
      num: '05',
      name: '机械运维',
      desc: '关节/传感器标定、故障排查与虚拟拆装',
      evidence: '排障评分 + 运维工单',
    },
    {
      num: '06',
      name: '场景综合实战',
      desc: '7大央国企实景工位端到端生产作业验收',
      evidence: '企业导师评定 + 视频档',
    },
  ];

  return (
    <div className="h-full flex flex-col justify-between gap-3 relative">
      {/* Top 4-in-1 Loop Strip: 岗-课-赛-证 */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { k: '岗 · 岗位标准牵引', v: '对接人社部新职业与央国企产线真实 JD，反向定义能力项', icon: Wrench },
          { k: '课 · 56门课进工位', v: '50人标准班分组轮转，先理论→后实训→再验收', icon: BookOpen },
          {
            k: '赛 · 以赛促学选才',
            v: isUniversity
              ? '赛课同构，嵌入具身智能创新挑战赛与睿抗等白名单赛事选拔拔尖团队'
              : '赛课同构，嵌入具身智能创新挑战赛与睿抗等白名单赛事选拔 OPC',
            icon: Cpu,
          },
          { k: '证 · 双部委权威认证', v: '工信部＋人社部“具身智能技术员”双国证 ＋ 央国企联合证', icon: Award },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.k} className="bg-[#F7F9FE] border border-[#E2E8F6] rounded px-3.5 py-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#262E5C]">
                <Icon className="w-3.5 h-3.5 text-[#E66F33]" />
                <span>{item.k}</span>
              </div>
              <p className="text-[11px] text-slate-600 mt-1 leading-snug">{item.v}</p>
            </div>
          );
        })}
      </div>

      {/* Middle Split: Left 7 cols Static 6-Workstation Matrix, Right 5 cols L1-L6 x P1-P4 Table */}
      <div className="flex-1 min-h-0 grid grid-cols-12 gap-4">
        {/* Left 7 cols */}
        <div className="col-span-7 flex flex-col justify-between gap-2.5">
          <div className="bg-white border border-[#E2E8F6] rounded p-3 flex-1 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-bold text-[#262E5C]">
                机器人创训中心 · 六类核心工位矩阵轮转与考核证据
              </span>
              <span className="text-[11px] font-bold text-[#E66F33] flex items-center gap-1">
                <ShieldAlert className="w-3.5 h-3.5" /> 安全项一票否决
              </span>
            </div>

            {/* All 6 Workstations Display Description + Assessment Evidence Statically */}
            <div className="grid grid-cols-3 grid-rows-2 gap-2 flex-1">
              {stations.map((st) => (
                <div
                  key={st.num}
                  className="bg-[#F7F9FE] border border-[#E2E8F6] rounded p-2.5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-[11.5px] font-bold text-[#262E5C]">
                        <span className="font-mono-num text-[#3559E0] mr-1">{st.num}</span>
                        {st.name}
                      </span>
                    </div>
                    <p className="text-[10.5px] text-slate-600 mt-1 leading-snug">{st.desc}</p>
                  </div>
                  <div className="mt-1.5 pt-1.5 border-t border-[#E2E8F6] text-[10px] font-semibold text-[#E66F33]">
                    证据：{st.evidence}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Autonomous Course Lab Strategy */}
          <div className="bg-[#F7F9FE] border border-[#E2E8F6] rounded px-3.5 py-2 flex items-center gap-2.5">
            <CheckSquare className="w-4 h-4 text-[#3559E0] shrink-0" />
            <div className="text-[11px] text-slate-700 leading-snug">
              <strong className="text-[#262E5C]">自主可控课程实验建设策略：</strong>
              软硬实操与真机实验全部自主研发，坚持“先立标准化可用基线、随实景任务敏捷迭代”，确保快速交付落地。
            </div>
          </div>
        </div>

        {/* Right 5 cols: Dual-Ministry National Certificates + L1-L6 x P1-P4 Table + Dual Mentors */}
        <div className="col-span-5 flex flex-col justify-between gap-2.5">
          <div className="bg-white border border-[#E2E8F6] rounded p-2.5 flex-1 flex flex-col justify-between gap-2">
            {/* Header */}
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-[#262E5C]">
                L1–L6 能力坐标 × P1–P4 岗位与双部委认证
              </span>
              <span className="text-[10px] font-semibold text-[#E66F33] bg-[#FFF8F4] border border-[#F5D8C8] px-2 py-0.5 rounded shrink-0">
                双国证 ＋ 企证/赛证
              </span>
            </div>

            {/* Real Dual-Ministry National Certificate Covers Showcase (Crisp Front-Cover Framing) */}
            <div className="grid grid-cols-2 gap-2">
              {nationalCerts.map((cert) => (
                <button
                  key={cert.shortIssuer}
                  type="button"
                  onClick={() =>
                    setInspectCert({
                      issuer: cert.issuer,
                      title: `${cert.title}（${cert.levels}）`,
                      img: cert.img,
                      levels: cert.certType,
                    })
                  }
                  className={`group rounded border p-1.5 flex items-center gap-2 text-left transition-all cursor-pointer hover:border-[#3559E0] ${cert.bgTint}`}
                  title={`点击查看大图：${cert.issuer} · ${cert.title}`}
                >
                  <div className="w-[54px] h-[74px] shrink-0 rounded-[3px] overflow-hidden shadow-xs border border-black/10 bg-[#1B2542]">
                    <img
                      src={cert.img}
                      alt={`${cert.issuer} ${cert.certType}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-right transition-transform duration-200 group-hover:scale-105"
                    />
                  </div>
                  <div className="min-w-0 flex-1 flex flex-col justify-between gap-1">
                    <div className="text-[9.5px] font-bold leading-tight text-[#262E5C]">
                      {cert.shortIssuer}
                    </div>
                    <div className="text-[11px] font-bold leading-tight" style={{ color: cert.accent }}>
                      {cert.title}
                    </div>
                    <div className="text-[9px] text-slate-600 leading-tight">
                      {cert.certType}
                    </div>
                    <span className="inline-block self-start px-1.5 py-0.5 rounded bg-white/90 border border-black/10 text-[8.5px] font-mono-num font-bold text-[#262E5C]">
                      {cert.levels}
                    </span>
                  </div>
                </button>
              ))}
            </div>

            {/* Core L1-L6 x P1-P4 Mapping Table */}
            <table className="w-full text-[10.5px] border-collapse">
              <thead>
                <tr className="bg-[#323D7A] text-white">
                  <th className="text-left py-1.5 px-2 font-semibold">能力/岗位</th>
                  <th className="text-left py-1.5 px-2 font-semibold">核心出口（参考月薪）</th>
                  <th className="text-right py-1.5 px-2 font-semibold">对标认证</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E6ECFA]">
                <tr>
                  <td className="py-1.5 px-2 font-mono-num font-bold text-[#3559E0]">L1–L3 · P1</td>
                  <td className="py-1.5 px-2 text-slate-700">数采/遥操/标注质检（5–9K）</td>
                  <td className="py-1.5 px-2 text-right text-slate-600">工信/人社初级证</td>
                </tr>
                <tr>
                  <td className="py-1.5 px-2 font-mono-num font-bold text-[#3559E0]">L3–L5 · P2</td>
                  <td className="py-1.5 px-2 text-slate-700">运维交付/ROS部署/FAE（8–20K）</td>
                  <td className="py-1.5 px-2 text-right text-slate-600">工信/人社中级证</td>
                </tr>
                <tr>
                  <td className="py-1.5 px-2 font-mono-num font-bold text-[#7862E8]">L4–L6 · P3</td>
                  <td className="py-1.5 px-2 text-slate-700">应用开发/SLAM/2Sim（12–25K）</td>
                  <td className="py-1.5 px-2 text-right text-[#7862E8] font-semibold">双部委＋央国企证</td>
                </tr>
                <tr>
                  <td className="py-1.5 px-2 font-mono-num font-bold text-[#E66F33]">L6+ · P4</td>
                  <td className="py-1.5 px-2 text-slate-700">
                    {isUniversity ? 'IL/RL/VLA算法/科研攻关（20–40K）' : 'IL/RL/VLA算法/OPC（20–40K）'}
                  </td>
                  <td className="py-1.5 px-2 text-right text-[#E66F33] font-semibold">双部委高级＋赛证</td>
                </tr>
              </tbody>
            </table>

            {/* Bottom Official Assessment Weight Progression Strip */}
            <div className="bg-[#F7F9FE] border border-[#E2E8F6] rounded px-2.5 py-1 flex items-center justify-between gap-2 text-[9.5px] text-slate-600">
              <span className="font-bold text-[#262E5C] shrink-0">考评权重递进：</span>
              <span className="truncate font-mono-num">
                初级<strong className="text-[#3559E0]">(调40/操30)</strong> → 中级
                <strong className="text-[#7862E8]">(四项各25%)</strong> → 高级
                <strong className="text-[#E66F33]">(部35/数30)</strong>
              </span>
            </div>
          </div>

          <div className="bg-[#323D7A] text-white rounded p-3 flex items-center gap-3">
            <GraduationCap className="w-6 h-6 text-[#E66F33] shrink-0" />
            <div className="text-[11px] leading-snug">
              <div className="font-bold text-white">校企“双导师制”与高校师资赋能</div>
              <div className="text-[#D5DDF8]/85 mt-0.5">
                {isXiongan
                  ? '企业一线 FAE 讲实景实操 + 高校教授讲底层理论，同步开展“双师型”师资研修营反哺合作院校。'
                  : '企业一线 FAE 讲实景实操 + 高校教授讲底层理论，同步开展“双师型”师资研修营反哺重庆本地院校。'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Optional Web-Only Full Certificate Spread Lightbox */}
      {inspectCert && (
        <div
          className="no-print absolute inset-0 z-30 bg-[#1D234A]/85 backdrop-blur-[2px] rounded flex items-center justify-center p-4"
          onClick={() => setInspectCert(null)}
        >
          <div
            className="bg-white rounded-lg shadow-2xl border border-[#DCE5FA] max-w-2xl w-full overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 py-2.5 bg-[#323D7A] text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="px-1.5 py-0.5 rounded bg-[#E66F33] text-[10px] font-bold">
                  国家权威认证
                </span>
                <span className="text-xs font-bold">
                  {inspectCert.issuer} · {inspectCert.title}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setInspectCert(null)}
                className="p-1 rounded hover:bg-white/15 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-3 bg-[#F7F9FE] flex items-center justify-center">
              <img
                src={inspectCert.img}
                alt={inspectCert.title}
                referrerPolicy="no-referrer"
                className="max-h-[420px] max-w-full object-contain rounded shadow-sm"
              />
            </div>
            <div className="px-4 py-2 bg-white border-t border-[#E6ECFA] text-[11px] text-slate-600 flex items-center justify-between">
              <span>{inspectCert.levels}</span>
              <span className="font-semibold text-[#3559E0]">点击空白处或右上角关闭</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export const Slide09TalentMethod1Plus1: React.FC = () => {
  const { isXiongan, isUniversity } = useDeckEdition();
  const levelColors = ['#323D7A', '#3559E0', '#3559E0', '#7862E8', '#7862E8', '#E66F33'];
  const levelTrackTags = ['基础班', '基础班', '基础/精英', '精英班', '精英/定制', '定制班'];

  const trainingTracks = [
    {
      code: '01 · 基础班',
      subtitle: '通用上岗与数采作业体系',
      levelTag: 'L1 → L3（触达 L4）',
      audience: '高职/应用型本科生 · 转型人员 · 数采作业新人',
      accent: '#3559E0',
      highlightBg: false,
      points: [
        '安全准入（一票否决）与 Python / Linux / ROS 2 工具链筑基',
        '视觉感知、建图导航、机械臂与遥操数采/质检标准实操',
        '高密度仿真跑通功能闭环，关键节点集中上真机验证',
      ],
      outcome: '出口：P1 数采/遥操/质检岗 · 对标工信部初级认证',
    },
    {
      code: '02 · 精英班',
      subtitle: '系统开发与现场交付体系',
      levelTag: 'L3 → L5',
      audience: '本科/硕士工科生 · 机器人工程骨干 · 现场 FAE',
      accent: '#7862E8',
      highlightBg: false,
      points: [
        '多形态本体（四足/轮臂/人形）运控联调与大小脑协同部署',
        '2Sim 虚实迁移、IL/RL 策略训练基础、标定排障与运维监控',
        '非脚本化异常处理、系统联调测试与标准工程交付文档',
      ],
      outcome: '出口：P2/P3 部署运维/ROS开发岗 · 工信部中级认证',
    },
    {
      code: '03 · 定制班',
      subtitle: '央国企产线实战与前沿算法体系',
      levelTag: 'L4 → L6+',
      audience: isUniversity
        ? '四校AI学院硕博团队 · 助教/博后兼职讲师 · 央企订单班'
        : isXiongan
          ? '央国企/行业链主骨干 · 高校科研团队 · OPC 创业者'
          : '在渝央国企/链主骨干 · 高校科研团队 · OPC 创业者',
      accent: '#E66F33',
      highlightBg: true,
      points: [
        isUniversity
          ? '对接四校优势学科与央国企真景任务书，联合申报科研课题'
          : isXiongan
            ? '锚定行业链主真实产线任务书，定向攻关工位工艺'
            : '锚定重庆“33618”真实产线任务书，定向攻关行业工位工艺',
        'ACT / Diffusion / VLA 大模型微调与人在环（HIL）优化',
        isUniversity
          ? '定向招募合作高校团队助教/博士/博后任讲师，双师共赢不臃肿'
          : '企业一线 FAE + 高校教授双导师带队，交付可上线方案',
      ],
      outcome: '出口：P3/P4 算法/集成骨干 · 央国企联合证 + 高级/赛证',
    },
  ];

  return (
    <div className="h-full flex flex-col justify-between gap-2.5">
      {/* Band 1: L1-L6 Six-Level Progression + 4 OEM Partner Curriculum Integration */}
      <div className="bg-[#F7F9FE] border border-[#E2E8F6] rounded p-2.5">
        <div className="flex items-center justify-between mb-1.5">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#262E5C]">
            <Layers className="w-3.5 h-3.5 text-[#3559E0]" />
            <span>L1–L6 六级能力坐标 × 8篇36章全主线（横向整合4家主流本体厂商课程）</span>
          </div>
          <div className="flex items-center gap-2 text-[10px]">
            {FOUR_PARTNERS_INTEGRATION.map((p) => (
              <span
                key={p.partner}
                className="px-1.5 py-0.5 rounded bg-white border border-[#E2E8F6] text-[#262E5C] font-semibold"
              >
                {p.partner}
                <span className="text-slate-400 font-normal ml-1">{p.focus.split(' · ')[0]}</span>
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-6 gap-2">
          {CAPABILITY_LEVELS.map((lv, idx) => (
            <div
              key={lv.code}
              className="bg-white border border-[#E2E8F6] rounded p-2 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span
                    className="text-xs font-mono-num font-bold text-white px-1.5 py-0.5 rounded"
                    style={{ backgroundColor: levelColors[idx] }}
                  >
                    {lv.code}
                  </span>
                  <span className="text-[10px] font-mono-num text-slate-500">{lv.chapters}</span>
                </div>
                <div className="text-[11px] font-bold text-[#262E5C] mt-1 leading-tight">
                  {lv.name}
                </div>
                <p className="text-[9.5px] text-slate-600 mt-0.5 leading-snug line-clamp-2">
                  {lv.proposition}
                </p>
              </div>
              <div className="mt-1.5 pt-1 border-t border-[#E6ECFA] flex items-center justify-between text-[9.5px]">
                <span className="text-[#3559E0] font-semibold">{lv.certTier}</span>
                <span className="text-slate-500 font-medium">{levelTrackTags[idx]}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Band 2: Flexible-Cycle 80%/20% Method + Three Cultivating Systems (基础班 / 精英班 / 定制班) */}
      <div className="flex-1 min-h-0 grid grid-cols-12 gap-3">
        {/* Left 3 cols: Core Teaching Principle Block */}
        <div className="col-span-3 bg-[#323D7A] text-white rounded p-3 flex flex-col justify-between">
          <div>
            <div className="text-[10.5px] font-mono-num font-bold text-[#E66F33]">
              弹性周期 · 虚实融合教学法
            </div>
            <div className="text-sm font-bold mt-0.5">80% 仿真 × 20% 真机</div>
            <p className="text-[10.5px] text-[#D5DDF8]/85 mt-1 leading-snug">
              学制按学员基础与企业需求灵活排课；高频排错前置到 GPU 仿真与离线样包，关键节点集中上真机验证，压降设备损耗与安全风险。
            </p>
          </div>
          <div className="grid grid-cols-2 gap-1.5 pt-2 border-t border-white/15 text-center">
            <div className="bg-white/10 rounded py-1.5">
              <div className="text-sm font-bold font-mono-num text-[#E66F33]">三类班型</div>
              <div className="text-[9.5px] text-[#C7D4FF]">周期按需弹性排课</div>
            </div>
            <div className="bg-white/10 rounded py-1.5">
              <div className="text-sm font-bold font-mono-num text-white">双闭环</div>
              <div className="text-[9.5px] text-[#C7D4FF]">仿真＋真机实证</div>
            </div>
          </div>
        </div>

        {/* Right 9 cols: Three Training Systems (基础班 / 精英班 / 定制班) */}
        <div className="col-span-9 grid grid-cols-3 gap-2.5">
          {trainingTracks.map((tr) => (
            <div
              key={tr.code}
              className={`rounded border p-2.5 flex flex-col justify-between ${
                tr.highlightBg
                  ? 'bg-[#FFF8F4] border-[#F5D8C8]'
                  : 'bg-white border-[#E2E8F6]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-1">
                  <span
                    className="text-[12px] font-bold"
                    style={{ color: tr.accent }}
                  >
                    {tr.code}
                  </span>
                  <span className="text-[9.5px] font-mono-num font-semibold px-1.5 py-0.5 rounded bg-[#F7F9FE] text-[#262E5C] border border-[#E2E8F6]">
                    {tr.levelTag}
                  </span>
                </div>
                <div className="text-[11.5px] font-bold text-[#262E5C] mt-1">{tr.subtitle}</div>
                <div className="text-[9.5px] text-slate-500 mt-0.5 truncate">
                  面向：{tr.audience}
                </div>
                <ul className="mt-1.5 space-y-1 text-[10px] text-slate-600 leading-snug">
                  {tr.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-1">
                      <span className="font-bold shrink-0" style={{ color: tr.accent }}>
                        ·
                      </span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-1.5 pt-1.5 border-t border-[#E2E8F6] text-[10px] font-semibold text-[#262E5C] leading-snug">
                {tr.outcome}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Band 3: "1+1" Asset-Light Regional Replication Model */}
      <div className="bg-white border border-[#E2E8F6] rounded p-2.5">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-xs font-bold text-[#262E5C]">
            {isUniversity
              ? '“1+1”雄安校企轻资产协同 · 四校院内学原理 + 基地做真机 + 硕博师资共建'
              : isXiongan
                ? '“1+1”属地轻资产复制模式 · 赋能区域合作院校与多点规模招生'
                : '“1+1”属地轻资产复制模式 · 赋能重庆区县院校与成渝双核规模招生'}
          </span>
          <span className="text-[10.5px] font-semibold text-[#E66F33]">
            {isUniversity
              ? '高校免重资产重复采购 · 博士/博后任兼职讲师双赢'
              : '一次重资产投入 → 辐射全城多点生源'}
          </span>
        </div>

        <div className="flex items-stretch gap-2">
          {ONE_PLUS_ONE_STEPS.map((st, idx) => (
            <React.Fragment key={st.step}>
              <div
                className={`flex-1 rounded px-3 py-2 border ${
                  idx === 1
                    ? 'bg-[#323D7A] text-white border-[#323D7A]'
                    : 'bg-[#F7F9FE] text-[#22284E] border-[#E2E8F6]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`text-[11.5px] font-bold ${
                      idx === 1 ? 'text-white' : 'text-[#262E5C]'
                    }`}
                  >
                    {st.step}
                  </span>
                  <span
                    className={`text-[10px] font-mono-num font-bold px-1.5 py-0.5 rounded ${
                      idx === 1
                        ? 'bg-[#E66F33] text-white'
                        : 'bg-white text-[#3559E0] border border-[#C9D6FF]'
                    }`}
                  >
                    {st.level}
                  </span>
                </div>
                <div
                  className={`text-[10px] font-semibold mt-0.5 ${
                    idx === 1 ? 'text-[#B8CAFF]' : 'text-[#3559E0]'
                  }`}
                >
                  承接主体：{st.owner}
                </div>
                <p
                  className={`text-[10px] mt-1 leading-snug ${
                    idx === 1 ? 'text-[#D5DDF8]' : 'text-slate-600'
                  }`}
                >
                  {st.content}
                </p>
              </div>
              {idx < ONE_PLUS_ONE_STEPS.length - 1 && (
                <div className="flex items-center shrink-0">
                  <ArrowRight className="w-4 h-4 text-[#3559E0]" />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
};
