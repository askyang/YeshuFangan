import React, { useState } from 'react';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Compass,
  Cpu,
  Eye,
  Factory,
  Layers,
  MapPin,
  Rocket,
  Trophy,
  X,
  Zap,
} from 'lucide-react';
import { DualCityBackdrop } from '../DualCityBackdrop';
import { useDeckEdition } from '../../context/DeckEditionContext';

export const Slide17CommercialModel: React.FC = () => {
  const { isXiongan, isXionganExec, isUniversity } = useDeckEdition();

  const rings = [
    {
      name: '内环 · 生产闭环',
      accent: '#E66F33',
      flow: isUniversity
        ? '央企任务书 → 真机实习实训 → 多模态数据存储 → 科研课题与模型迭代'
        : isXionganExec
          ? '任务书 → 真机作业 → 三源定版 → 训模型回流'
          : '任务书 → 真机作业 → 三源数据 → 25%质检 → 训模型 → 回流本体',
    },
    {
      name: '中环 · 能力闭环',
      accent: '#3559E0',
      flow: isUniversity
        ? '高校理论课 → 56门实战课 → 硕博讲师带教 → 权威认证 → 名企直招就业'
        : isXionganExec
          ? '产业 JD → 56 门课 → 6 工位轮转 → 持证就业'
          : '产业 JD → 56 门课 → 6 工位轮转 → 考核证据 → 权威证书 → 就业迭代',
    },
    {
      name: isUniversity ? '外环 · 雄安产教共同体' : '外环 · 区域产业闭环',
      accent: '#323D7A',
      flow: isUniversity
        ? '四校AI人才（数量+质量并重）→ 服务雄安央国企 → 科研与就业持续扩容'
        : isXionganExec
          ? '人才 + 本体 + 数据 → 赋能区域产业 → 自转扩容'
          : isXiongan
            ? '人才 + 机器人 + 可信数据 → 赋能区域产业升级 → 新需求回流扩容'
            : '人才 + 机器人 + 可信数据 → 赋能“33618”升级 → 新需求回流扩容',
    },
  ];

  const tiers = isUniversity
    ? [
        {
          code: '01',
          title: '学生实践实训 · 高阶商业化合作',
          price: '收费服务 · 初期灵活商议',
          role: '区别于高职/企业基础班，聚焦高含科量前沿实训与实习刚需',
          tag: '高含科量实训',
          cardCls: 'bg-white border-[#D6E0F5]',
          titleCls: 'text-[#262E5C]',
          priceCls: 'text-[#3559E0]',
          tagCls: 'text-[#3559E0]',
          target: '首批4所疏解高校人工智能学院本科生、硕士/博士研究生',
          content:
            '开放雄安7万㎡基地 + 1000㎡实景 + 56门高阶课，面向“双一流”AI学院开展真机实战与央企订单实训，数量质量并重并直通名企就业',
        },
        {
          code: '02',
          title: '联合研发 · 教研组课题协同攻关',
          price: '资源互补 · 成果共享',
          role: '破解高校缺多构型设备、缺算力、缺真实产业场景三大科研瓶颈',
          tag: '科研攻关引擎',
          cardCls: 'bg-[#FFF8F4] border-[#F5D8C8]',
          titleCls: 'text-[#262E5C]',
          priceCls: 'text-[#E66F33]',
          tagCls: 'text-[#E66F33]',
          target: '四校人工智能、机器人、自动化、能源地质、林草监测等教研组',
          content:
            '供给多种构型机器人本体、雄安算力与存储及真实产业场景，支撑高校教研组开展高含科量前沿课题研究与国自然/横向项目联合申报',
        },
        {
          code: '03',
          title: '师资共建 · 高端讲师轻量化引入',
          price: '轻资产双师 · 避免团队臃肿',
          role: '借鉴北航等顶尖高校科研团队范式，破解高端课程师资瓶颈',
          tag: '学术×工程融合',
          cardCls: 'bg-[#EEF3FE] border-[#C6D6FB]',
          titleCls: 'text-[#3559E0]',
          priceCls: 'text-[#E66F33]',
          tagCls: 'text-[#3559E0]',
          target: '紧密合作高校与科研团队的导师、助教、在读博士生与博士后',
          content:
            '定向发掘合作高校老师、助教、博后与博士生担任高阶实训讲师，避免自有教学团队臃肿，同时将高校前沿学术成果直接反哺实训课堂',
        },
      ]
    : [
        {
          code: '01',
          title: '标准基础班 · 人才底座',
          price: '0.4 万 / 人次',
          role: '规模流量 + 稳定现金流',
          tag: isXionganExec ? '规模现金流' : '高复购基盘',
          cardCls: 'bg-white border-[#D6E0F5]',
          titleCls: 'text-[#262E5C]',
          priceCls: 'text-[#3559E0]',
          tagCls: 'text-[#3559E0]',
          target: isXionganExec ? '本地高校、职业院校与社会转岗人员' : '本地高校学生、职业院校与社会转岗人员',
          content: isXionganExec
            ? 'L1–L2 实训与工信部/人社部认证，滚动开班、教具高频复用'
            : 'L1–L2 具身数采、基础运维与工信部/人社部职业等级认证，50–90 人标准滚动开班、高频复用教具',
        },
        {
          code: '02',
          title: '精英实战班 · 研创留人',
          price: '2.5–3.2 万 / 人次',
          role: '选拔留人 + 创业孵化',
          tag: 'OPC 孵化引擎',
          cardCls: 'bg-[#FFF8F4] border-[#F5D8C8]',
          titleCls: 'text-[#262E5C]',
          priceCls: 'text-[#E66F33]',
          tagCls: 'text-[#E66F33]',
          target: isXionganExec ? '重点高校硕博、算法开发者与创业团队' : '重点高校硕博、算法开发者与具身创业团队',
          content: isXionganExec
            ? 'L3–L5 仿真部署与模型微调，优秀团队直通 OPC 留人孵化'
            : 'L3–L5 仿真部署、模型微调与项目实战，优秀团队直通 OPC 创新社区，依托数采与算力底座留人孵化',
        },
        {
          code: '03',
          title: '专家定制班 · 央国企专供',
          price: '2.5–3.2 万 / 人次',
          role: '核心高毛利造血引擎',
          tag: isXionganExec ? '高毛利造血' : '直接服务产业',
          cardCls: 'bg-[#EEF3FE] border-[#C6D6FB]',
          titleCls: 'text-[#3559E0]',
          priceCls: 'text-[#E66F33]',
          tagCls: 'text-[#3559E0]',
          target: isXionganExec
            ? '行业央国企与区域链主在岗骨干及储备生'
            : isXiongan
              ? '行业央国企与区域制造链主在岗骨干及定向储备生'
              : '在渝央国企、“33618”制造链主在岗骨干与定向储备生',
          content: isXionganExec
            ? '产线任务书定制实训 + 垂直场景二开、专项数采与 FAE 服务'
            : '按真实产线任务书定制实训并定向输送，同步承接企业垂直场景二次开发、专项数采与产线 FAE 服务',
        },
      ];

  return (
    <div className="h-full flex flex-col justify-between gap-2.5">
      {/* Main 12-Col Split: Left 5 Cols Enlarged 3-Ring Flywheel | Right 7 Cols Self-Sustaining Business Model */}
      <div className="flex-1 min-h-0 grid grid-cols-12 gap-3.5 items-stretch">
        {/* Left 5 cols: Enlarged Concentric 3-Ring Flywheel (Zero Overlap) + 3 Loop Specs */}
        <div className="col-span-5 bg-[#F7F9FE] border border-[#C9D6FF] rounded-lg px-3.5 py-2.5 flex flex-col justify-between gap-2">
          <div className="flex items-center justify-between shrink-0">
            <span className={`${isXionganExec ? 'text-[15px]' : 'text-[12.5px]'} font-bold text-[#262E5C]`}>
              三层闭环自转飞轮
            </span>
            <span
              className={`${isXionganExec ? 'text-[11.5px]' : 'text-[10px]'} font-semibold text-[#3559E0] bg-white border border-[#D4E0FA] px-2 py-0.5 rounded`}
            >
              {isXionganExec ? '内产 · 中育 · 外聚' : '内产 · 中育 · 外聚 · 三环互促'}
            </span>
          </div>

          {/* Enlarged SVG Flywheel — Mathematically spaced 40px+ annular bands so ZERO text touches any ring */}
          <div className="flex-1 min-h-0 flex items-center justify-center">
            <svg
              viewBox="0 0 420 286"
              className="w-full h-full max-h-[282px]"
              role="img"
              aria-label="三层闭环同心自转飞轮图"
            >
              {/* Outer Ring (r=135, top=8, bottom=278) */}
              <circle
                cx="210"
                cy="143"
                r="135"
                fill="#EEF3FF"
                stroke="#323D7A"
                strokeWidth="2.4"
              />
              {/* Outer Clockwise Rotation Chevrons (3 o'clock down, 9 o'clock up) */}
              <polygon points="345,151 339,138 351,138" fill="#323D7A" />
              <polygon points="75,135 69,148 81,148" fill="#323D7A" />

              {/* Outer Top Band (y=8..48 -> 40px band, text dead-center y=32) */}
              <text x="210" y="33" textAnchor="middle" fill="#323D7A" fontSize={isXionganExec ? '14' : '12.5'} fontWeight="700">
                {isUniversity ? '外环 · 雄安产教共同体' : '外环 · 区域产业闭环'}
              </text>
              {/* Outer Bottom Band (y=238..278 -> 40px band, text dead-center y=262) */}
              <text x="210" y="262" textAnchor="middle" fill="#323D7A" fontSize={isXionganExec ? '12' : '10.5'} fontWeight="600">
                {isUniversity
                  ? '直通央国企就业 · 校企共赢扩容'
                  : isXiongan
                    ? '赋能区域产业 · 自转扩容'
                    : '赋能“33618” · 产业自转扩容'}
              </text>

              {/* Middle Ring (r=95, top=48, bottom=238) */}
              <circle
                cx="210"
                cy="143"
                r="95"
                fill="#FFFFFF"
                stroke="#3559E0"
                strokeWidth="2.4"
              />
              {/* Middle Clockwise Rotation Chevrons */}
              <polygon points="305,150 300,139 310,139" fill="#3559E0" />
              <polygon points="115,136 110,147 120,147" fill="#3559E0" />

              {/* Middle Top Band (y=48..90 -> 42px band, text dead-center y=73) */}
              <text x="210" y="74" textAnchor="middle" fill="#3559E0" fontSize={isXionganExec ? '13.5' : '12'} fontWeight="700">
                中环 · 能力闭环
              </text>
              {/* Middle Bottom Band (y=196..238 -> 42px band, text dead-center y=220) */}
              <text x="210" y="220" textAnchor="middle" fill="#3559E0" fontSize={isXionganExec ? '12' : '10.5'} fontWeight="600">
                学用贯通 · 持证就业
              </text>

              {/* Inner Core Ring (r=53, diameter=106px, y=90..196) */}
              <circle cx="210" cy="143" r="53" fill="#E66F33" />
              <circle
                cx="210"
                cy="143"
                r="47"
                fill="none"
                stroke="rgba(255,255,255,0.28)"
                strokeWidth="1.2"
                strokeDasharray="4 3"
              />
              <text x="210" y="139" textAnchor="middle" fill="#FFFFFF" fontSize={isXionganExec ? '14' : '12.5'} fontWeight="700">
                内环 · 生产
              </text>
              <text x="210" y="157" textAnchor="middle" fill="#FFF3EB" fontSize={isXionganExec ? '11' : '9.8'} fontWeight="600">
                三训并行 · 三源成集
              </text>
            </svg>
          </div>

          {/* 3 Compact Loop Explanation Strips */}
          <div className="space-y-1.5 shrink-0">
            {rings.map((r) => (
              <div
                key={r.name}
                className="bg-white border border-[#E2E8F6] rounded px-2.5 py-1.5 border-l-[3px]"
                style={{ borderLeftColor: r.accent }}
              >
                <div
                  className={`${isXionganExec ? 'text-[12.5px]' : 'text-[10.5px]'} font-bold leading-tight`}
                  style={{ color: r.accent }}
                >
                  {r.name}
                </div>
                <div className={`${isXionganExec ? 'text-[11.5px] text-slate-700' : 'text-[9.5px] text-slate-600'} mt-0.5 leading-snug`}>
                  {r.flow}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right 7 cols: 3 Annual Self-Sustaining KPIs + 3-Tier Commercial Product Matrix */}
        <div className="col-span-7 flex flex-col justify-between gap-2.5">
          {/* Top 3 Verified Operational KPIs (Focused on Training, Delivery & Cluster Growth — No Unready Competition KPI) */}
          <div className="grid grid-cols-3 gap-2.5 shrink-0">
            {(isUniversity
              ? [
                  { num: '5大', unit: '现成核心资源', label: '设备·场景·存储·基地·培训', accent: false },
                  { num: '4大', unit: '高校核心刚需', label: '实习·实训·科研课题·算力', accent: true },
                  { num: '3大', unit: '主动合作模式', label: '实践收费·联合研发·硕博讲师', accent: true },
                ]
              : [
                  {
                    num: '1400+',
                    unit: '人次 / 年',
                    label: isXionganExec ? '年度实训与职业认证' : '年度实训与职业认证规模',
                    accent: false,
                  },
                  {
                    num: '30+',
                    unit: '项订单 / 年',
                    label: isXionganExec ? '垂直场景二开与数采' : '垂直场景二开与数采交付',
                    accent: true,
                  },
                  {
                    num: '20+',
                    unit: '家企业 / 年',
                    label: isXionganExec ? 'OPC 孵化与反向聚产' : 'OPC 孵化与反向聚集企业',
                    accent: true,
                  },
                ]
            ).map((kpi) => (
              <div
                key={kpi.label}
                className={`rounded-lg px-3.5 py-2.5 border ${
                  kpi.accent
                    ? 'bg-[#FFF8F4] border-[#F5D8C8]'
                    : 'bg-[#F7F9FE] border-[#C9D6FF]'
                }`}
              >
                <div className="flex items-baseline gap-1.5">
                  <span
                    className={`${isXionganExec ? 'text-[28px]' : 'text-2xl'} font-bold font-mono-num leading-none ${
                      kpi.accent ? 'text-[#E66F33]' : 'text-[#3559E0]'
                    }`}
                  >
                    {kpi.num}
                  </span>
                  <span className={`${isXionganExec ? 'text-[12px]' : 'text-[10.5px]'} font-medium text-slate-500`}>
                    {kpi.unit}
                  </span>
                </div>
                <div className={`${isXionganExec ? 'text-[13px]' : 'text-[11px]'} font-semibold text-[#262E5C] mt-1`}>
                  {kpi.label}
                </div>
              </div>
            ))}
          </div>

          {/* 3-Tier Commercial Product Stack */}
          <div className="flex-1 min-h-0 flex flex-col justify-between gap-2.5">
            {tiers.map((tier) => (
              <div
                key={tier.code}
                className={`flex-1 rounded-lg border px-4 ${isXionganExec ? 'py-3 justify-center gap-2' : 'py-2.5 justify-between'} flex flex-col ${tier.cardCls}`}
              >
                <div className="flex items-center justify-between pb-1.5 border-b border-slate-200/75">
                  <div className="flex items-center gap-2">
                    <span className={`${isXionganExec ? 'text-[13px]' : 'text-[11px]'} font-mono-num font-bold text-[#E66F33]`}>
                      {tier.code}
                    </span>
                    <span className={`${isXionganExec ? 'text-[15.5px]' : 'text-[13px]'} font-bold ${tier.titleCls}`}>
                      {tier.title}
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className={`${isXionganExec ? 'text-[15px]' : 'text-[12.5px]'} font-mono-num font-bold ${tier.priceCls}`}>
                      {tier.price}
                    </span>
                    <span
                      className={`${isXionganExec ? 'text-[11.5px]' : 'text-[10px]'} font-bold px-2 py-0.5 rounded bg-white/80 border border-slate-200/80 ${tier.tagCls}`}
                    >
                      {tier.tag}
                    </span>
                  </div>
                </div>

                <div
                  className={`${isXionganExec ? 'space-y-1.5 text-[13px] leading-[1.45]' : 'mt-1.5 space-y-1 text-[11px] leading-snug'} text-slate-700`}
                >
                  <p>
                    <strong className="text-[#262E5C]">{isXionganExec ? '客群：' : '目标客群：'}</strong>
                    {tier.target}
                  </p>
                  <p>
                    <strong className="text-[#262E5C]">{isXionganExec ? '交付：' : '核心交付：'}</strong>
                    {tier.content}
                  </p>
                </div>

                {!isXionganExec && (
                  <div className="mt-1 pt-1 border-t border-slate-200/60 flex items-center justify-between text-[10px]">
                    <span className="text-slate-500">商业角色：{tier.role}</span>
                    <span className="font-semibold text-[#262E5C]">对应飞轮供能 · 稳定自造血</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Business Priority Hierarchy Bar */}
      <div
        className={`bg-[#323D7A] text-white rounded px-4 ${isXionganExec ? 'py-2 text-[13px]' : 'py-1.5 text-[11px]'} flex items-center justify-between shrink-0`}
      >
        <span className="font-bold text-[#B8CAFF]">{isXionganExec ? '经营优先级：' : '可持续发展经营优先级：'}</span>
        <div className="flex items-center gap-2.5">
          <span className="font-bold text-[#FFB088]">
            {isXionganExec ? '① 核心盈利（定制/认证/二开）' : '① 核心盈利（定制班 / 认证班 / 场景二开）'}
          </span>
          <ArrowRight className="w-3 h-3 text-[#9FB4FF]" />
          <span className="font-bold text-white">
            {isXionganExec ? '② 支撑衍生（OPC/数据算力）' : '② 支撑衍生（OPC 孵化 / 数据与算力服务）'}
          </span>
          <ArrowRight className="w-3 h-3 text-[#9FB4FF]" />
          <span className="font-semibold text-[#D5DDF8]">
            {isXionganExec ? '③ 生态增值（联盟/示范/聚产）' : '③ 生态增值（产教联盟 / 实景示范 / 招商聚产）'}
          </span>
        </div>
      </div>
    </div>
  );
};

export const Slide19ProvenCases: React.FC = () => {
  const { isXiongan, isXionganExec } = useDeckEdition();
  const [zoomedIndex, setZoomedIndex] = useState<number | null>(null);

  const chain = [
    { n: '01', t: '旗舰载体', s: isXionganExec ? '7万㎡标杆' : '7万㎡+1000㎡投运' },
    { n: '02', t: '三训并行', s: isXionganExec ? '人·机·模同产' : '人·机器·模型同产' },
    { n: '03', t: '三源汇聚', s: '培训·数采·场景' },
    { n: '04', t: '定版数据', s: isXionganExec ? '5000h · 96.7%' : '5000h 96.7%合格' },
    { n: '05', t: '仿真部署', s: '2Sim验证→真机' },
    { n: '06', t: '产线交付', s: isXionganExec ? '进500强产线' : '走进500强实景' },
  ];

  const cases = [
    {
      idx: '01',
      tag: '规模数采实景',
      title: '规模化原子任务数采矩阵',
      metrics: isXionganExec ? '人效 3.65h · 合格 96.7%' : '人效 2.05→3.65h · 合格 96.7%',
      desc: isXionganExec
        ? '多台套轮式双臂并行数采，合格率升至 96.7%，停机降至 155h。'
        : '多台套轮式双臂按标准工位并行数采，两个月实测合格率从 86.2% 跃升至 96.7%，月停机由 200h 压降至 155h。',
      generalFit: '复刻：1000㎡ 标准创训核心数采区',
      chongqingFit: '复刻：重庆 1000㎡ 创训核心数采区',
      img: '/assets/aistudio/____-_____6210f025.png',
      imgClass: 'w-full h-full object-cover object-[42%_20%] scale-[1.34]',
      icon: Layers,
      accent: 'blue' as const,
    },
    {
      idx: '02',
      tag: '世界 500 强产线',
      title: '施耐德灯塔工厂料箱协同',
      metrics: isXionganExec ? '多 SKU 达标 · 人机协同' : '多 SKU 节拍达标 · 人机协同',
      desc: isXionganExec
        ? '双臂直入施耐德离散车间，人机协同完成多规格料箱拆码垛。'
        : '轮式双臂机器人直入施耐德离散制造车间，与工人同岗协同完成多规格料箱拆码垛与打包转运。',
      generalFit: '复刻：汽车/装备离散制造柔性产线',
      chongqingFit: '复刻：重庆汽车/装备制造柔性产线',
      img: '/assets/aistudio/____-______________f333a974.png',
      imgClass: 'w-full h-full object-cover object-center',
      icon: Factory,
      accent: 'orange' as const,
    },
    {
      idx: '03',
      tag: '3C 精密制造',
      title: '3C 服务器主机柔顺装配',
      metrics: '匹配度 >90% · 成本降 60%',
      desc: isXionganExec
        ? '力控协作臂配双目视觉，完成服务器机箱高精度插装与理线。'
        : '力控协作臂配双目深度视觉，完成服务器机箱内部高精度器件插装、线束整理与装配策略验证。',
      generalFit: '复刻：3C 电子与精密制造装配产线',
      chongqingFit: '复刻：重庆万亿级笔电与 3C 集群',
      img: '/assets/aistudio/____-3C________c6f1c452.png',
      imgClass: 'w-full h-full object-cover object-center scale-[1.12]',
      icon: Cpu,
      accent: 'blue' as const,
    },
    {
      idx: '04',
      tag: '能源电力运维',
      title: '工业电气开关柜双臂操作',
      metrics: isXionganExec ? '高压替代 · 精准合分闸' : '高压替代 · 精准旋钮/合分闸',
      desc: isXionganExec
        ? '移动双臂执行开关柜旋钮识别与合分闸，验证高危运维替代。'
        : '移动轨道双臂机器人执行高压配电/开关柜旋钮识别、仪表复核与开关操作，验证高危运维替代。',
      generalFit: '复刻：能源电网与智慧电站运维实景',
      chongqingFit: '复刻：川渝特高压电网与智慧电站',
      img: '/assets/aistudio/____-___________f3bd9f09.png',
      imgClass: 'w-full h-full object-cover object-[56%_36%] scale-[1.12]',
      icon: Zap,
      accent: 'orange' as const,
    },
  ];

  const zoomedCase = zoomedIndex !== null ? cases[zoomedIndex] : null;

  return (
    <div className="relative h-full flex flex-col justify-between gap-2.5">
      {/* Top 6-Node Verification Chain (Compact Airy Strip) */}
      <div className="shrink-0 bg-[#F2F6FF] border border-[#D4E0FA] text-[#22284E] rounded px-3.5 py-2">
        <div className="flex items-center justify-between mb-1.5">
          <span className={`${isXionganExec ? 'text-[13.5px]' : 'text-[11.5px]'} font-bold text-[#262E5C]`}>
            {isXionganExec
              ? '全链路实证：雄安旗舰训练场 → 世界 500 强与 3C / 电力真实产线'
              : '全链路可核验证据链：从旗舰训练场到世界 500 强与 3C / 电力真实产线'}
          </span>
          <span className={`${isXionganExec ? 'text-[11px]' : 'text-[10px]'} font-mono-num font-bold text-[#E66F33]`}>
            END-TO-END VERIFIED
          </span>
        </div>
        <div className="grid grid-cols-6 gap-2">
          {chain.map((c) => (
            <div key={c.n} className="bg-white border border-[#DCE5FA] rounded px-2.5 py-1.5 flex items-center justify-between gap-1.5">
              <div className="min-w-0">
                <div className="flex items-center gap-1">
                  <span className={`${isXionganExec ? 'text-[11px]' : 'text-[9.5px]'} font-mono-num font-bold text-[#E66F33]`}>
                    {c.n}
                  </span>
                  <span className={`${isXionganExec ? 'text-[13px]' : 'text-[11px]'} font-bold text-[#262E5C] truncate`}>
                    {c.t}
                  </span>
                </div>
                <div className={`${isXionganExec ? 'text-[11px]' : 'text-[9.5px]'} text-slate-500 truncate`}>{c.s}</div>
              </div>
              <ArrowRight className="w-3 h-3 text-[#3559E0]/50 shrink-0" />
            </div>
          ))}
        </div>
      </div>

      {/* Center 4-Column Real Project Case Photo Showcase */}
      <div className="flex-1 min-h-0 grid grid-cols-4 gap-3">
        {cases.map((item, idx) => {
          const Icon = item.icon;
          const isOrange = item.accent === 'orange';
          return (
            <div
              key={item.idx}
              className="bg-white border border-[#E2E8F6] rounded-md overflow-hidden flex flex-col justify-between shadow-2xs"
            >
              {/* Clean Borderless Photo Viewport */}
              <div className="relative h-[188px] shrink-0 overflow-hidden bg-[#F5F7FC] border-b border-[#E2E8F6] group">
                <img
                  src={item.img}
                  alt={item.title}
                  className={item.imgClass}
                />
                <div
                  className={`absolute top-2 left-2 flex items-center gap-1 bg-white/92 backdrop-blur-[2px] border border-[#DCE5FA] px-2 py-0.5 rounded ${isXionganExec ? 'text-[11.5px]' : 'text-[10px]'} font-bold text-[#262E5C] shadow-2xs`}
                >
                  <Icon className={`w-3 h-3 ${isOrange ? 'text-[#E66F33]' : 'text-[#3559E0]'}`} />
                  <span>{item.tag}</span>
                </div>
                <span className="absolute top-2 right-2 bg-[#323D7A]/88 text-white font-mono-num text-[9.5px] font-bold px-1.5 py-0.5 rounded">
                  CASE {item.idx}
                </span>
                <button
                  type="button"
                  onClick={() => setZoomedIndex(idx)}
                  className="no-print absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity bg-[#323D7A]/90 hover:bg-[#3559E0] text-white text-[10px] font-semibold px-2 py-0.5 rounded flex items-center gap-1 cursor-pointer"
                  title="查看实景原图"
                >
                  <Eye className="w-3 h-3" />
                  <span>看大图</span>
                </button>
              </div>

              {/* Structured Case Evidence Body */}
              <div className="flex-1 p-3 flex flex-col justify-between gap-1.5">
                <div>
                  <div className="flex items-center justify-between gap-1">
                    <span
                      className={`${isXionganExec ? 'text-[12px]' : 'text-[10px]'} font-mono-num font-bold ${
                        isOrange ? 'text-[#E66F33]' : 'text-[#3559E0]'
                      }`}
                    >
                      {item.metrics}
                    </span>
                  </div>
                  <h3 className={`${isXionganExec ? 'text-[15.5px]' : 'text-[13.5px]'} font-bold text-[#262E5C] mt-0.5 leading-snug`}>
                    {item.title}
                  </h3>
                  <p
                    className={`${isXionganExec ? 'text-[12.5px] text-slate-700 mt-1.5 leading-[1.45]' : 'text-[10.8px] text-slate-600 mt-1 leading-relaxed'}`}
                  >
                    {item.desc}
                  </p>
                </div>

                <div
                  className={`pt-1.5 border-t ${isXionganExec ? 'text-[11.5px] font-bold' : 'text-[10px] font-semibold'} truncate ${
                    isOrange
                      ? 'border-[#F5D8C8] text-[#C8531A]'
                      : 'border-[#E6ECF8] text-[#3559E0]'
                  }`}
                >
                  {isXiongan ? item.generalFit : item.chongqingFit}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom National Media, Universities & Competition Ecosystem Strip */}
      <div className="shrink-0 bg-[#F7F9FE] border border-[#E2E8F6] rounded px-4 py-2 grid grid-cols-3 gap-4 items-center">
        <div className="flex items-center gap-2.5 min-w-0">
          <Building2 className="w-4 h-4 text-[#E66F33] shrink-0" />
          <div className="min-w-0">
            <div className={`${isXionganExec ? 'text-[13.5px]' : 'text-[11px]'} font-bold text-[#262E5C] truncate`}>
              {isXionganExec ? '央视网报道 · 雄安实景投运' : '央视网权威报道 · 雄安旗舰实景投运'}
            </div>
            <div className={`${isXionganExec ? 'text-[11.5px]' : 'text-[9.5px]'} text-slate-500 truncate`}>
              {isXionganExec ? '2000+ 人次 · 36 期实训实证' : '2000+ 人次 · 36 期实训 · 《我给机器人当老师》专题实证'}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2.5 border-l border-[#DCE5FA] pl-4 min-w-0">
          <Trophy className="w-4 h-4 text-[#3559E0] shrink-0" />
          <div className="min-w-0">
            <div className={`${isXionganExec ? 'text-[13.5px]' : 'text-[11px]'} font-bold text-[#262E5C] truncate`}>
              {isXionganExec ? '300+ 合作院校 · 产教网络' : '300+ 合作院校 · 全国产教融合网络'}
            </div>
            <div className={`${isXionganExec ? 'text-[11.5px]' : 'text-[9.5px]'} text-slate-500 truncate`}>
              {isXionganExec ? '省级产教联合体与双师研修' : '深耕省级市域产教联合体建设与双师型师资研修组织'}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2.5 border-l border-[#DCE5FA] pl-4 min-w-0">
          <CheckCircle2 className="w-4 h-4 text-[#7862E8] shrink-0" />
          <div className="min-w-0">
            <div className={`${isXionganExec ? 'text-[13.5px]' : 'text-[11px]'} font-bold text-[#262E5C] truncate`}>
              {isXionganExec ? '睿抗白名单赛事 · 标准复刻' : '睿抗白名单赛事 · 可核验可复刻标准'}
            </div>
            <div className={`${isXionganExec ? 'text-[11.5px]' : 'text-[9.5px]'} text-slate-500 truncate`}>
              {isXionganExec
                ? '以赛选育 OPC 种子 · 模块化区域复制'
                : isXiongan
                  ? '以赛促训选拔 OPC 种子团队，全部案例可直接模块化区域复制'
                  : '以赛促训选拔 OPC 种子团队，全部案例可直接移植重庆'}
            </div>
          </div>
        </div>
      </div>

      {/* Optional Live Q&A Lightbox Modal (no-print) */}
      {zoomedCase && (
        <div
          className="no-print absolute inset-0 z-30 bg-[#1F2760]/80 backdrop-blur-[2px] rounded flex items-center justify-center p-6"
          onClick={() => setZoomedIndex(null)}
        >
          <div
            className="bg-white rounded-lg shadow-2xl border border-[#E2E8F6] max-w-3xl w-full max-h-full flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 py-2.5 bg-[#323D7A] text-white flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-bold">
                <span className="text-[#FF9B6A] font-mono-num">CASE {zoomedCase.idx}</span>
                <span>{zoomedCase.title}</span>
                <span className="text-[#C7D8FF] font-normal">· {zoomedCase.metrics}</span>
              </div>
              <button
                type="button"
                onClick={() => setZoomedIndex(null)}
                className="p-1 hover:bg-white/15 rounded cursor-pointer"
                aria-label="关闭大图"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 bg-[#F7F9FE] flex items-center justify-center max-h-[500px] overflow-hidden">
              <img
                src={zoomedCase.img}
                alt={zoomedCase.title}
                className="max-h-[460px] w-auto object-contain rounded shadow-sm"
              />
            </div>
            <div className="px-4 py-2.5 bg-white border-t border-[#E2E8F6] flex items-center justify-between text-xs">
              <span className="text-slate-600">{zoomedCase.desc}</span>
              <span className="font-bold text-[#3559E0] shrink-0 ml-4">
                {isXiongan ? zoomedCase.generalFit : zoomedCase.chongqingFit}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export const Slide20ChongqingBlueprint: React.FC = () => {
  const { isXiongan, isXionganExec, isUniversity } = useDeckEdition();

  const mappings = isUniversity
    ? [
        {
          xiongan: '北京交通大学（雄安校区 · AI/交通物流/信息）',
          target: '物流分拣与地下管廊真机实景 + 56门课 + 算力存储',
          scene: '雄安邮政 · 雄安管廊 · 施耐德/一汽',
        },
        {
          xiongan: '北京科技大学（雄安校区 · AI/智能制造/自动化）',
          target: '离散制造三工站产线 + 受限空间特种制造真机集群',
          scene: '施耐德 · 中国一汽 · 中远重工 · 华能',
        },
        {
          xiongan: '北京林业大学（雄安校区 · AI/生态园林/监测应急）',
          target: '无GNSS四足/轮足林地巡检 + 应急消防实景工位',
          scene: '雄安园林 · 消防学院 · 城市服务生态',
        },
        {
          xiongan: '中国地质大学（北京）（雄安校区 · AI/能源石化/地下）',
          target: '石油石化防爆阀门巡检 + 风光储电站与地下受限空间',
          scene: '中国石油·昆仑数智（雄安）· 中国华能',
        },
        {
          xiongan: '四校人工智能学院共性刚需（实习·实训·课题·算力）',
          target: '设备 + 场景 + 存储 + 基地 + 培训五大现成资源打包',
          scene: '商业实训 · 联合课题 · 博士/博后讲师',
        },
      ]
    : isXionganExec
      ? [
          {
            xiongan: '智能/特种制造（施耐德 / 一汽 / 中远）',
            target: '区域汽车、3C 与高端装备链主产线',
            scene: '上下料、装配、拆码垛',
          },
          {
            xiongan: '石化 & 电力（昆仑数智 / 中国华能）',
            target: '区域化工园区、输变电与新能源场站',
            scene: '高危阀门、配电柜巡检',
          },
          {
            xiongan: '管廊 / 应急 / 园区（雄安实景标杆）',
            target: '城市管网、消防侦检与智慧园区',
            scene: '越障巡检、受限空间侦检',
          },
          {
            xiongan: '快递物流分拣（雄安邮政）',
            target: '区域物流枢纽、智慧仓与保税分拨',
            scene: '非标包裹分拣、无人转运',
          },
          {
            xiongan: '“三叉戟” + 56 门课 + OPC 平台',
            target: '1000㎡ 创训核心 + 本地“1+1”联盟',
            scene: '育人→留人→服产→聚产',
          },
        ]
      : isXiongan
        ? [
            {
              xiongan: '智能制造与特种制造（施耐德 / 一汽 / 中远重工）',
              target: '区域汽车、3C 电子与高端装备链主柔性产线',
              scene: '上下料、精密装配、焊装与拆码垛',
            },
            {
              xiongan: '石油石化 & 能源电力（昆仑数智 / 中国华能）',
              target: '区域大型化工园区、输变电网络与新能源智慧场站',
              scene: '高危阀门操作、配电柜巡检与倒闸辅助',
            },
            {
              xiongan: '市政管廊 & 城市应急 & 公园（雄安管廊 / 消防 / 园林）',
              target: '城市地下综合管网、桥隧消防应急与智慧园区治理',
              scene: '多地形越障巡检、受限空间先遣侦检',
            },
            {
              xiongan: '快递物流分拣（雄安邮政）',
              target: '区域枢纽物流中心、智慧云仓与保税港区智能分拨',
              scene: '非标包裹柔性分拣、仓储无人转运',
            },
            {
              xiongan: '雄安“三叉戟”载体 + 56门课 + OPC可信平台',
              target: '区域 1000㎡ 创训核心 + 本地高校“1+1”产教联盟',
              scene: '育人→留人OPC创业→服产→反向聚产',
            },
          ]
        : [
            {
              xiongan: '智能制造与特种制造（施耐德 / 一汽 / 中远重工）',
              target: '重庆“33618”万亿级智能网联新能源汽车、笔电 3C 与高端装备产线',
              scene: '上下料、精密装配、焊装与拆码垛',
            },
            {
              xiongan: '石油石化 & 能源电力（昆仑数智 / 中国华能）',
              target: '川渝天然气化工园区、特高压电网与抽水蓄能智慧电站',
              scene: '高危阀门操作、配电柜巡检与倒闸辅助',
            },
            {
              xiongan: '市政管廊 & 城市应急 & 公园（雄安管廊 / 消防 / 园林）',
              target: '重庆 8D 山地超大城市隧道管网、桥隧消防应急与两江四岸治理',
              scene: '多地形越障巡检、受限空间先遣侦检',
            },
            {
              xiongan: '快递物流分拣（雄安邮政）',
              target: '西部陆海新通道国际物流枢纽、果园港与保税港区智能分拨',
              scene: '非标包裹柔性分拣、仓储无人转运',
            },
            {
              xiongan: '雄安“三叉戟”载体 + 56门课 + OPC可信平台',
              target: '重庆两江/西部科学城 1000㎡ 创训核心 + 重庆大学/重邮等高校联盟',
              scene: '育人→留人OPC创业→服产→反向聚产',
            },
          ];

  const phases = isUniversity
    ? [
        {
          phase: '一期 · 校院对接与联合立项',
          window: '合作启动期（0–3 个月）',
          tag: '机制落地',
          variant: 'dark' as const,
          items: [
            '与四校校领导及人工智能等相关学院开展专题对接与雄安基地考察',
            '一校一策锁定“高阶学生实训 + 央国企真题联合研发”首批试点方向',
            '借鉴顶尖高校团队范式，启动导师/助教/博士/博后高阶讲师共建',
          ],
          deliverable: '四校合作框架协议落地 · 首批联合研发课题立项 · 双师团队组建',
        },
        {
          phase: '二期 · 规模实训与科研协同',
          window: '全面运行期（3–12 个月）',
          tag: '科研育人',
          variant: 'blue' as const,
          items: [
            '全面向四校开放 1000㎡ 实景基地、全形态异构本体与 27 台 GPU 工作站',
            '批量承接本科/硕博高阶实践实训与毕业设计，实现数量质量双达标',
            '开放工业级多模态数据集支撑教研组攻关，同步打通央国企实习直招',
          ],
          deliverable: '高阶实训规模开班 · 顶会论文/横向课题产出 · 央企实习录用贯通',
        },
        {
          phase: '三期 · 雄安高校产教共同体',
          window: '深化领跑期（长期共建）',
          tag: '标杆示范',
          variant: 'orange' as const,
          items: [
            '推动四校具身智能课程学分互认、L1–L6 能力认证与规划教材联编出版',
            '联合申报国家级一流课程、重点实验室共建与国家重大科研专项',
            '持续孵化高校硕博科研转化成果，打造国家级具身智能产教融合高地',
          ],
          deliverable: '国家级高校产教融合标杆 · 人才、科研与产业转化规模化输出',
        },
      ]
    : isXionganExec
      ? [
          {
            phase: '一期 · 标准载体快建验收',
            window: '0–90 天',
            tag: '快建即用',
            variant: 'dark' as const,
            items: [
              '按实测 CAD 蓝图落地 1000㎡ 创训核心',
              '部署 27 台算力节点与全形态机器人集群',
              '上线本地化 OPC 具身数据可信安全底座',
            ],
            deliverable: '载体投运 · 可信底座验收 · 首批开班',
          },
          {
            phase: '二期 · 企景共建与自造血',
            window: '3–12 个月',
            tag: '育人服产',
            variant: 'blue' as const,
            items: [
              '携手链主落地「景·训·岗」与本土任务书',
              '跑通高校“1+1”模式，年培认证 1400+ 人',
              '举办区域具身技能赛与 OPC 团队孵化',
            ],
            deliverable: '30+ 场景交付 · 订单班定向就业闭环',
          },
          {
            phase: '三期 · 跨区标准与数据互联',
            window: '2–3 年',
            tag: '战略领跑',
            variant: 'orange' as const,
            items: [
              '打通与雄安的课程标准、考核与数据互联',
              '反向聚集 50+ 本体、部件与算法企业',
              '建成辐射区域、自造血的具身创新标杆',
            ],
            deliverable: '国家级示范节点 · 产业链反向集聚',
          },
        ]
      : isXiongan
        ? [
            {
              phase: '一期 · 标准载体快建验收',
              window: '0–90 天',
              tag: '快建即用',
              variant: 'dark' as const,
              items: [
                '按最新实测 CAD 蓝图落地 1000㎡ 区域标准创训核心区',
                '部署 27 台移动计算节点与跨本体异构机器人集群',
                '上线本地化 OPC 具身数据可信安全平台（零信任网关+一体机）',
              ],
              deliverable: '创训核心区投运 · OPC 密文底座验收 · 首批标准课程开班',
            },
            {
              phase: '二期 · 企景共建与自造血',
              window: '3–12 个月',
              tag: '育人服产',
              variant: 'blue' as const,
              items: [
                '携手央国企与区域链主落地「景·训·岗」三维赋能与首批本土任务书',
                '跑通高校“1+1”产教合作模式，年培认证 1400+ 具身技能人才',
                '联合主办区域具身智能技能赛与 OPC 创新创业孵化活动',
              ],
              deliverable: '30+ 产线场景二开/数采交付 · 链主企业订单班直通就业',
            },
            {
              phase: '三期 · 跨区标准与数据互联',
              window: '2–3 年',
              tag: '战略领跑',
              variant: 'orange' as const,
              items: [
                '打通与雄安旗舰训练场的课程标准、考核互认与可信数据互联',
                '反向聚集 50+ 具身本体、核心零部件与模型算法企业落户区域',
                '形成辐射周边产业带、稳定自造血的国家级具身智能创新示范标杆',
              ],
              deliverable: '跨区标准互联 · 50+ 具身生态企业反向集聚',
            },
          ]
        : [
            {
              phase: '一期 · 快速复制验收',
              window: '0–90 天',
              tag: '快建即用',
              variant: 'dark' as const,
              items: [
                '按最新实测 CAD 蓝图落地 1000㎡ 重庆创训核心区',
                '部署 27 台移动计算节点与跨本体机器人集群',
                '上线本地化 OPC 具身数据可信安全平台（零信任网关+一体机）',
              ],
              deliverable: '重庆创训核心投运 · OPC 密文底座验收 · 首批课程开班',
            },
            {
              phase: '二期 · 本土深耕造血',
              window: '3–12 个月',
              tag: '育人服产',
              variant: 'blue' as const,
              items: [
                '对接长安、赛力斯、笔电与在渝央国企固化首批重庆特色任务书',
                '联动重庆大学、重邮、重庆理工等院校年培认证 1400+ 人才',
                '联合主办“西部具身智能创新挑战赛 & OPC 创新大赛”',
              ],
              deliverable: '30+ 产线场景二开/数采交付 · 链主企业订单班直通就业',
            },
            {
              phase: '三期 · 国家双核互联',
              window: '2–3 年',
              tag: '战略领跑',
              variant: 'orange' as const,
              items: [
                '打通“雄安—重庆”南北双核课程标准、考核互认与可信数据互联',
                '反向聚集 50+ 具身本体、核心零部件与模型算法企业落户重庆',
                '形成辐射成渝双城经济圈、服务国家具身智能战略的西部标杆',
              ],
              deliverable: '雄安—重庆南北双核互联 · 50+ 具身生态企业反向集聚',
            },
          ];

  return (
    <div className="h-full flex flex-col justify-between gap-3.5">
      {/* Top Standardized Mapping Matrix (Balanced ~49% Vertical Share) */}
      <div className="shrink-0 bg-white border border-[#E2E8F6] rounded-md p-3.5 shadow-2xs">
        <div className="flex items-center justify-between mb-2">
          <span className={`${isXionganExec ? 'text-[15px]' : 'text-[13px]'} font-bold text-[#262E5C]`}>
            {isUniversity
              ? '“雄安首批4所疏解高校优势学科 × 五大核心资源 × 央国企就业出口”精准合作矩阵'
              : isXiongan
                ? '“雄安标准模块 × 区域产业”标准化复制矩阵'
                : '“雄安标准模块 × 重庆产业禀赋”精准映射蓝图'}
          </span>
          <span className={`${isXionganExec ? 'text-[12.5px]' : 'text-[11px]'} font-bold text-[#E66F33]`}>
            {isUniversity
              ? '一校一策深度协同 · 贯通校企联合研发与高质量就业'
              : isXiongan
                ? '标准底座 + 属地场景 · 90 天模块复刻'
                : '不做生硬照搬 · 锚定重庆“33618”现代制造业集群'}
          </span>
        </div>

        <table className={`w-full ${isXionganExec ? 'text-[13px]' : 'text-[11.5px]'} border-collapse`}>
          <thead>
            <tr className="bg-[#323D7A] text-white">
              <th className="text-left py-2 px-3 font-semibold w-[34%]">
                {isUniversity ? '首批疏解高校雄安校区与优势学科' : '雄安已验证成熟模块'}
              </th>
              <th className="text-left py-2 px-3 font-semibold w-[40%]">
                {isUniversity
                  ? '我方开放核心资源（设备·场景·存储·基地·培训）'
                  : isXiongan
                    ? '区域产业标准化承接接口'
                    : '重庆“33618”与超大城市精准锚定'}
              </th>
              <th className="text-left py-2 px-3 font-semibold w-[26%]">
                {isUniversity ? '直通名企就业出口 / 合作抓手' : '核心落地作业'}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E6ECFA]">
            {mappings.map((row, idx) => (
              <tr key={row.xiongan} className={idx % 2 === 0 ? 'bg-white' : 'bg-[#F7F9FE]'}>
                <td className="py-2 px-3 font-medium text-slate-700 leading-snug">{row.xiongan}</td>
                <td className="py-2 px-3 font-bold text-[#3559E0] leading-snug">{row.target}</td>
                <td className="py-2 px-3 text-[#E66F33] font-semibold leading-snug">{row.scene}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Bottom 3-Phase Roadmap (Balanced ~49% Vertical Share — Zero Dead Bottom Whitespace) */}
      <div className="flex-1 min-h-0 grid grid-cols-3 gap-3.5">
        {phases.map((p) => (
          <div
            key={p.phase}
            className={`rounded-md border p-4 flex flex-col justify-between ${
              p.variant === 'dark'
                ? 'bg-[#EEF3FE] text-[#22284E] border-[#C6D6FB]'
                : p.variant === 'blue'
                  ? 'bg-[#F7F9FE] text-[#22284E] border-[#DCE5FA]'
                  : 'bg-[#FFF8F4] text-[#22284E] border-[#F5D8C8]'
            }`}
          >
            <div>
              {/* Card Header */}
              <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-slate-200/80">
                <div className="min-w-0">
                  <div
                    className={`${isXionganExec ? 'text-[16px]' : 'text-[13.5px]'} font-bold leading-tight truncate ${
                      p.variant === 'dark'
                        ? 'text-[#3559E0]'
                        : p.variant === 'blue'
                          ? 'text-[#262E5C]'
                          : 'text-[#E66F33]'
                    }`}
                  >
                    {p.phase}
                  </div>
                  <div className={`${isXionganExec ? 'text-[12px]' : 'text-[10.5px]'} font-mono-num font-semibold text-slate-500 mt-0.5`}>
                    实施周期：{p.window}
                  </div>
                </div>
                <span
                  className={`shrink-0 ${isXionganExec ? 'text-[11.5px]' : 'text-[10.5px]'} font-mono-num px-2 py-0.5 rounded font-bold ${
                    p.variant === 'dark'
                      ? 'bg-[#3559E0] text-white'
                      : p.variant === 'orange'
                        ? 'bg-[#E66F33] text-white'
                        : 'bg-white border border-[#C9D6FF] text-[#3559E0]'
                  }`}
                >
                  {p.tag}
                </span>
              </div>

              {/* Phase Bullets (Spacious & Easy to Read) */}
              <ul className="space-y-2.5 mt-3">
                {p.items.map((it) => (
                  <li
                    key={it}
                    className={`${isXionganExec ? 'text-[13px] leading-[1.45]' : 'text-[11.8px] leading-[1.48]'} flex items-start gap-2 text-slate-700`}
                  >
                    <CheckCircle2
                      className={`w-4 h-4 shrink-0 mt-0.5 ${
                        p.variant === 'orange' ? 'text-[#E66F33]' : 'text-[#3559E0]'
                      }`}
                    />
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Bottom Milestone Deliverable Anchor (Eliminates Vertical Void) */}
            <div
              className={`mt-3 rounded px-3 py-2 border ${
                p.variant === 'dark'
                  ? 'bg-white/90 border-[#C6D6FB]'
                  : p.variant === 'blue'
                    ? 'bg-white border-[#DCE5FA]'
                    : 'bg-white/95 border-[#F5D8C8]'
              }`}
            >
              <div className={`${isXionganExec ? 'text-[11px]' : 'text-[9.5px]'} font-bold tracking-wide text-slate-500`}>
                阶段验收交付物
              </div>
              <div
                className={`${isXionganExec ? 'text-[12.5px]' : 'text-[11px]'} font-bold mt-0.5 leading-snug ${
                  p.variant === 'orange' ? 'text-[#C8531A]' : 'text-[#262E5C]'
                }`}
              >
                {p.deliverable}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const Slide21Closing: React.FC<{ totalSlides?: number }> = ({ totalSlides = 20 }) => {
  const { edition, isXiongan, isXionganExec, isUniversity } = useDeckEdition();

  const actions = isUniversity
    ? [
        {
          num: '01',
          title: '开展校院两级专题对接与基地考察',
          desc: '诚邀北交大、北科大、北林大、中国地大（北京）校领导及人工智能相关学院实地考察雄安训练场，一校一策敲定合作框架。',
          icon: MapPin,
        },
        {
          num: '02',
          title: '启动「高阶实训 + 联合研发」双试点',
          desc: '率先围绕优势学科锁定 1–2 个教研组，落地高含科量联合实训班与“央国企真题 + 真机算力”联合科研攻关项目。',
          icon: Factory,
        },
        {
          num: '03',
          title: '共建高阶双师队伍与名企就业通道',
          desc: '借鉴顶尖高校科研团队范式共建导师/博士/博后讲师团，同步联合昆仑数智、华能、雄安管廊、施耐德开通实习与就业直通车。',
          icon: Rocket,
        },
      ]
    : isXionganExec
      ? [
          {
            num: '01',
            title: '启动载体选址与空间规划',
            desc: '敲定 1000㎡ 创训核心与“三叉戟”选址，按实测 CAD 启动 90 天快建。',
            icon: MapPin,
          },
          {
            num: '02',
            title: '锁定链主落位「三维赋能」',
            desc: '对接 3–5 家央国企与区域链主，固化首批本土实景任务书。',
            icon: Factory,
          },
          {
            num: '03',
            title: '筹建“1+1”联盟与 OPC 生态',
            desc: '联动高校共建产教联合体，同步启动 OPC 创新孵化与技能赛。',
            icon: Rocket,
          },
        ]
      : isXiongan
        ? [
            {
              num: '01',
              title: '启动标准载体选址与空间规划',
              desc: '共同敲定区域 1000㎡ 具身智能创训核心区及“三叉戟”配套选址，按最新实测 CAD 蓝图启动 90 天快建筹备。',
              icon: MapPin,
            },
            {
              num: '02',
              title: '锁定链主企业落位「三维赋能」',
              desc: '对接 3–5 家行业央国企与区域制造链主，按「场景共建·业务定训·就业托底」固化首批本土实景任务书与用人需求。',
              icon: Factory,
            },
            {
              num: '03',
              title: '筹建“1+1”产教联盟与 OPC 生态',
              desc: '联合本地重点高校、职院及行业学会共建市域产教联合体，同步策划区域具身智能技能赛与 OPC 创新孵化。',
              icon: Rocket,
            },
          ]
        : [
            {
              num: '01',
              title: '启动标准载体选址与空间规划',
              desc: '共同敲定重庆 1000㎡ 具身智能创训核心区及“三叉戟”配套选址，按最新实测 CAD 蓝图启动 90 天快建筹备。',
              icon: MapPin,
            },
            {
              num: '02',
              title: '对接首批链主企业与场景清单',
              desc: '恳请市经信及园区牵头对接 3–5 家重庆“33618”龙头制造及在渝央国企，固化首批本土实景任务书与用人需求。',
              icon: Factory,
            },
            {
              num: '03',
              title: '筹建产教联盟与西部 OPC 大赛',
              desc: '联合重庆大学、重邮等本地高校及行业学会共建产教联合体，同步策划首届成渝具身智能 OPC 创新大赛。',
              icon: Rocket,
            },
          ];

  /* ==========================================================================
   * 1. UNIVERSITY EDITION — Light Archival Academic Monograph Closing
   * ======================================================================== */
  if (isUniversity) {
    return (
      <div
        data-edition={edition}
        className="relative w-full h-full flex flex-col justify-between p-10 xl:p-12 overflow-hidden bg-[#FAF8F2] text-[#1B254A]"
      >
        <div className="absolute top-0 inset-x-0 h-[3px] bg-[#1B254A]" />
        <div className="absolute top-[5px] inset-x-0 h-px bg-[#CC5B24]/70" />

        <DualCityBackdrop variant="closing" />

        {/* Masthead */}
        <div className="relative z-10 flex items-center justify-between border-b border-[#DCD5C7] pb-4">
          <div className="flex items-center gap-2.5 text-xs tracking-[0.14em] text-[#4C4A44] font-semibold">
            <Compass className="w-4 h-4 text-[#CC5B24]" />
            <span>雄安高校合作推进倡议 · ACADEMIC COLLABORATION PLAN</span>
          </div>
          <div className="flex items-center gap-3.5 text-xs font-mono-num text-[#5C5952]">
            <span>
              P.{String(totalSlides).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
            </span>
            <div className="pl-3.5 border-l border-[#DCD5C7] flex items-center">
              <img
                src="/assets/aistudio/__logo1_d5ea5564.png"
                alt="Digitwin 孪数科技"
                className="h-[32px] w-auto object-contain select-none"
              />
            </div>
          </div>
        </div>

        {/* Center Editorial Statement + 3 Monograph Action Cards */}
        <div className="relative z-10 my-auto">
          <h2 className="font-serif-editorial text-3xl xl:text-[36px] font-bold text-[#1B254A] leading-tight">
            携手雄安首批4所疏解高校，打通科研与产业最后一公里
            <br />
            <span className="text-[#2547BD]">共建“实践 · 联合研发 · 师资 · 就业”四维产教融合标杆</span>
          </h2>
          <div className="flex items-center gap-2 my-5">
            <span className="w-12 h-[2px] bg-[#CC5B24]" />
            <span className="w-24 h-px bg-[#1B254A]/35" />
          </div>
          <p className="text-sm xl:text-[15px] text-[#55524B] max-w-3xl leading-relaxed">
            全面向四所高校开放已投运的设备、场景、存储、基地与培训五大共享资源，以央国企真实产业难题牵引高水平校企联合研发，让每一次真机实训与科研攻关都直通高质量育人与名企就业。
          </p>

          <div className="grid grid-cols-3 gap-5 mt-7">
            {actions.map((act, idx) => {
              const Icon = act.icon;
              return (
                <div
                  key={act.num}
                  className="bg-white border border-[#DFD9CD] rounded-[4px] p-5 flex flex-col justify-between relative overflow-hidden"
                >
                  <div
                    className={`absolute top-0 inset-x-0 h-[2px] ${
                      idx === 1 ? 'bg-[#CC5B24]' : 'bg-[#2547BD]'
                    }`}
                  />
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span
                        className={`text-xs font-bold font-mono-num tracking-wider ${
                          idx === 1 ? 'text-[#CC5B24]' : 'text-[#2547BD]'
                        }`}
                      >
                        STEP {act.num}
                      </span>
                      <Icon className="w-4 h-4 text-[#1B254A]/65" />
                    </div>
                    <h3 className="font-serif-editorial text-[16px] font-bold text-[#1B254A] leading-snug">
                      {act.title}
                    </h3>
                    <p className="text-xs text-[#5C5952] mt-2 leading-relaxed">{act.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Signature */}
        <div className="relative z-10 pt-4 border-t border-[#DCD5C7] flex items-center justify-between text-xs text-[#5C5952]">
          <div className="font-semibold text-[#1B254A]">汇报完毕 · 敬请各位校领导与专家老师指导</div>
          <div className="font-mono-num">
            2026年12月 ｜ 具身智能训练场 · 雄安高校产教融合合作方案（V1.1）
          </div>
        </div>
      </div>
    );
  }

  /* ==========================================================================
   * 2. XIONG'AN STANDARD / EXECUTIVE & CHONGQING SPECIAL — Distinct Dark Closings
   * ======================================================================== */
  const isCQ = !isXiongan;

  return (
    <div
      data-edition={edition}
      className={`relative w-full h-full flex flex-col justify-between p-10 xl:p-12 overflow-hidden text-white ${
        isCQ ? 'bg-[#101526]' : 'bg-[#141D40]'
      }`}
    >
      <div className="absolute top-0 inset-x-0 h-[3px] bg-[#2B50D8]" />
      <div className={`absolute top-0 left-0 h-[3px] bg-[#E66F33] ${isCQ ? 'w-72' : 'w-36'}`} />

      <DualCityBackdrop variant="closing" />

      {/* Top Bar */}
      <div className="relative z-10 flex items-center justify-between border-b border-white/15 pb-4">
        <div
          className={`flex items-center gap-2.5 ${isXionganExec ? 'text-[13.5px]' : 'text-xs'} tracking-[0.15em] text-[#C8D7FA] font-medium`}
        >
          <Compass className="w-4 h-4 text-[#E66F33]" />
          <span>
            {isXiongan
              ? '合作倡议与近期推进建议 · REGIONAL REPLICATION PLAN'
              : '合作倡议与近期推进建议 · ACTION PLAN FOR CHONGQING'}
          </span>
        </div>
        <div className={`flex items-center gap-3.5 ${isXionganExec ? 'text-[13.5px]' : 'text-xs'} font-mono-num text-[#C8D7FA]`}>
          <span>
            {String(totalSlides).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
          </span>
          <div className="bg-white rounded-[3px] px-2.5 py-1 flex items-center justify-center">
            <img
              src="/assets/aistudio/__logo1_d5ea5564.png"
              alt="Digitwin 孪数科技"
              className="h-[32px] w-auto object-contain select-none"
            />
          </div>
        </div>
      </div>

      {/* Center Message */}
      <div className="relative z-10 my-auto">
        <div className={isCQ ? 'pl-5 border-l-[3px] border-[#E66F33]' : ''}>
          <h2
            className={`${isXionganExec ? 'text-[40px] xl:text-[44px] leading-[1.22]' : 'text-3xl xl:text-[37px] leading-tight'} font-bold text-white`}
          >
            {isXiongan ? (
              <>
                以雄安已验证之标准，赋能全国重点产业区域
                <br />
                <span className="text-[#B8CEFF]">共建标准化、可复制的国家具身智能训练场</span>
              </>
            ) : (
              <>
                以雄安已验证之标准，赴重庆制造之沃土
                <br />
                <span className="text-[#CBD8FF]">共建国家具身智能训练场“雄安—重庆”南北双核</span>
              </>
            )}
          </h2>
          {!isCQ && (
            <div className="flex items-center gap-1.5 my-5">
              <span className="w-12 h-[3.5px] bg-[#E66F33]" />
              <span className="w-28 h-[3.5px] bg-[#2B50D8]" />
            </div>
          )}
          <p
            className={
              isXionganExec
                ? 'text-[17px] text-[#DCE6FF] font-medium tracking-wide'
                : `text-sm xl:text-base text-[#D3DCF6]/85 max-w-3xl ${isCQ ? 'mt-4' : ''}`
            }
          >
            {isXionganExec
              ? '一套实景验证生产系统 · 一座国密可信数据底座 · 一条“育人—留人—服产—聚产”自造血闭环'
              : isXiongan
                ? '一套经过实景投运验证的标准化生产系统、一座安全可控的 OPC 具身数据可信底座、一条“育人—留人—服产—聚产”自造血闭环——助力重点产业区域抢占全国具身智能新质生产力战略制高点。'
                : '一套经过实景投运验证的标准化生产系统、一座安全可控的 OPC 具身数据可信底座、一条“育人—留人—服产—聚产”自造血闭环——助力重庆抢占全国具身智能新质生产力战略制高点。'}
          </p>
        </div>

        {/* Three Immediate Action Cards */}
        <div className="grid grid-cols-3 gap-5 mt-8">
          {actions.map((act) => {
            const Icon = act.icon;
            return (
              <div
                key={act.num}
                className={`${isXionganExec ? 'p-6' : 'p-5'} flex flex-col justify-between ${
                  isCQ
                    ? 'bg-[#161D36]/95 border border-white/15 border-t-2 border-t-[#E66F33] rounded-[3px]'
                    : 'bg-[#19244E]/90 border border-[#344A8F]/60 rounded-md'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className={`${isXionganExec ? 'text-[15px]' : 'text-sm'} font-bold font-mono-num tracking-wider text-[#F4935E]`}
                    >
                      STEP {act.num}
                    </span>
                    <Icon className={`${isXionganExec ? 'w-5 h-5' : 'w-4 h-4'} text-[#9BB7FA]`} />
                  </div>
                  <h3 className={`${isXionganExec ? 'text-[19px]' : 'text-[15.5px]'} font-bold text-white leading-snug`}>
                    {act.title}
                  </h3>
                  <p
                    className={`${isXionganExec ? 'text-[14px] text-[#DCE6FF]/88 mt-2.5 leading-[1.55]' : 'text-xs text-[#D0DAF5]/82 mt-2 leading-relaxed'}`}
                  >
                    {act.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Closing Signature */}
      <div
        className={`relative z-10 pt-4 border-t border-white/15 flex items-center justify-between ${isXionganExec ? 'text-[14px]' : 'text-xs'} text-[#C8D7FA]`}
      >
        <div className="font-semibold text-white">汇报完毕 · 敬请各位领导指导</div>
        <div className="font-mono-num text-[#9BB7FA]">
          {isXiongan
            ? '2026年12月 ｜ 具身智能训练场标准建设与运营方案（雄安示范 → 区域复制）'
            : '2026年12月 ｜ 具身智能训练场产品与重庆落地汇报方案'}
        </div>
      </div>
    </div>
  );
};
