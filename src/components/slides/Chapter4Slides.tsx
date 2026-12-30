import React, { useState } from 'react';
import { BookOpen, Eye, ShieldCheck, X } from 'lucide-react';
import { CONFIRMED_SCENARIOS } from '../../data/deckData';
import { useDeckEdition } from '../../context/DeckEditionContext';
import gpuComputeClusterImg from '../../assets/images/gpu_compute_cluster_1798302740689.jpg';
import distributedStorageArrayImg from '../../assets/images/distributed_storage_array_1798302741579.jpg';
import agibotG2WhiteBgImg from '../../assets/images/agibot_g2_white_bg_1798303948007.jpg';

interface RobotHardwareItem {
  id: string;
  brand: string;
  model: string;
  category: 'bipedal' | 'wheeled' | 'quadruped';
  categoryLabel: string;
  primaryImg: string;
  secondaryImg?: string;
  secondaryLabel?: string;
  darkStage?: boolean;
  role: string;
  scenarios: string;
  generalFit: string;
  universityFit: string;
  chongqingFit: string;
}

interface CourseTextbookItem {
  id: string;
  code: string;
  title: string;
  prefix: string;
  track: 'core' | 'scenario';
  trackLabel: string;
  coverImg: string;
  scenarioPool: string;
  subScenarios: string;
  twinModules: string;
  generalFit: string;
  universityFit: string;
  chongqingFit: string;
}

const COURSE_TEXTBOOKS: CourseTextbookItem[] = [
  {
    id: 'book-01',
    code: '01',
    prefix: '具身智能机器人',
    title: '数据采集与示范实践',
    track: 'core',
    trackLabel: '通用步骤',
    coverImg: '/assets/aistudio/01-________________-B5-350DPI_d79dfd67.png',
    scenarioPool: '7门通用步骤 · 全场景共用',
    subScenarios: 'VR/主从遥操、UMI/Ego 第一视角采集、25% 抽检质控与三源成集规范',
    twinModules: 'Robot-Data 数采平台 + OPC 近源加密网关',
    generalFit: '批量培养具身数采与数据质检工程师',
    universityFit: '嵌入AI学院具身数据工程实验课与基准构建',
    chongqingFit: '批量培养重庆具身数采与质检工程师',
  },
  {
    id: 'book-02',
    code: '02',
    prefix: '机器人',
    title: '应用开发与系统部署',
    track: 'core',
    trackLabel: '通用步骤',
    coverImg: '/assets/aistudio/02-____________-B5-350DPI_abdce22d.png',
    scenarioPool: '7门通用步骤 · 全场景共用',
    subScenarios: '推理模型训练、SimME 仿真搭建、轮式/足式运控与真机部署联调',
    twinModules: 'Robot ME + TrainMgm + SimME2.0',
    generalFit: '支撑高校算法二开与 OPC 创业研发',
    universityFit: '直撑机器人学/VLA模型部署综合课设与毕设',
    chongqingFit: '支撑重庆高校二开与 OPC 创业研发',
  },
  {
    id: 'book-03',
    code: '03',
    prefix: '机器人',
    title: '装配标定与维护维修',
    track: 'core',
    trackLabel: '通用步骤',
    coverImg: '/assets/aistudio/03-____________-B5-350DPI_dd428681.png',
    scenarioPool: '7门通用步骤 · 全场景共用',
    subScenarios: '本体机械拆装、关节/视觉传感器标定、故障诊断排障与安全急停考核',
    twinModules: 'DTStudio 设备运维 SOP（三维虚拟拆装）',
    generalFit: '夯实产线 FAE 与本体运维保障队伍',
    universityFit: '补齐机电/自动化专业真机标定与工程实操课',
    chongqingFit: '夯实重庆产线 FAE 与运维保障队伍',
  },
  {
    id: 'book-04',
    code: '04',
    prefix: '具身智能',
    title: '城市服务机器人应用',
    track: 'scenario',
    trackLabel: '城市服务',
    coverImg: '/assets/aistudio/04-_____________-B5-350DPI_0dd310fa.png',
    scenarioPool: '城市服务大类 · 3个子场景',
    subScenarios: '02 地下管廊巡检 · 03 火灾/事故侦检救援 · 04 林业巡检与配送',
    twinModules: 'Robot ME + 四足/轮足多地形导航栈',
    generalFit: '适配城市管廊、应急消防与智慧园林',
    universityFit: '适配北林大/北交大无GNSS导航与城服课题',
    chongqingFit: '直击重庆 8D 山地隧道管网与消防应急',
  },
  {
    id: 'book-05',
    code: '05',
    prefix: '具身智能机器人',
    title: '能源电力巡检机器人',
    track: 'scenario',
    trackLabel: '能源电力',
    coverImg: '/assets/aistudio/05-_________-B5-350DPI_0d0547fb.png',
    scenarioPool: '能源电力大类 · 1个子场景',
    subScenarios: '06 电力巡检运维（配/输/变电站开关柜识别、红外测温与倒闸辅助）',
    twinModules: 'Robot-Data + SimME2.0 变电实景仿真',
    generalFit: '服务输变电厂站、电网与储能场站运维',
    universityFit: '适配北科大/地大能源巡检专项实验与联合研发',
    chongqingFit: '服务成渝特高压电网与水电/储能场站',
  },
  {
    id: 'book-06',
    code: '06',
    prefix: '具身智能机器人',
    title: '物流分拣机器人操作',
    track: 'scenario',
    trackLabel: '物流分拣',
    coverImg: '/assets/aistudio/06-_________-B5-350DPI_77200219.png',
    scenarioPool: '物流分拣大类 · 1个子场景',
    subScenarios: '05 仓储分拣与园区物流搬运（异形包裹识别、柔顺抓取与无人转运）',
    twinModules: 'TrainMgm (VLA分拣策略) + 轮式双臂本体',
    generalFit: '赋能区域物流枢纽与保税仓智能分拨',
    universityFit: '适配北交大智慧物流柔顺抓取课设与国赛训练',
    chongqingFit: '赋能西部陆海新通道与保税港智能分拨',
  },
  {
    id: 'book-07',
    code: '07',
    prefix: '具身智能机器人',
    title: '石油石化作业机器人',
    track: 'scenario',
    trackLabel: '石油石化',
    coverImg: '/assets/aistudio/07-_________-B5-350DPI_d257605c.png',
    scenarioPool: '石油石化大类 · 1个子场景',
    subScenarios: '07 炼化装置区巡检与高危阀门操作（仪表读数、旋钮开合与防爆规程）',
    twinModules: 'Robot-Data + 工业级防护四足/操作臂',
    generalFit: '面向炼化装置区与高危化工园区运维',
    universityFit: '精准对口中国地大（北京）石化特色实验与课题',
    chongqingFit: '面向川渝天然气化工与长寿化工园区',
  },
  {
    id: 'book-08',
    code: '08',
    prefix: '具身智能机器人',
    title: '特种作业机器人集成',
    track: 'scenario',
    trackLabel: '有限空间',
    coverImg: '/assets/aistudio/08-_________-B5-350DPI_f41b517b.png',
    scenarioPool: '有限空间作业 · 1个子场景',
    subScenarios: '08 船舶分段/舱室受限空间焊接与特种多机协同加工',
    twinModules: 'SimME2.0 受限空间碰撞仿真 + 多轴控制',
    generalFit: '适配船舶重工与高端装备密闭焊接工位',
    universityFit: '对口北科大重工装备多轴规划与受限空间攻关',
    chongqingFit: '适配重庆高端装备与内河船舶密闭工位',
  },
  {
    id: 'book-09',
    code: '09',
    prefix: '具身智能机器人',
    title: '智能制造机器人工位',
    track: 'scenario',
    trackLabel: '智能制造',
    coverImg: '/assets/aistudio/09-_________-B5-350DPI_eb2766bf.png',
    scenarioPool: '制造大类 · 3个子场景',
    subScenarios: '09 产线上下料 · 10 电气件精密装配与2C测试 · 11 料箱拆码垛',
    twinModules: '全栈六大子系统 · 产线级双足/轮式集群',
    generalFit: '锚定汽车、3C电子与离散制造灯塔产线',
    universityFit: '直通施耐德/一汽真实产线毕设与横向课题库',
    chongqingFit: '锚定“33618”汽车、3C 笔电灯塔产线',
  },
  {
    id: 'book-10',
    code: '10',
    prefix: '具身智能',
    title: '迎宾导览机器人交互',
    track: 'scenario',
    trackLabel: '迎宾导览',
    coverImg: '/assets/aistudio/10-_____________-B5-350DPI_4d0ce828.png',
    scenarioPool: '迎宾导览大类 · 1个子场景',
    subScenarios: '01 展厅迎宾讲解与宾客导览（多模态语音交互、动态避障引领）',
    twinModules: 'ClassMgm + 多模态大模型交互引擎',
    generalFit: '用于政务展厅与科创园区示范接待交互',
    universityFit: '支撑四校通识导论课与多模态人机交互实验',
    chongqingFit: '用于重庆政务展厅与科创园区示范接待',
  },
];

const SCENARIO_PILLS = [
  { name: '智能制造', sub: '3子场景' },
  { name: '城市服务', sub: '3子场景' },
  { name: '石油石化', sub: '1子场景' },
  { name: '能源电力', sub: '1子场景' },
  { name: '物流分拣', sub: '1子场景' },
  { name: '有限空间', sub: '1子场景' },
  { name: '迎宾导览', sub: '1子场景' },
];

const ROBOT_FLEET_MODELS: RobotHardwareItem[] = [
  {
    id: 'walker-s2',
    brand: '优必选',
    model: 'Walker S2',
    category: 'bipedal',
    categoryLabel: '双足人形',
    primaryImg: '/assets/aistudio/_____-___-WalkerS2-img1_2511ab17.jpg',
    secondaryImg: '/assets/aistudio/_____-___-WalkerS2-img2_29a17658.jpg',
    secondaryLabel: '正视全身图',
    role: '工业全尺寸双足搬运、总装产线质检与全身协同作业',
    scenarios: '智能制造 · 汽车/装备产线',
    generalFit: '适配新能源整车总装与装备搬运实训',
    universityFit: '支撑全身控制（WBC）与双足工业搬运顶会研究',
    chongqingFit: '契合重庆智能网联新能源汽车总装实训',
  },
  {
    id: 'walker-c1',
    brand: '优必选',
    model: 'Walker C1',
    category: 'bipedal',
    categoryLabel: '双足人形',
    primaryImg: '/assets/aistudio/___-___-WalkerC1-img2_f3bff011.jpg',
    role: '通用双足人形交互、步态控制与多模态任务验证',
    scenarios: '综合实训 · 交互与导览',
    generalFit: '支撑高校及职院通识与运控教学实训',
    universityFit: '支撑双足步态控制实验课与多模态交互研究',
    chongqingFit: '支撑高校及职院通识与运控教学实训',
  },
  {
    id: 'roban-2',
    brand: '乐聚',
    model: 'Roban 2',
    category: 'bipedal',
    categoryLabel: '双足人形',
    primaryImg: '/assets/aistudio/___-__-Roban2-img2_685fd5f2.jpg',
    secondaryImg: '/assets/aistudio/___-__-Roban2-img1_f89663ce.jpg',
    secondaryLabel: '标准站姿图',
    role: '高动态敏捷步态、开源二次开发与双足运控算法验证',
    scenarios: '运控教研 · 竞赛与二开',
    generalFit: '适配 OPC 创业团队与高校算法二开',
    universityFit: '开源底层接口 · 适配高校运控二开与国赛',
    chongqingFit: '适配 OPC 创业团队与高校算法二开',
  },
  {
    id: 'lingxi-x2',
    brand: '智元',
    model: '灵犀 X2',
    category: 'bipedal',
    categoryLabel: '双足人形',
    primaryImg: '/assets/aistudio/___-__-__X2-img2_daf4097a.jpg',
    secondaryImg: '/assets/aistudio/___-__-__X2-img1_4ac5164c.jpg',
    secondaryLabel: '正面标准图',
    role: '轻量化灵巧双足交互、人机协同与多模态情感交互训练',
    scenarios: '公园巡检 · 园区服务',
    generalFit: '赋能智慧园区巡检与展厅交互导览',
    universityFit: '适合人机情感交互与多模态大模型真机评测',
    chongqingFit: '赋能重庆智慧园区巡检与展厅导览',
  },
  {
    id: 'cruzr-y1',
    brand: '优必选',
    model: 'Cruzr Y1',
    category: 'wheeled',
    categoryLabel: '轮式双臂',
    primaryImg: '/assets/aistudio/__-___-CruzrY1-img2_64424f29.jpg',
    secondaryImg: '/assets/aistudio/__-___-CruzrY1-img1_2bfde6ca.jpg',
    secondaryLabel: '精工暗场特写',
    role: '重载工业轮式双臂协同、料箱分拣与高节拍产线上下料',
    scenarios: '智能制造 · 工业装配',
    generalFit: '直连 3C 电子与离散工业精密装配产线',
    universityFit: '攻关双臂重载协同与产线视觉纠偏横向课题',
    chongqingFit: '直连重庆 3C 笔电与精密装配产线',
  },
  {
    id: 'kuavo-5w',
    brand: '乐聚',
    model: 'Kuavo 5-W',
    category: 'wheeled',
    categoryLabel: '轮式双臂',
    primaryImg: '/assets/aistudio/__-__-Kuavo5w-img2_b8a7ecfb.jpg',
    secondaryImg: '/assets/aistudio/__-__-Kuavo5w-img1_4370400a.jpg',
    secondaryLabel: '核心部件拆解图',
    role: '全向移动底盘 + ±180°腰部自由度，工业级高频遥操数采',
    scenarios: '快递物流 · 仓储分拣',
    generalFit: '支撑物流分拨中心柔性拆码垛与分拣',
    universityFit: '支撑全身移动操作（Mobile Manipulation）科研',
    chongqingFit: '支撑西部陆海新通道智慧物流分拣',
  },
  {
    id: 'jingling-g2',
    brand: '智元',
    model: '精灵 G2',
    category: 'wheeled',
    categoryLabel: '轮式双臂',
    primaryImg: agibotG2WhiteBgImg,
    secondaryImg: '/assets/aistudio/__-__-__G2-img1_f30153dd.jpg',
    secondaryLabel: '功能特性总览',
    role: '工业级交互式双臂具身作业、精密操作与场景化服务部署',
    scenarios: '智能制造 · 柔性作业',
    generalFit: '面向多品种小批量柔性产线实训作业',
    universityFit: '适配跨本体 VLA 策略迁移与柔性装配研究',
    chongqingFit: '面向重庆多品种小批量柔性产线实训',
  },
  {
    id: 'liangzi-1pro',
    brand: '自变量',
    model: '量子 1 号 Pro',
    category: 'wheeled',
    categoryLabel: '轮式双臂',
    primaryImg: '/assets/aistudio/__-___-__1_Pro-img1_b46810eb.jpg',
    secondaryImg: '/assets/aistudio/__-___-__1_Pro-img2_0cd9e915.jpg',
    secondaryLabel: '全景正视图',
    role: '端到端具身大模型原生数采本体，高质量精细双臂轨迹采集',
    scenarios: '大模型数采 · 灵巧操作',
    generalFit: '直连 OPC 网关沉淀高价值 VLA 数据',
    universityFit: '原生端到端大模型采集 · 高校 VLA 顶会利器',
    chongqingFit: '直连 OPC 网关沉淀高价值 VLA 数据',
  },
  {
    id: 'shanmao-m20',
    brand: '云深处',
    model: '山猫 M20',
    category: 'quadruped',
    categoryLabel: '轮足四足',
    primaryImg: '/assets/aistudio/___-__-___-__M20-img1_a756ed76.jpg',
    secondaryImg: '/assets/aistudio/___-__-___-__M20-img2_75c05b11.jpg',
    secondaryLabel: '全域作业实景',
    role: '轮足复合高速机动与复杂坡道越障，全天候应急与能源巡检',
    scenarios: '能源电力 · 应急消防',
    generalFit: '契合复杂地形应急侦检与变电站巡检',
    universityFit: '适配北林大/北交大复杂地形越障与感知攻关',
    chongqingFit: '契合重庆山地立体地形与变电站巡检',
  },
  {
    id: 'jueying-x30',
    brand: '云深处',
    model: '绝影 X30',
    category: 'quadruped',
    categoryLabel: '工业四足',
    primaryImg: '/assets/aistudio/___-__-___-__X30-img2_772be2e7.jpg',
    secondaryImg: '/assets/aistudio/___-__-___-__X30-img1_5d16ec8e.jpg',
    secondaryLabel: '正面工业特写',
    role: 'IP67 工业级防护四足狗，专攻管廊台阶、石化高危与暗光巡检',
    scenarios: '石油石化 · 市政管廊',
    generalFit: '复刻至综合管廊与高危石化装置区',
    universityFit: '适配地大/北交大弱网暗光 SLAM 与防爆科研',
    chongqingFit: '复刻至重庆综合管廊与长寿化工园区',
  },
];

/* ============================================================================
 * P10 — Complete Static 7-Category · 11-Sub-Scenario Master Matrix (Zero Repeats)
 * ========================================================================== */
export const Slide10ConfirmedScenarios: React.FC = () => {
  const { isXiongan, isXionganExec, isUniversity } = useDeckEdition();
  const [showModulesModal, setShowModulesModal] = useState(false);

  const enterprisePillars = isUniversity
    ? [
        {
          badge: '01 企业发榜 · 导入真产线难题',
          desc: '央国企与世界500强开放真实产线痛点、工艺约束与量化验收指标',
          accent: 'text-[#3559E0]',
          border: 'border-[#C9D6FF]',
        },
        {
          badge: '02 高校攻关 · 产出高水平科研',
          desc: '四校教研组与硕博团队联合攻关前沿算法，产出顶会论文、专利与横向课题',
          accent: 'text-[#7862E8]',
          border: 'border-[#D8CCFF]',
        },
        {
          badge: '03 基地架桥 · 转化落地稳就业',
          desc: '现成真机与算力打通实验室到企业产线，参研学生直通央国企高薪录用',
          accent: 'text-[#E66F33]',
          border: 'border-[#F5D8C8]',
        },
      ]
    : isXionganExec
      ? [
          {
            badge: '01 场景共建',
            desc: '导入真工艺与工装标准',
            accent: 'text-[#2B50D8]',
            border: 'border-[#C9D6FF]',
          },
          {
            badge: '02 业务定训',
            desc: '锚定模型与岗位双标准',
            accent: 'text-[#7862E8]',
            border: 'border-[#D8CCFF]',
          },
          {
            badge: '03 就业托底',
            desc: '订单班直通产线就业',
            accent: 'text-[#E66F33]',
            border: 'border-[#F5D8C8]',
          },
        ]
      : [
          {
            badge: '01 场景共建 · 筑牢真景基座',
            desc: '央国企与龙头导入真实工艺、工装与验收口径，确保场景真实有效',
            accent: 'text-[#3559E0]',
            border: 'border-[#C9D6FF]',
          },
          {
            badge: '02 业务定训 · 锚定双维能力',
            desc: '企业最懂一线业务，直定具身模型能力指标与岗位人员能力标准',
            accent: 'text-[#7862E8]',
            border: 'border-[#D8CCFF]',
          },
          {
            badge: '03 就业托底 · 贯通产教出口',
            desc: '订单班考核直认与产线定向吸纳，构建高确定性产业就业保障',
            accent: 'text-[#E66F33]',
            border: 'border-[#F5D8C8]',
          },
        ];

  const fiveElements = isUniversity
    ? [
        { idx: '01', name: '产业真题', desc: '央国企真实工艺痛点' },
        { idx: '02', name: '真机工装', desc: '多构型本体与标准台架' },
        { idx: '03', name: '算法拆解', desc: '感知/力控/规划子课题' },
        { idx: '04', name: '量化验收', desc: '企业级实测合格指标' },
        { idx: '05', name: '基线数据', desc: '工业级多模态对照集' },
      ]
    : [
        { idx: '01', name: '场景', desc: '工艺边界与环境约束' },
        { idx: '02', name: '教具', desc: '真实工装与标准清单' },
        { idx: '03', name: '动作步骤', desc: '原子技能颗粒度拆解' },
        { idx: '04', name: '判定标准', desc: '可量化合格验收口径' },
        { idx: '05', name: '示例视频', desc: '双视角标杆示范对照' },
      ];

  return (
    <div className="h-full flex flex-col justify-between gap-2 relative">
      {/* Top Executive Strip */}
      <div className="shrink-0 bg-[#F7F9FE] border border-[#C9D6FF] rounded px-3.5 py-2 flex items-center gap-3">
        <div className="shrink-0 pr-3 border-r border-[#D6E0FA]">
          <div className={`${isXionganExec ? 'text-[14.5px]' : 'text-[11px]'} font-bold text-[#141D40] leading-tight`}>
            {isUniversity ? '校企联合研发机制' : '龙头企业「三维赋能」'}
          </div>
          <div className={`${isXionganExec ? 'text-[11.5px]' : 'text-[9px]'} font-bold text-[#E66F33] mt-0.5`}>
            {isUniversity ? '企出题 · 校攻关 · 场赋能' : '景 · 训 · 岗 协同闭环'}
          </div>
        </div>
        <div className="flex-1 grid grid-cols-3 gap-2.5">
          {enterprisePillars.map((p) => (
            <div
              key={p.badge}
              className={`bg-white rounded border ${p.border} px-3 py-1.5 flex ${
                isXionganExec ? 'items-center justify-between gap-2' : 'flex-col justify-center'
              }`}
            >
              <div className={`${isXionganExec ? 'text-[13.5px]' : 'text-[10px]'} font-extrabold ${p.accent} leading-tight shrink-0`}>
                {p.badge}
              </div>
              <div className={`${isXionganExec ? 'text-[12px] font-medium' : 'text-[9px] mt-0.5'} text-slate-600 truncate`}>
                {p.desc}
              </div>
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setShowModulesModal(true)}
          className={`no-print shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded bg-white border border-[#C9D6FF] hover:border-[#2B50D8] ${
            isXionganExec ? 'text-[11.5px]' : 'text-[9.5px]'
          } font-bold text-[#2B50D8] transition-colors cursor-pointer`}
          title="查看实景落地测试模块与合作伙伴清单原图"
        >
          <Eye className="w-3.5 h-3.5" />
          <span>实景模块图</span>
        </button>
      </div>

      {/* 7 Categories × 11 Sub-Scenarios (4x2 Grid; #01 Smart Manufacturing spans 2 cols) */}
      <div className="flex-1 min-h-0 grid grid-cols-4 grid-rows-2 gap-2.5">
        {CONFIRMED_SCENARIOS.map((sc, idx) => {
          const isManufacturing = idx === 0;
          const isMultiSub = sc.subScenarios.length > 1;

          return (
            <div
              key={sc.id}
              className={`rounded border ${isXionganExec ? 'p-2.5' : 'p-2'} flex flex-col justify-between min-h-0 ${
                isManufacturing
                  ? 'col-span-2 bg-[#F7F9FE] border-[#2B50D8]'
                  : 'bg-white border-[#E2E8F6]'
              }`}
            >
              <div className="flex flex-col min-h-0">
                {/* Top Header + Named Partner Badge + Engineering Scene Illustration */}
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline gap-1.5">
                      <span className={`${isXionganExec ? 'text-[13.5px]' : 'text-[10.5px]'} font-mono-num font-extrabold text-[#E66F33]`}>
                        {sc.code}
                      </span>
                      <h3 className={`${isXionganExec ? 'text-[15.5px]' : 'text-[12px]'} font-extrabold text-[#141D40] truncate`}>
                        {sc.category}
                      </h3>
                    </div>
                    {!isXionganExec && (
                      <div className="text-[8.8px] font-medium text-[#3559E0] mt-0.5 truncate">
                        {sc.subCountLabel}
                      </div>
                    )}
                    <div
                      className={`mt-1 inline-flex items-center max-w-full bg-[#EEF3FE] border border-[#D4E0FA] rounded px-2 py-0.5 ${
                        isXionganExec ? 'text-[11.5px]' : 'text-[8.8px]'
                      } font-bold text-[#141D40] truncate`}
                    >
                      <span className="text-[#2B50D8] shrink-0 mr-1">
                        {isUniversity ? '出题企业：' : '伙伴：'}
                      </span>
                      <span className="truncate">{sc.benchmark}</span>
                    </div>
                  </div>

                  {/* Cropped Upper Engineering Scene Art */}
                  <div
                    className={`shrink-0 rounded border border-[#E2E8F6] bg-[#F2F5FC] overflow-hidden ${
                      isManufacturing ? 'w-[128px] h-[68px]' : 'w-[88px] h-[54px]'
                    }`}
                  >
                    <img
                      src={sc.sceneImg}
                      alt={`${sc.category}工程场景示意图`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-[50%_12%]"
                    />
                  </div>
                </div>

                {/* Sub-Scenarios */}
                {isManufacturing ? (
                  <div className="mt-2 grid grid-cols-3 gap-2">
                    {sc.subScenarios.map((sub) => (
                      <div
                        key={sub.title}
                        className="bg-white border border-[#DCE5FA] rounded px-2.5 py-1.5"
                      >
                        <div className={`${isXionganExec ? 'text-[13px]' : 'text-[9.5px]'} font-bold text-[#141D40] truncate`}>
                          {sub.title}
                        </div>
                        <div className={`${isXionganExec ? 'text-[11.5px] line-clamp-1' : 'text-[8.5px] line-clamp-2'} text-slate-600 leading-snug mt-0.5`}>
                          {sub.spec}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : isMultiSub ? (
                  <div className={`mt-1.5 ${isXionganExec ? 'space-y-1' : 'space-y-0.5'}`}>
                    {sc.subScenarios.map((sub) => (
                      <div
                        key={sub.title}
                        className={`${isXionganExec ? 'text-[12px]' : 'text-[9px]'} text-slate-700 leading-tight truncate`}
                      >
                        <span className="font-bold text-[#141D40]">{sub.title}</span>
                        {!isXionganExec && <span className="text-slate-600">：{sub.spec}</span>}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="mt-1.5">
                    <div className={`${isXionganExec ? 'text-[13px]' : 'text-[9.5px]'} font-bold text-[#141D40] truncate`}>
                      {sc.subScenarios[0].title}
                    </div>
                    <div
                      className={`${
                        isXionganExec ? 'text-[11.5px] line-clamp-1 mt-1' : 'text-[9px] line-clamp-2 mt-0.5'
                      } text-slate-600 leading-snug`}
                    >
                      {sc.subScenarios[0].spec}
                    </div>
                  </div>
                )}
              </div>

              {/* Footer: Simplified single crisp row for Xiong'an Executive vs full 3-line footer for other editions */}
              {isXionganExec ? (
                <div className="mt-1.5 pt-1.5 border-t border-[#E6ECFA] flex items-center justify-between gap-2 text-[11.5px] text-slate-700">
                  <span className="truncate font-medium">
                    <strong className="text-[#263166]">本体：</strong>
                    {sc.hardware}
                  </span>
                  {isManufacturing && (
                    <span className="shrink-0 font-bold text-[#2B50D8] font-mono-num">
                      详见 P11 产线解剖 →
                    </span>
                  )}
                </div>
              ) : (
                <div className="mt-1 pt-1 border-t border-[#E6ECFA] space-y-0.5">
                  <div className="text-[8.5px] text-slate-600 truncate">
                    <strong className="text-[#323D7A]">本体：</strong>
                    {sc.hardware}
                  </div>
                  <div className="text-[8.5px] text-slate-600 truncate">
                    <strong className="text-[#3559E0]">岗位：</strong>
                    {sc.roles}
                  </div>
                  <div className="flex items-center justify-between gap-2 text-[8.5px] text-slate-600">
                    <span className="truncate">
                      <strong className="text-[#E66F33]">
                        {isUniversity ? '联合研发：' : isXiongan ? '三维赋能：' : '重庆：'}
                      </strong>
                      {isUniversity ? sc.universityMapping : isXiongan ? sc.enterpriseCoBuild : sc.chongqingMapping}
                    </span>
                    {isManufacturing && (
                      <span className="shrink-0 font-bold text-[#3559E0] font-mono-num">
                        {isUniversity ? '详见下页联合研发样板 →' : '详见下页 P11 产线解剖 →'}
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Bottom Task Book Five Elements + Pilot Rule */}
      <div className="shrink-0 bg-[#263166] text-white rounded px-4 py-2 flex items-center justify-between gap-3.5">
        <div className="shrink-0 pr-3 border-r border-white/15">
          <div className={`${isXionganExec ? 'text-[14px]' : 'text-[11.5px]'} font-bold text-[#F4935E]`}>
            {isUniversity ? '联合研发真题五要素' : '任务书五要素'}
          </div>
          {!isXionganExec && (
            <div className="text-[9.5px] text-[#C7D4FF] mt-0.5">
              {isUniversity ? '打通企业难题与高校科研' : '7大类11子场景标准固化'}
            </div>
          )}
        </div>

        <div className="flex-1 grid grid-cols-5 gap-2">
          {fiveElements.map((el) => (
            <div key={el.idx} className={`bg-white/10 rounded px-2.5 ${isXionganExec ? 'py-1.5 text-center' : 'py-1'}`}>
              <div className={`${isXionganExec ? 'text-[13px]' : 'text-[10.5px]'} font-bold text-white`}>
                <span className="text-[#8EB0FF] font-mono-num mr-1">{el.idx}</span>
                {el.name}
              </div>
              {!isXionganExec && (
                <div className="text-[9px] text-[#D5DDF8]/85 mt-0.5 truncate">{el.desc}</div>
              )}
            </div>
          ))}
        </div>

        <div className="shrink-0 pl-3 border-l border-white/15 text-right">
          <div className={`${isXionganExec ? 'text-[13px]' : 'text-[10.5px]'} font-bold text-[#F4935E]`}>
            {isUniversity ? '小步快跑先验证' : '试采先跑 3–5 条'}
          </div>
          {!isXionganExec && (
            <div className="text-[9.5px] text-[#C7D4FF]">
              {isUniversity ? '跑通基线即立横向课题' : '跑不通先改步骤再放量'}
            </div>
          )}
        </div>
      </div>

      {/* Optional Web-Only Real Landed Testing Modules Reference Modal */}
      {showModulesModal && (
        <div
          className="no-print absolute inset-0 z-30 bg-[#1F2760]/82 backdrop-blur-[2px] rounded flex items-center justify-center p-5"
          onClick={() => setShowModulesModal(false)}
        >
          <div
            className="bg-white rounded-lg shadow-2xl border border-[#E2E8F6] max-w-4xl w-full overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 py-2.5 bg-[#323D7A] text-white flex items-center justify-between">
              <span className="text-xs font-bold">
                实景落地测试模块与合作伙伴清单（施耐德 / 一汽 / 中远重工 / 昆仑数智 / 华能 / 雄安管廊 / 消防学院 / 雄安园林 / 雄安邮政）
              </span>
              <button
                type="button"
                onClick={() => setShowModulesModal(false)}
                className="p-1 rounded hover:bg-white/15 cursor-pointer"
                aria-label="关闭实景模块原图"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-3 bg-[#14171F] flex items-center justify-center max-h-[520px]">
              <img
                src="/assets/aistudio/image_3132a3d8.png"
                alt="实景落地测试模块与合作伙伴对照图"
                referrerPolicy="no-referrer"
                className="max-w-full max-h-[480px] object-contain rounded"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

/* ============================================================================
 * P11 — Manufacturing Task Book Deep-Dive: Schneider Low-Voltage Discrete Line
 * ========================================================================== */
export const Slide11SchneiderProductionLine: React.FC = () => {
  const { isXiongan, isXionganExec, isUniversity } = useDeckEdition();
  const [zoomPhoto, setZoomPhoto] = useState(false);

  const tasks = [
    {
      no: '任务一',
      title: '产线双路精准上料',
      mapId: isXionganExec ? '09 · 上下料' : '对应总表 09 · 产线上下料',
      accentBg: 'bg-[#2B50D8]',
      accentText: 'text-[#2B50D8]',
      accentBorder: 'border-[#C9D6FF]',
      steps: isXionganExec
        ? ['货架抓取零件包 → 投送红蓝小料盒', '抓取空包装盒 → 规范放至黄色轨道']
        : [
            '从原材料货架的零件料盒拿取零件包，精准投送至产线上的红蓝小料盒；',
            '从货架拿取空包装盒，规范放置到产线后端黄色轨道，完成双路协同上料。',
          ],
      equipment: '原材料货架 · 零件料盒 · 工艺工站A · 零件包/零件A · 空包装箱 · 黄色轨道',
      criteria: isXionganExec
        ? '视觉自主纠偏 ≤±20mm · 适配轮式双臂'
        : '物料错位自主纠偏 ≤±20mm · 作业高度 0–1.8m 全覆盖 · 适配 Cruzr Y1 / KUAVO 5-W',
      universityRND: '非结构化货架 ±20mm 视觉自主纠偏与全身协同抓取（适配北交大/北科大视觉与控制课题组）',
    },
    {
      no: '任务二',
      title: '工站 A 精密组装与传送',
      mapId: isXionganExec ? '10 · 精密装配' : '对应总表 10 · 精密装配与测试',
      accentBg: 'bg-[#7862E8]',
      accentText: 'text-[#7862E8]',
      accentBorder: 'border-[#D8CCFF]',
      steps: isXionganExec
        ? ['从红蓝小料盒分别精准抓取零件 A 与 B', '台面力控精密组装 → 放上传送带送往 B 站']
        : [
            '从工艺工站 A 的二层料盒（红色、蓝色小料盒）分别精准拿取零件 A 与零件 B；',
            '在工作台面完成电气组件装配，组装完成后平稳放置于训练场传送带，输送至工艺工站 B。',
          ],
      equipment: '工艺工站A · 工艺工站B · 二层红蓝小料盒 · 零件包/零件A/零件B · 产线传送带',
      criteria: isXionganExec
        ? '六维力控柔顺插接 · 结果实时回传 MES'
        : '六维力控超限急停 · 双目视觉定位微小零件 · 装配到位检测回传 MES · 适配 Walker S2 / 精灵G1',
      universityRND: '微小零件双目位姿估计 + 六维力控柔顺插接（直撑 ICRA/IROS 顶会论文与企业横向项目）',
    },
    {
      no: '任务三',
      title: '包装箱搬运与 4×5 码垛',
      mapId: isXionganExec ? '11 · 拆码垛' : '对应总表 11 · 料箱拆垛与码垛',
      accentBg: 'bg-[#E66F33]',
      accentText: 'text-[#E66F33]',
      accentBorder: 'border-[#F5D8C8]',
      steps: isXionganExec
        ? ['视觉识别并双手稳定抓取成品电气包装箱', '搬运至栈板钢架区按 4×5 垛型稳态码垛']
        : [
            '从包装箱摆放台识别并双手稳定抓取已完成封装的成品低压电气包装箱；',
            '自主搬运至栈板钢架区，按 4×5 标准垛型规则整齐码垛，保证垛体稳固不超界。',
          ],
      equipment: '包装箱摆放台 · 成品包装箱 · 标准栈板 · 栈板钢架',
      criteria: isXionganExec
        ? '4×5 错缝稳态码垛 · 直连 WMS 回写库存'
        : '栈板偏移与料箱歪斜纠偏 · 4×5 层间错缝稳态码垛 · 直连 WMS 回写库存 · 适配 KUAVO 5 / 精灵G1',
      universityRND: '双臂重载稳态运动规划与错缝码垛策略优化（通过产线 WMS 验收，参研硕博优先录用）',
    },
  ];

  return (
    <div className="h-full flex flex-col justify-between gap-2.5 relative">
      {/* Top Tier: Real Lighthouse Factory Photo (5 cols) + Discrete Line Process Schematic (7 cols) */}
      <div className="h-[204px] shrink-0 grid grid-cols-12 gap-3">
        {/* Left: Real Industrial Photo */}
        <div className="col-span-5 relative rounded border border-[#E2E8F6] bg-[#1D2446] overflow-hidden group">
          <img
            src="/assets/aistudio/____-______________f333a974.png"
            alt="世界500强断路器灯塔工厂具身机器人搬运码垛实景实拍"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#141D40]/95 via-[#141D40]/60 to-transparent px-3.5 pt-6 pb-2.5">
            <div className={`${isXionganExec ? 'text-[14px]' : 'text-[11px]'} font-bold text-white leading-tight`}>
              世界 500 强断路器灯塔工厂实拍
            </div>
            <div className={`${isXionganExec ? 'text-[11.5px]' : 'text-[9.5px]'} text-[#D5DDF8] mt-0.5 leading-snug`}>
              {isXionganExec ? '轮式双臂执行码垛 · 1:1 复刻至训练场 A 区' : '具身轮式双臂执行成品包装箱抓取与码垛 · 原型复刻至训练场 A 区实景工位'}
            </div>
          </div>
          <button
            type="button"
            onClick={() => setZoomPhoto(true)}
            className="no-print absolute top-2 right-2 px-2 py-1 rounded bg-[#192040]/75 hover:bg-[#2B50D8] text-white text-[10px] font-semibold flex items-center gap-1 transition-colors cursor-pointer"
          >
            <Eye className="w-3 h-3" />
            <span>大图</span>
          </button>
        </div>

        {/* Right: Clean Vector Schematic */}
        <div className="col-span-7 bg-white border border-[#E2E8F6] rounded px-3 py-2 flex flex-col justify-between overflow-hidden">
          <div className="flex items-center justify-between gap-2 pb-1 border-b border-[#EEF2FA]">
            <div className={`${isXionganExec ? 'text-[14px]' : 'text-[11.5px]'} font-bold text-[#141D40]`}>
              低压电气离散装配厂线 · 三工站流转示意
            </div>
            <div className={`flex items-center gap-3 ${isXionganExec ? 'text-[11.5px]' : 'text-[9.5px]'} font-bold shrink-0`}>
              <span className="text-[#2B50D8]">━ ①上料</span>
              <span className="text-[#7862E8]">━ ②组装</span>
              <span className="text-[#E66F33]">━ ③码垛</span>
            </div>
          </div>

          <div className="flex-1 min-h-0 flex items-center justify-center">
            <svg
              viewBox="0 0 680 184"
              className="w-full h-full"
              role="img"
              aria-label="低压电气开关离散装配产线三工站动线示意图"
            >
              <defs>
                <marker id="arrBlue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 9 5 L 0 9 z" fill="#3559E0" />
                </marker>
                <marker id="arrPurple" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 9 5 L 0 9 z" fill="#7862E8" />
                </marker>
                <marker id="arrOrange" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 9 5 L 0 9 z" fill="#E66F33" />
                </marker>
              </defs>

              {/* Subtle Blueprint Grid Background */}
              <rect x="0" y="0" width="680" height="184" rx="4" fill="#FAFBFD" />
              <line x1="0" y1="92" x2="680" y2="92" stroke="#EDF1FA" strokeDasharray="3 3" />

              {/* === STATION 0: 原材料货架 === */}
              <g transform="translate(10, 18)">
                <rect x="0" y="0" width="88" height="148" rx="5" fill="#FFFFFF" stroke="#323D7A" strokeWidth="1.5" />
                <rect x="0" y="0" width="88" height="22" rx="4" fill="#323D7A" />
                <text x="44" y="14.5" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700">
                  原材料货架
                </text>
                {/* Upper Shelf: 零件料盒 */}
                <rect x="7" y="30" width="74" height="44" rx="3" fill="#EEF3FF" stroke="#B7C8F8" />
                <text x="44" y="48" textAnchor="middle" fill="#262E5C" fontSize="9.5" fontWeight="700">
                  零件料盒
                </text>
                <text x="44" y="63" textAnchor="middle" fill="#3559E0" fontSize="8">
                  零件包 / 零件A
                </text>
                {/* Lower Shelf: 空包装箱 */}
                <rect x="7" y="84" width="74" height="54" rx="3" fill="#FEFCE8" stroke="#EAB308" />
                <text x="44" y="106" textAnchor="middle" fill="#854D0E" fontSize="9.5" fontWeight="700">
                  空包装箱/盒
                </text>
                <text x="44" y="122" textAnchor="middle" fill="#A16207" fontSize="8">
                  待放黄色轨道
                </text>
              </g>

              {/* === TASK 1 FLOW: 货架 → 红蓝小料盒 (上) & 货架 → 黄色轨道 (下) === */}
              <path
                d="M 98 56 L 154 56"
                fill="none"
                stroke="#3559E0"
                strokeWidth="2.2"
                markerEnd="url(#arrBlue)"
              />
              <text x="126" y="47" textAnchor="middle" fill="#3559E0" fontSize="8.5" fontWeight="700">
                ① 零件包上料
              </text>

              <path
                d="M 98 138 L 136 138 L 136 156 L 272 156"
                fill="none"
                stroke="#3559E0"
                strokeWidth="2"
                strokeDasharray="4 2"
                markerEnd="url(#arrBlue)"
              />
              <text x="204" y="148" textAnchor="middle" fill="#3559E0" fontSize="8.5" fontWeight="700">
                ① 空包装盒 → 后端黄色轨道
              </text>

              {/* === STATION 1: 工艺工站 A === */}
              <g transform="translate(160, 16)">
                <rect x="0" y="0" width="132" height="112" rx="5" fill="#FFFFFF" stroke="#7862E8" strokeWidth="1.5" />
                <rect x="0" y="0" width="132" height="22" rx="4" fill="#7862E8" />
                <text x="66" y="14.5" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700">
                  工艺工站 A（组装）
                </text>
                {/* 二层红蓝小料盒 */}
                <text x="66" y="34" textAnchor="middle" fill="#475569" fontSize="8.5" fontWeight="600">
                  二层红蓝小料盒
                </text>
                <rect x="7" y="39" width="56" height="22" rx="3" fill="#FEE2E2" stroke="#DC2626" />
                <text x="35" y="53" textAnchor="middle" fill="#B91C1C" fontSize="8" fontWeight="700">
                  红盒 零件A
                </text>
                <rect x="69" y="39" width="56" height="22" rx="3" fill="#DBEAFE" stroke="#2563EB" />
                <text x="97" y="53" textAnchor="middle" fill="#1D4ED8" fontSize="8" fontWeight="700">
                  蓝盒 零件B
                </text>
                {/* 组装工作台面 */}
                <rect x="7" y="69" width="118" height="34" rx="3" fill="#F5F3FF" stroke="#C4B5FD" />
                <text x="66" y="84" textAnchor="middle" fill="#323D7A" fontSize="9.5" fontWeight="700">
                  工作台面精密组装
                </text>
                <text x="66" y="96.5" textAnchor="middle" fill="#6D28D9" fontSize="8">
                  力控插接 · 双目视觉定位
                </text>
              </g>

              {/* === TASK 2 FLOW: 训练场传送带 (工站A → 工站B) === */}
              <g transform="translate(292, 68)">
                <rect x="5" y="10" width="60" height="22" rx="3" fill="#EDE9FE" stroke="#7862E8" strokeWidth="1.2" />
                <line x1="9" y1="21" x2="57" y2="21" stroke="#7862E8" strokeWidth="2" markerEnd="url(#arrPurple)" />
                <text x="35" y="5" textAnchor="middle" fill="#7862E8" fontSize="8.5" fontWeight="700">
                  ② 传送带输送
                </text>
                <text x="35" y="43" textAnchor="middle" fill="#64748B" fontSize="8">
                  训练场传送带
                </text>
              </g>

              {/* === STATION 2: 工艺工站 B === */}
              <g transform="translate(362, 24)">
                <rect x="0" y="0" width="80" height="96" rx="5" fill="#FFFFFF" stroke="#323D7A" strokeWidth="1.4" />
                <rect x="0" y="0" width="80" height="22" rx="4" fill="#323D7A" />
                <text x="40" y="14.5" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700">
                  工艺工站 B
                </text>
                <text x="40" y="45" textAnchor="middle" fill="#262E5C" fontSize="9.5" fontWeight="700">
                  2C 检测
                </text>
                <text x="40" y="60" textAnchor="middle" fill="#475569" fontSize="8.5">
                  通电测试装箱
                </text>
                <text x="40" y="79" textAnchor="middle" fill="#3559E0" fontSize="8" fontWeight="600">
                  数据回传 MES
                </text>
              </g>

              {/* === 产线后端黄色轨道 === */}
              <g transform="translate(278, 144)">
                <rect x="0" y="0" width="232" height="24" rx="4" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1.4" />
                <text x="116" y="15.5" textAnchor="middle" fill="#854D0E" fontSize="9.5" fontWeight="700">
                  产线后端黄色轨道（空包装盒供给 → 成品封装流出）
                </text>
              </g>

              {/* Arrow from 工站B to 包装箱摆放台 */}
              <path
                d="M 442 72 L 460 72"
                fill="none"
                stroke="#64748B"
                strokeWidth="1.8"
              />

              {/* === STATION 3: 包装箱摆放台 === */}
              <g transform="translate(460, 30)">
                <rect x="0" y="0" width="62" height="86" rx="5" fill="#FFF8F4" stroke="#E66F33" strokeWidth="1.4" />
                <rect x="0" y="0" width="62" height="22" rx="4" fill="#E66F33" />
                <text x="31" y="14.5" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="700">
                  摆放台
                </text>
                <rect x="10" y="32" width="42" height="26" rx="2" fill="#FDE6D8" stroke="#E66F33" />
                <text x="31" y="48.5" textAnchor="middle" fill="#9A3412" fontSize="8.5" fontWeight="700">
                  包装箱
                </text>
                <text x="31" y="74" textAnchor="middle" fill="#64748B" fontSize="8">
                  成品待抓
                </text>
              </g>

              {/* === TASK 3 FLOW: 摆放台 → 栈板 4×5 码垛 === */}
              <path
                d="M 522 72 L 574 72"
                fill="none"
                stroke="#E66F33"
                strokeWidth="2.2"
                markerEnd="url(#arrOrange)"
              />
              <text x="548" y="61" textAnchor="middle" fill="#E66F33" fontSize="8.5" fontWeight="700">
                ③ 搬运
              </text>

              {/* === STATION 4: 栈板 & 栈板钢架 (4×5 码垛) === */}
              <g transform="translate(580, 18)">
                <rect x="0" y="0" width="90" height="148" rx="5" fill="#FFFFFF" stroke="#E66F33" strokeWidth="1.6" />
                <rect x="0" y="0" width="90" height="22" rx="4" fill="#E66F33" />
                <text x="45" y="14.5" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="700">
                  栈板 & 钢架
                </text>
                <text x="45" y="36" textAnchor="middle" fill="#9A3412" fontSize="9" fontWeight="700">
                  4 × 5 标准码垛
                </text>
                {/* 4 cols × 5 rows Pallet Grid Visual */}
                {[0, 1, 2, 3, 4].map((row) =>
                  [0, 1, 2, 3].map((col) => (
                    <rect
                      key={`${row}-${col}`}
                      x={9 + col * 19}
                      y={43 + row * 16}
                      width="15"
                      height="12"
                      rx="1.5"
                      fill={(row + col) % 2 === 0 ? '#FDBA74' : '#FED7AA'}
                      stroke="#EA580C"
                      strokeWidth="0.7"
                    />
                  ))
                )}
                <text x="45" y="138" textAnchor="middle" fill="#64748B" fontSize="8">
                  20箱/层 · 直连WMS
                </text>
              </g>
            </svg>
          </div>
        </div>
      </div>

      {/* Middle Tier: 3 Structured Task Book Cards */}
      <div className="flex-1 min-h-0 grid grid-cols-3 gap-3">
        {tasks.map((task) => (
          <div
            key={task.no}
            className={`bg-white rounded border ${task.accentBorder} overflow-hidden flex flex-col justify-between min-h-0`}
          >
            <div>
              <div className={`${task.accentBg} text-white px-3.5 py-2 flex items-center justify-between gap-2`}>
                <div className={`${isXionganExec ? 'text-[15px]' : 'text-[12px]'} font-extrabold truncate`}>
                  {task.no} · {task.title}
                </div>
                <span className={`${isXionganExec ? 'text-[11.5px]' : 'text-[9px]'} text-white/90 font-mono-num shrink-0`}>
                  {task.mapId}
                </span>
              </div>

              <div className={`${isXionganExec ? 'p-3.5 space-y-2' : 'p-2 space-y-1'}`}>
                {!isXionganExec && <div className="text-[10px] font-bold text-[#262E5C]">标准实训作业动作</div>}
                {task.steps.map((s, i) => (
                  <div
                    key={s}
                    className={`${
                      isXionganExec ? 'text-[13.5px] font-medium text-slate-800' : 'text-[9.5px] text-slate-700'
                    } leading-snug flex items-start gap-2`}
                  >
                    <span className={`font-mono-num font-extrabold ${task.accentText} shrink-0`}>
                      0{i + 1}
                    </span>
                    <span>{s}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className={`px-3.5 ${isXionganExec ? 'py-2.5' : 'pb-2 pt-1.5'} border-t border-[#EEF2FA] bg-[#FAFBFD] space-y-0.5`}>
              {!isXionganExec && (
                <div className="text-[9px] text-slate-600 leading-snug">
                  <strong className="text-[#323D7A]">设备与物料：</strong>
                  {task.equipment}
                </div>
              )}
              <div className={`${isXionganExec ? 'text-[12.5px] font-semibold text-[#141D40]' : 'text-[9px] text-slate-600'} leading-snug`}>
                <strong className={task.accentText}>
                  {isUniversity ? '校企联合攻关课题：' : '验收指标：'}
                </strong>
                {isUniversity ? task.universityRND : task.criteria}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Executive Synthesis Strip */}
      <div className="shrink-0 bg-[#263166] text-white rounded px-4 py-2.5 flex items-center gap-3.5">
        <div className="shrink-0 pr-3.5 border-r border-white/15">
          <div className={`${isXionganExec ? 'text-[14px]' : 'text-[11px]'} font-bold text-[#F4935E]`}>
            {isUniversity ? '校企联合研发 · 三方共赢实证' : '「三维赋能」实证'}
          </div>
          <div className={`${isXionganExec ? 'text-[11.5px]' : 'text-[9.5px]'} text-[#C7D4FF] mt-0.5`}>
            {isUniversity
              ? '一条真产线 → 科研×育人×转化'
              : isXionganExec
                ? '单条真产线 → 标准化复制'
                : isXiongan
                  ? '单条真产线 → 区域标准化复制'
                  : '真产线直通重庆“33618”'}
          </div>
        </div>
        {isUniversity ? (
          <div className="flex-1 grid grid-cols-3 gap-2">
            <div className="bg-white/10 rounded px-2.5 py-1.5">
              <div className="text-[10px] font-bold text-[#9FB8FF]">01 企业发榜出真题 · 告别纸上谈兵</div>
              <div className="text-[9px] text-white/90 mt-0.5 leading-snug">
                世界500强灯塔工厂开放真实工装与毫米级/力控验收口径，直供高价值科研命题
              </div>
            </div>
            <div className="bg-white/10 rounded px-2.5 py-1.5">
              <div className="text-[10px] font-bold text-[#D4C5FF]">02 高校攻关出成果 · 论文课题双丰收</div>
              <div className="text-[9px] text-white/90 mt-0.5 leading-snug">
                四校教研组依托现成真机与算力攻关 VLA/力控算法，高效产出顶会论文、专利与横向项目
              </div>
            </div>
            <div className="bg-white/10 rounded px-2.5 py-1.5">
              <div className="text-[10px] font-bold text-[#FFB088]">03 基地架桥促转化 · 参研直通名企</div>
              <div className="text-[9px] text-white/90 mt-0.5 leading-snug">
                加速实验室算法通过产线验收落地，参研硕博与本科生直接进入链主企业实习录用通道
              </div>
            </div>
          </div>
        ) : (
          <div className="flex-1 grid grid-cols-3 gap-2.5">
            <div className="bg-white/10 rounded px-3 py-1.5">
              <div className={`${isXionganExec ? 'text-[13px]' : 'text-[10px]'} font-bold text-[#9FB8FF]`}>
                01 场景共建 · 真景基座
              </div>
              <div className={`${isXionganExec ? 'text-[12px]' : 'text-[9px]'} text-white/90 mt-0.5 leading-snug truncate`}>
                {isXionganExec ? '1:1 复刻三工站 · 沉淀 3 门课' : '1:1复刻三工站真实工装与节拍，沉淀 3 门场景课 + 3 组标定数据集'}
              </div>
            </div>
            <div className="bg-white/10 rounded px-3 py-1.5">
              <div className={`${isXionganExec ? 'text-[13px]' : 'text-[10px]'} font-bold text-[#D4C5FF]`}>
                02 业务定训 · 双维标准
              </div>
              <div className={`${isXionganExec ? 'text-[12px]' : 'text-[9px]'} text-white/90 mt-0.5 leading-snug truncate`}>
                {isXionganExec ? '产线专家定视觉/力控与岗位标准' : '产线专家直定视觉/力控/MES 具身指标与 4 类转岗工程师能力标准'}
              </div>
            </div>
            <div className="bg-white/10 rounded px-3 py-1.5">
              <div className={`${isXionganExec ? 'text-[13px]' : 'text-[10px]'} font-bold text-[#FFB088]`}>
                03 就业托底 · 产教出口
              </div>
              <div className={`${isXionganExec ? 'text-[12px]' : 'text-[9px]'} text-white/90 mt-0.5 leading-snug truncate`}>
                {isXionganExec
                  ? '实景考评直认 · 定向输送链主工厂'
                  : isXiongan
                    ? '实景考评直认，定向输送至区域汽车、3C 电子与装备链主产线'
                    : '实景考评直认，定向输送至重庆汽车、3C 笔电与装备链主产线'}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Optional Web-Only Real Photo Lightbox */}
      {zoomPhoto && (
        <div
          className="no-print absolute inset-0 z-30 bg-[#323D7A]/85 backdrop-blur-[2px] rounded flex items-center justify-center p-4"
          onClick={() => setZoomPhoto(false)}
        >
          <div
            className="bg-white rounded-lg shadow-2xl border border-[#E2E8F6] max-w-4xl w-full overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 py-2.5 bg-[#323D7A] text-white flex items-center justify-between">
              <span className="text-sm font-bold">
                世界 500 强断路器灯塔工厂实拍 · 具身轮式双臂产线物料搬运与码垛
              </span>
              <button
                type="button"
                onClick={() => setZoomPhoto(false)}
                className="p-1 rounded hover:bg-white/15 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-3 bg-[#1D2446] flex items-center justify-center max-h-[540px]">
              <img
                src="/assets/aistudio/____-______________f333a974.png"
                alt="世界500强断路器灯塔工厂实拍"
                referrerPolicy="no-referrer"
                className="max-w-full max-h-[500px] object-contain rounded"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

/* ============================================================================
 * P11 — Dedicated 6-Layer Twinverse4.0 Architecture (Fully Unfolded for PPT)
 * ========================================================================== */
export const Slide11TwinverseArchitecture: React.FC = () => {
  const { isXionganExec, isUniversity } = useDeckEdition();
  const subsystems = [
    {
      id: 'robot-data',
      name: '数采平台',
      en: 'Robot-Data',
      tags: '异构数采 · 质检清洗 · 标注',
      detail: '统一多品牌视频/力控/关节格式，无缝对接 OPC 加密网关与 25% 质检流水线。',
    },
    {
      id: 'robot-me',
      name: '本体控制',
      en: 'Robot ME',
      tags: 'Dora节点 · 状态机 · 联锁',
      detail: '低时延数据流编排，支持多形态本体状态机控制、推理部署与急停联锁。',
    },
    {
      id: 'dtstudio',
      name: '设备运维SOP',
      en: 'DTStudio',
      tags: '三维拆装 · 标定排障',
      detail: '三维虚拟拆装、传感器标定排障与考核，直接支撑故障停机压降 -22.5%。',
    },
    {
      id: 'train-mgm',
      name: '模型训练',
      en: 'TrainMgm',
      tags: 'VLA微调 · SwanLab追踪',
      detail: '纳管 OpenPI / PyTorch 栈，支持 ACT/DP/VLA 微调与全程实验追踪。',
    },
    {
      id: 'sim-me',
      name: '仿真平台',
      en: 'SimME2.0',
      tags: '2Sim合成 · 批量评估',
      detail: '集成 ManiSkill 引擎，支撑 2Sim 数据合成与策略安全前置批量评估。',
    },
    {
      id: 'class-mgm',
      name: '课程管理',
      en: 'ClassMgm',
      tags: '56课排课 · 考评证据',
      detail: '承接 56 门课程、50 人班轮转排课、学情预警与 L1–L6 考核证据归档。',
    },
  ];

  const bottomFleetGroups = [
    {
      label: '双足人形',
      sub: '优必选 · 乐聚 · 智元',
      imgs: [
        { src: '/assets/aistudio/_____-___-WalkerS2-img1_2511ab17.jpg', alt: '优必选 Walker S2', wide: false },
        { src: '/assets/aistudio/___-__-Roban2-img2_685fd5f2.jpg', alt: '乐聚 Roban 2', wide: false },
        { src: '/assets/aistudio/___-__-__X2-img2_daf4097a.jpg', alt: '智元 灵犀 X2', wide: false },
      ],
    },
    {
      label: '轮式双臂',
      sub: '优必选 · 乐聚 · 自变量',
      imgs: [
        { src: '/assets/aistudio/__-___-CruzrY1-img2_64424f29.jpg', alt: '优必选 Cruzr Y1', wide: false },
        { src: '/assets/aistudio/__-__-Kuavo5w-img2_b8a7ecfb.jpg', alt: '乐聚 Kuavo 5-W', wide: false },
        { src: '/assets/aistudio/__-___-__1_Pro-img1_b46810eb.jpg', alt: '自变量 量子1号Pro', wide: false },
      ],
    },
    {
      label: '四足 / 轮足',
      sub: '云深处全地形',
      imgs: [
        { src: '/assets/aistudio/___-__-___-__M20-img1_a756ed76.jpg', alt: '云深处 山猫 M20', wide: false },
        { src: '/assets/aistudio/___-__-___-__X30-img2_772be2e7.jpg', alt: '云深处 绝影 X30', wide: false },
      ],
    },
    {
      label: '多机协同',
      sub: '群体智能作业',
      imgs: [
        { src: '/assets/aistudio/_______-__6-____1_704e4119.png', alt: '双机协同搬运料箱', wide: true },
        { src: '/assets/aistudio/_______-__6-____2_f31fe81f.png', alt: '多机协同交互', wide: true },
      ],
    },
  ];

  const infraHardwareCards = [
    {
      label: 'GPU 算力集群',
      sub: 'RTX5090 + 27 节点',
      src: gpuComputeClusterImg,
      alt: 'GPU 算力集群服务器机柜与 RTX 工作站',
    },
    {
      label: '分布式存储',
      sub: '160TB 模数空间',
      src: distributedStorageArrayImg,
      alt: '企业级分布式存储阵列机柜',
    },
  ];

  return (
    <div className="h-full flex flex-col justify-between gap-1.5">
      {/* Layer 0: 多场景与课程融合层 */}
      <div className="grid grid-cols-12 gap-1.5 items-stretch h-[140px] shrink-0">
        <div className="col-span-2 bg-digitwin-gradient text-white rounded flex flex-col items-center justify-center text-center px-2 py-1.5 leading-tight">
          <span className={`${isXionganExec ? 'text-[14.5px]' : 'text-[12px]'} font-bold`}>多场景与课程层</span>
          <span className={`${isXionganExec ? 'text-[11.5px]' : 'text-[9.5px]'} text-white/95 mt-1 font-mono-num`}>
            7大类11子 · 56门课
          </span>
        </div>

        <div className="col-span-10 bg-[#FFF8F4] border border-[#F5D8C8] rounded p-2 grid grid-cols-12 gap-2.5 overflow-hidden">
          <div className="col-span-3 flex flex-col justify-between pr-2.5 border-r border-[#F5D8C8] min-w-0">
            <div className="flex items-baseline justify-between gap-1 pb-1 border-b border-[#F5D8C8]/70">
              <span className={`${isXionganExec ? 'text-[14px]' : 'text-[11.5px]'} font-bold text-[#141D40]`}>多场景</span>
              <span className={`${isXionganExec ? 'text-[11.5px]' : 'text-[9.5px]'} font-mono-num font-bold text-[#E66F33]`}>
                7大类 · 11子
              </span>
            </div>

            <div className="grid grid-cols-2 gap-x-1.5 gap-y-1 my-auto py-0.5">
              {SCENARIO_PILLS.map((sc) => (
                <div
                  key={sc.name}
                  className={`flex items-center justify-between ${
                    isXionganExec ? 'text-[11.5px]' : 'text-[9.5px]'
                  } bg-white border border-[#F1DFD3] rounded px-1.5 py-0.5`}
                >
                  <span className="font-bold text-[#141D40] truncate">{sc.name}</span>
                  <span className={`${isXionganExec ? 'text-[10px]' : 'text-[8.5px]'} font-mono-num text-[#2B50D8] shrink-0 ml-1`}>
                    {sc.sub.replace('子场景', '子')}
                  </span>
                </div>
              ))}
            </div>

            {!isXionganExec && (
              <div className="text-[9px] text-slate-600 truncate">
                真实产线任务书直挂底座 · 三训共用
              </div>
            )}
          </div>

          <div className="col-span-9 flex flex-col justify-between min-w-0">
            <div className="flex items-baseline justify-between gap-2 pb-1 border-b border-[#F5D8C8]/70">
              <div className="flex items-baseline gap-2 min-w-0">
                <span className={`${isXionganExec ? 'text-[14px]' : 'text-[11.5px]'} font-bold text-[#141D40] shrink-0`}>
                  56 门课程
                </span>
                <span className={`${isXionganExec ? 'text-[12.5px] font-semibold' : 'text-[10px]'} text-slate-700 truncate`}>
                  <strong className="text-[#2B50D8] font-mono-num">14</strong>通识 ＋{' '}
                  <strong className="text-[#2B50D8] font-mono-num">24</strong>专业 ＋{' '}
                  <strong className="text-[#E66F33] font-mono-num">18</strong>场景 ＋ 实训教材
                </span>
              </div>
              <span className={`${isXionganExec ? 'text-[11.5px]' : 'text-[9.5px]'} font-bold text-[#263166] shrink-0`}>
                {isUniversity ? '原生兼容开源栈 · 科研零阻力上真机' : '配套实训教材'}
              </span>
            </div>

            <div className="flex-1 min-h-0 pt-1.5 grid grid-cols-10 gap-1.5 items-center">
              {COURSE_TEXTBOOKS.map((book) => (
                <div
                  key={book.id}
                  className="h-full max-h-[96px] w-full rounded-[3px] border border-[#E2E8F6] bg-white overflow-hidden shadow-2xs flex items-center justify-center"
                >
                  <img
                    src={book.coverImg}
                    alt={book.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Layer 1: 应用接入层 */}
      <div className="grid grid-cols-12 gap-1.5 items-stretch shrink-0">
        <div className={`col-span-2 bg-[#263166] text-white rounded flex items-center justify-center ${isXionganExec ? 'text-[13.5px]' : 'text-[11px]'} font-bold px-2 py-1.5`}>
          应用接入层
        </div>
        <div className="col-span-10 bg-white border border-[#E2E8F6] rounded p-1 grid grid-cols-3 gap-1.5">
          {(isUniversity
            ? [
                '院系 / 教研组管理空间（课题排期与多租户算力隔离）',
                '导师 / 博士后科研工作台（自研算法热插拔与 SwanLab 追踪）',
                '学生实训与毕设空间（仿真评测、真机烧写与考评）',
              ]
            : isXionganExec
              ? [
                  '管理员空间（基地总控与排期）',
                  '讲师中心（授课评估与抽检）',
                  '学员中心（实操任务与证据）',
                ]
              : [
                  '管理员工作空间（基地总控与排期）',
                  '讲师 / 助教中心（授课评估与抽检）',
                  '学员 / 操作员中心（实操任务与证据）',
                ]
          ).map((item) => (
            <div
              key={item}
              className={`bg-[#2B50D8] text-white rounded py-1.5 px-2 text-center ${
                isXionganExec ? 'text-[13px]' : 'text-[10.5px]'
              } font-bold flex items-center justify-center`}
            >
              {item}
            </div>
          ))}
        </div>
      </div>

      {/* Layer 2: 六大业务子系统 */}
      <div className="grid grid-cols-12 gap-1.5 items-stretch flex-1 min-h-0 max-h-[120px]">
        <div className={`col-span-2 bg-[#2B50D8] text-white rounded flex flex-col items-center justify-center ${isXionganExec ? 'text-[13.5px]' : 'text-[11px]'} font-bold px-2 text-center leading-tight`}>
          <span>六大业务</span>
          <span>子系统</span>
          <span className={`${isXionganExec ? 'text-[10.5px]' : 'text-[8.5px]'} font-normal text-[#D2DFFA] mt-0.5`}>
            {isUniversity ? '科研 · 实训闭环' : '教 · 训 · 考闭环'}
          </span>
        </div>
        <div className="col-span-10 bg-white border border-[#E2E8F6] rounded p-1 grid grid-cols-6 gap-1.5">
          {subsystems.map((sub, idx) => (
            <div
              key={sub.id}
              className="rounded border border-[#C9D6FF] bg-[#F7F9FE] flex flex-col overflow-hidden"
            >
              <div
                className={`px-1 ${isXionganExec ? 'py-1.5' : 'py-0.5'} text-white text-center shrink-0 ${
                  idx === 0 || idx === 3 ? 'bg-[#263166]' : 'bg-[#2B50D8]'
                }`}
              >
                <div className={`${isXionganExec ? 'text-[14px]' : 'text-[10.5px]'} font-extrabold leading-tight`}>
                  {sub.name}
                </div>
                <div className={`${isXionganExec ? 'text-[10.5px] mt-0.5' : 'text-[8px]'} font-mono-num text-[#C7D4FF] leading-tight`}>
                  {sub.en}
                </div>
              </div>
              {isXionganExec ? (
                <div className="flex-1 px-2 py-1.5 bg-white text-[12px] font-semibold text-[#141D40] text-center leading-snug flex items-center justify-center">
                  {sub.tags}
                </div>
              ) : (
                <>
                  <div className="px-1 py-0.5 bg-white border-b border-[#E6ECFA] text-[8.5px] font-semibold text-[#3559E0] text-center leading-tight shrink-0 truncate">
                    {sub.tags}
                  </div>
                  <div className="flex-1 px-1.5 py-0.5 text-[9px] text-slate-600 leading-snug flex items-center">
                    {sub.detail}
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Layer 3: 平台支撑层 */}
      <div className="grid grid-cols-12 gap-1.5 items-stretch shrink-0">
        <div className={`col-span-2 bg-[#3A2D8F] text-white rounded flex items-center justify-center ${isXionganExec ? 'text-[13.5px]' : 'text-[11px]'} font-bold px-2 py-1.5`}>
          平台支撑层
        </div>
        <div className="col-span-10 bg-white border border-[#E2E8F6] rounded p-1 grid grid-cols-4 gap-1.5">
          {(isXionganExec
            ? ['统一身份认证 · 多租户', '跨应用授权与角色', '设备资产凭证中心', '任务调度与全审计']
            : [
                '统一身份认证（多租户隔离）',
                '跨应用授权与角色映射',
                '设备资产与凭证中心（Daemon）',
                '任务调度与全链路审计',
              ]
          ).map((item) => (
            <div
              key={item}
              className={`bg-[#EEF2FF] text-[#141D40] border border-[#C9D6FF] rounded py-1.5 px-1.5 text-center ${
                isXionganExec ? 'text-[12.5px]' : 'text-[10px]'
              } font-bold flex items-center justify-center`}
            >
              {item}
            </div>
          ))}
        </div>
      </div>

      {/* Layer 4: 技术与引擎层 */}
      <div className="grid grid-cols-12 gap-1.5 items-stretch shrink-0">
        <div className={`col-span-2 bg-[#7862E8] text-white rounded flex items-center justify-center ${isXionganExec ? 'text-[13.5px]' : 'text-[11px]'} font-bold px-2 py-1.5`}>
          技术与引擎层
        </div>
        <div className="col-span-10 bg-white border border-[#E2E8F6] rounded p-1 grid grid-cols-5 gap-1.5">
          {(isXionganExec
            ? ['Dora / ROS 2 / URDF', 'ManiSkill 物理仿真', 'OpenPI / PyTorch', 'K8S 容器编排调度', '分布式对象存储']
            : [
                'Dora Runtime / ROS 2 / URDF',
                'ManiSkill 物理仿真引擎',
                'OpenPI / Wall-OSS / PyTorch',
                'K8S 容器编排调度',
                '分布式对象存储',
              ]
          ).map((item) => (
            <div
              key={item}
              className={`bg-[#F6F4FF] text-[#141D40] border border-[#D8CCFF] rounded py-1.5 px-1.5 text-center ${
                isXionganExec ? 'text-[12px]' : 'text-[9.5px]'
              } font-bold flex items-center justify-center leading-tight`}
            >
              {item}
            </div>
          ))}
        </div>
      </div>

      {/* Layer 5: 基础设施层 */}
      <div className="grid grid-cols-12 gap-1.5 items-stretch shrink-0">
        <div className={`col-span-2 bg-[#141D40] text-white rounded flex items-center justify-center ${isXionganExec ? 'text-[13.5px]' : 'text-[11px]'} font-bold px-2 py-1.5`}>
          基础设施层
        </div>
        <div className="col-span-10 bg-white border border-[#E2E8F6] rounded p-1 grid grid-cols-12 gap-1.5">
          <div className="col-span-6 bg-[#263166] text-white rounded py-1.5 px-3 flex items-center justify-between gap-2">
            <div className="min-w-0">
              <div className={`${isXionganExec ? 'text-[13px]' : 'text-[10.5px]'} font-bold truncate`}>
                {isXionganExec ? '异构具身机器人集群（多品牌 · 全形态）' : '异构具身机器人本体（多品牌 · 全形态 · 48台套集群）'}
              </div>
              <div className={`${isXionganExec ? 'text-[11px]' : 'text-[8.5px]'} text-[#C7D4FF] truncate`}>
                双足 · 轮式双臂 · 协作臂 · 四足/轮足 · UMI/Ego
              </div>
            </div>
          </div>
          <div className="col-span-3 bg-[#263166] text-white rounded py-1.5 px-2 text-center flex flex-col justify-center">
            <div className={`${isXionganExec ? 'text-[13px]' : 'text-[10.5px]'} font-bold`}>GPU 算力集群</div>
            <div className={`${isXionganExec ? 'text-[11px]' : 'text-[8.5px]'} text-[#C7D4FF]`}>
              {isUniversity ? 'RTX5090 主服 + 27节点（824GB显存）' : 'RTX5090 + 27台节点'}
            </div>
          </div>
          <div className="col-span-3 bg-[#263166] text-white rounded py-1.5 px-2 text-center flex flex-col justify-center">
            <div className={`${isXionganExec ? 'text-[13px]' : 'text-[10.5px]'} font-bold`}>分布式存储</div>
            <div className={`${isXionganExec ? 'text-[11px]' : 'text-[8.5px]'} text-[#C7D4FF]`}>
              {isUniversity ? '160TB 高校多租户科研数据池' : '160TB 主备模数空间'}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Connected Physical Base Strip */}
      <div className="shrink-0 grid grid-cols-12 gap-1.5 -mt-1">
        <div className="col-span-8 flex flex-col items-center">
          <svg
            viewBox="0 0 220 16"
            className="w-[180px] h-[14px] shrink-0"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="fleetUpArrowLeft" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0%" stopColor="#E6EEFD" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#8BAEF8" stopOpacity="0.95" />
              </linearGradient>
            </defs>
            <path
              d="M 10 16 C 60 15 78 11 85 6 L 64 6 L 110 0 L 156 6 L 135 6 C 142 11 160 15 210 16 Z"
              fill="url(#fleetUpArrowLeft)"
            />
          </svg>

          <div className="w-full h-[68px] rounded border border-[#DCE5FA] bg-gradient-to-r from-[#F5F8FF] via-white to-[#F5F8FF] px-2 py-1 grid grid-cols-4 divide-x divide-[#E2E8F6] items-center">
            {bottomFleetGroups.map((grp) => (
              <div key={grp.label} className="h-full flex items-center justify-between gap-1 px-1.5 min-w-0">
                <div className="shrink-0">
                  <div className={`${isXionganExec ? 'text-[12px]' : 'text-[10.5px]'} font-bold text-[#141D40] leading-tight`}>
                    {grp.label}
                  </div>
                  <div className={`${isXionganExec ? 'text-[9.5px]' : 'text-[8px]'} text-slate-500 mt-0.5 leading-tight`}>
                    {grp.sub}
                  </div>
                </div>
                <div className="flex-1 h-full flex items-center justify-end gap-1 min-w-0">
                  {grp.imgs.map((img) => (
                    <div
                      key={img.src}
                      className={`h-[56px] shrink-0 flex items-center justify-center overflow-hidden ${
                        img.wide ? 'w-[54px]' : 'w-[34px]'
                      }`}
                    >
                      <img
                        src={img.src}
                        alt={img.alt}
                        referrerPolicy="no-referrer"
                        className="max-h-full max-w-full object-contain mix-blend-multiply"
                      />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right 4 Cols: GPU Compute Cluster & Distributed Storage Hardware */}
        <div className="col-span-4 flex flex-col items-center">
          <svg
            viewBox="0 0 180 16"
            className="w-[140px] h-[14px] shrink-0"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="fleetUpArrowRight" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0%" stopColor="#E6EEFD" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#8BAEF8" stopOpacity="0.95" />
              </linearGradient>
            </defs>
            <path
              d="M 10 16 C 48 15 62 11 68 6 L 52 6 L 90 0 L 128 6 L 112 6 C 118 11 132 15 170 16 Z"
              fill="url(#fleetUpArrowRight)"
            />
          </svg>

          <div className="w-full h-[68px] rounded border border-[#DCE5FA] bg-gradient-to-r from-[#F5F8FF] via-white to-[#F5F8FF] px-2 py-1 grid grid-cols-2 divide-x divide-[#E2E8F6] items-center">
            {infraHardwareCards.map((hw) => (
              <div key={hw.label} className="h-full flex items-center justify-between gap-1.5 px-2 min-w-0">
                <div className="min-w-0">
                  <div className="text-[10.5px] font-bold text-[#262E5C] leading-tight truncate">
                    {hw.label}
                  </div>
                  <div className="text-[8px] text-slate-500 mt-0.5 leading-tight truncate">
                    {hw.sub}
                  </div>
                </div>
                <div className="h-[58px] w-[58px] shrink-0 flex items-center justify-center overflow-hidden">
                  <img
                    src={hw.src}
                    alt={hw.alt}
                    referrerPolicy="no-referrer"
                    className="max-h-full max-w-full object-contain mix-blend-multiply"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * P12 — Standalone 56-Course System & 10 Published Textbook Covers Showcase
 * ========================================================================== */
export const Slide12CourseTextbooks: React.FC = () => {
  const { isXiongan, isXionganExec, isUniversity } = useDeckEdition();
  const [inspectBook, setInspectBook] = useState<CourseTextbookItem | null>(null);

  return (
    <div className="h-full flex flex-col justify-between gap-2.5 relative">
      {/* Top 56-Course Structure Bar */}
      <div className="flex items-center justify-between gap-3 bg-[#F7F9FE] border border-[#E2E8F6] rounded px-4 py-2 shrink-0">
        <div className={`flex items-center gap-3 ${isXionganExec ? 'text-[14.5px]' : 'text-[11.5px]'}`}>
          <span className="font-bold text-[#141D40]">
            56 门分层课程 ＝ <span className="text-[#2B50D8] font-mono-num">14</span> 通识 ＋{' '}
            <span className="text-[#2B50D8] font-mono-num">24</span> 专业 ＋{' '}
            <span className="text-[#E66F33] font-mono-num">18</span> 场景
          </span>
          <span className="text-slate-300">|</span>
          <span className={`${isXionganExec ? 'text-[13.5px]' : 'text-[11px]'} font-bold text-[#7862E8]`}>
            7大类 · 11子场景
          </span>
        </div>

        <span className={`${isXionganExec ? 'text-[13.5px]' : 'text-[11px]'} font-bold text-[#263166] shrink-0`}>
          {isUniversity ? '开箱嵌入培养方案 · 支持校企联编规划教材' : '配套实训教材 · 开箱即教'}
        </span>
      </div>

      {/* Spacious 5x2 Native-Aspect Book Cover Grid */}
      <div className="flex-1 min-h-0 grid grid-cols-5 grid-rows-2 gap-2.5">
        {COURSE_TEXTBOOKS.map((book) => (
          <button
            key={book.id}
            type="button"
            onClick={() => setInspectBook(book)}
            className="group bg-white border border-[#E2E8F6] hover:border-[#2B50D8] rounded-lg overflow-hidden flex flex-col text-left transition-all cursor-pointer min-h-0"
          >
            <div className="flex-1 min-h-0 relative bg-[#F7F9FE] p-1.5 flex items-center justify-center overflow-hidden">
              <img
                src={book.coverImg}
                alt={`${book.prefix} ${book.title}`}
                referrerPolicy="no-referrer"
                className="max-w-full max-h-full object-contain rounded-[2px] shadow-xs transition-transform duration-200 group-hover:scale-105"
              />
              <span
                className={`absolute top-1.5 left-1.5 px-2 py-0.5 rounded ${
                  isXionganExec ? 'text-[10.5px]' : 'text-[8.5px]'
                } font-bold ${
                  book.track === 'core'
                    ? 'bg-[#2B50D8] text-white'
                    : 'bg-[#E66F33] text-white'
                }`}
              >
                {book.trackLabel}
              </span>
              <span className="no-print absolute top-1.5 right-1.5 opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded bg-[#263166] text-white">
                <Eye className="w-3 h-3" />
              </span>
            </div>

            <div className="shrink-0 bg-white border-t border-[#E6ECFA] px-2.5 py-1.5">
              <div className={`${isXionganExec ? 'text-[13.5px]' : 'text-[11px]'} font-extrabold text-[#141D40] truncate`}>
                {book.title}
              </div>
              <div className={`${isXionganExec ? 'text-[11.5px]' : 'text-[9.5px]'} text-[#2B50D8] font-medium truncate mt-0.5`}>
                {isUniversity ? book.universityFit : isXiongan ? book.generalFit : book.chongqingFit}
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Bottom Pedagogical Alignment Bar */}
      <div className="shrink-0 bg-[#263166] text-white rounded px-4 py-2.5 flex items-center justify-between gap-4">
        <div className={`flex items-center gap-2.5 ${isXionganExec ? 'text-[13.5px]' : 'text-[11px]'}`}>
          <BookOpen className="w-4 h-4 text-[#F4935E] shrink-0" />
          {isUniversity ? (
            <span>
              <strong className="text-[#E66F33]">对高校教研的三大直接价值：</strong>
              ① 开箱补齐具身新专业课程与真机实验包；② 联合四校教授修订出版“十五五”规划教材与申报一流课程；③ 直供毕业设计工业真题库与国赛/白名单赛事辅导。
            </span>
          ) : isXionganExec ? (
            <span>
              <strong className="text-[#F4935E]">同课三训 · 开箱即教：</strong>
              56 门课程与配套教材直挂 ClassMgm 引擎，实操即产技能与定版数据，院校与实训中心拎包开课
            </span>
          ) : (
            <span>
              <strong className="text-[#E66F33]">同一门场景任务课 · 三训共用：</strong>
              {isXiongan
                ? '实训系列教材与 56 门课程直接挂载至 ClassMgm 与任务书引擎，学员实操即产出真机技能与定版数据，区域高校/职院开箱即教。'
                : '实训系列教材与 56 门课程直接挂载至 ClassMgm 与任务书引擎，学员实操即产出真机技能与定版数据，重庆高校/职院开箱即教。'}
            </span>
          )}
        </div>
      </div>

      {/* Optional Web-Only Textbook Detail Modal */}
      {inspectBook && (
        <div
          className="no-print absolute inset-0 z-30 bg-[#323D7A]/80 backdrop-blur-[2px] rounded flex items-center justify-center p-4"
          onClick={() => setInspectBook(null)}
        >
          <div
            className="bg-white rounded-lg shadow-2xl border border-[#E2E8F6] w-full max-w-2xl overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 py-2.5 bg-[#323D7A] text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="px-1.5 py-0.5 rounded bg-[#E66F33] text-[10px] font-bold">
                  {inspectBook.trackLabel}
                </span>
                <span className="text-sm font-bold">
                  {inspectBook.prefix} · {inspectBook.title}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setInspectBook(null)}
                className="p-1 rounded hover:bg-white/15 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 grid grid-cols-12 gap-4 items-center">
              <div className="col-span-5 h-[260px] rounded border border-[#E2E8F6] bg-[#F7F9FE] flex items-center justify-center p-2">
                <img
                  src={inspectBook.coverImg}
                  alt={inspectBook.title}
                  referrerPolicy="no-referrer"
                  className="max-w-full max-h-full object-contain rounded shadow-sm"
                />
              </div>
              <div className="col-span-7 flex flex-col justify-between gap-3">
                <div className="space-y-2.5">
                  <div>
                    <div className="text-[10.5px] font-bold text-slate-500">归属场景池</div>
                    <div className="text-xs font-bold text-[#262E5C] mt-0.5">{inspectBook.scenarioPool}</div>
                  </div>
                  <div>
                    <div className="text-[10.5px] font-bold text-slate-500">对应核心实训子场景</div>
                    <div className="text-xs text-slate-700 mt-0.5 leading-relaxed">{inspectBook.subScenarios}</div>
                  </div>
                  <div>
                    <div className="text-[10.5px] font-bold text-slate-500">挂载 Twinverse4.0 平台模块</div>
                    <div className="text-xs font-semibold text-[#3559E0] mt-0.5">{inspectBook.twinModules}</div>
                  </div>
                  <div className="bg-[#FFF8F4] border border-[#F5D8C8] rounded p-2.5">
                    <div className="text-[10.5px] font-bold text-[#E66F33]">
                      {isUniversity
                        ? '高校教研与学科适配'
                        : isXiongan
                          ? '行业教学与岗位适配'
                          : '重庆“33618”教学与产业适配'}
                    </div>
                    <div className="text-xs text-slate-700 mt-0.5 leading-snug">
                      {isUniversity
                        ? inspectBook.universityFit
                        : isXiongan
                          ? inspectBook.generalFit
                          : inspectBook.chongqingFit}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

/* ============================================================================
 * P13 — Standalone 48-Robot Heterogeneous Embodied Fleet Gallery (10 Models)
 * ========================================================================== */
export const Slide13RobotFleet: React.FC = () => {
  const { isXiongan, isXionganExec, isUniversity } = useDeckEdition();
  const [inspectRobot, setInspectRobot] = useState<RobotHardwareItem | null>(null);
  const [inspectAngle, setInspectAngle] = useState<'primary' | 'secondary'>('primary');

  const openRobotModal = (robot: RobotHardwareItem) => {
    setInspectRobot(robot);
    setInspectAngle('primary');
  };

  return (
    <div className="h-full flex flex-col justify-between gap-2.5 relative">
      {/* Top Heterogeneous Fleet Category Bar */}
      <div className="flex items-center justify-between gap-3 bg-[#F7F9FE] border border-[#E2E8F6] rounded px-4 py-2 shrink-0">
        <div className={`flex items-center gap-2.5 ${isXionganExec ? 'text-[13px]' : 'text-[11px]'}`}>
          <span className="font-bold text-[#141D40]">全形态覆盖：</span>
          <span className="px-2.5 py-0.5 rounded bg-[#2B50D8] text-white font-bold">双足人形</span>
          <span className="px-2.5 py-0.5 rounded bg-[#7862E8] text-white font-bold">轮式双臂</span>
          <span className="px-2.5 py-0.5 rounded bg-[#263166] text-white font-bold">协作机械臂</span>
          <span className="px-2.5 py-0.5 rounded bg-[#E66F33] text-white font-bold">四足/轮足</span>
          <span className="px-2.5 py-0.5 rounded bg-white border border-[#E2E8F6] text-[#141D40] font-bold">
            UMI/Ego 套件
          </span>
        </div>
        <span className={`${isXionganExec ? 'text-[13.5px]' : 'text-[11px]'} font-extrabold text-[#E66F33] shrink-0`}>
          {isUniversity ? '高校零采购经费 · 破解单一机型科研瓶颈' : '跨品牌开放中立 · 不绑定单一厂商'}
        </span>
      </div>

      {/* Spacious 5x2 Clean Studio Robot Gallery */}
      <div className="flex-1 min-h-0 grid grid-cols-5 grid-rows-2 gap-2.5">
        {ROBOT_FLEET_MODELS.map((robot) => (
          <button
            key={robot.id}
            type="button"
            onClick={() => openRobotModal(robot)}
            className="group bg-white border border-[#E2E8F6] hover:border-[#2B50D8] rounded-lg overflow-hidden flex flex-col text-left transition-all cursor-pointer min-h-0"
          >
            <div
              className={`flex-1 min-h-0 relative flex items-center justify-center p-2 overflow-hidden ${
                robot.darkStage ? 'bg-[#0B0F17]' : 'bg-white'
              }`}
            >
              <img
                src={robot.primaryImg}
                alt={`${robot.brand} ${robot.model}`}
                referrerPolicy="no-referrer"
                className="max-w-full max-h-full object-contain transition-transform duration-200 group-hover:scale-105"
              />
              <span
                className={`absolute top-1.5 left-1.5 px-2 py-0.5 rounded ${
                  isXionganExec ? 'text-[10.5px]' : 'text-[8.5px]'
                } font-bold ${
                  robot.category === 'bipedal'
                    ? 'bg-[#2B50D8] text-white'
                    : robot.category === 'wheeled'
                      ? 'bg-[#7862E8] text-white'
                      : 'bg-[#E66F33] text-white'
                }`}
              >
                {robot.categoryLabel}
              </span>
              <span className="no-print absolute top-1.5 right-1.5 opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded bg-[#263166] text-white">
                <Eye className="w-3 h-3" />
              </span>
            </div>

            <div className="shrink-0 bg-[#F7F9FE] border-t border-[#E6ECFA] px-2.5 py-1.5">
              <div className={`${isXionganExec ? 'text-[13.5px]' : 'text-[11px]'} font-extrabold text-[#141D40] truncate`}>
                {robot.brand} · {robot.model}
              </div>
              <div className={`${isXionganExec ? 'text-[11.5px]' : 'text-[9.5px]'} text-slate-600 font-medium truncate mt-0.5`}>
                {isUniversity ? robot.universityFit : isXionganExec ? robot.scenarios : isXiongan ? robot.generalFit : robot.chongqingFit}
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Bottom Neutral Architecture Anchor */}
      <div className="shrink-0 bg-[#263166] text-white rounded px-4 py-2.5 flex items-center justify-between gap-4">
        <div className={`flex items-center gap-2.5 ${isXionganExec ? 'text-[13.5px]' : 'text-[11px]'}`}>
          <ShieldCheck className="w-4 h-4 text-[#F4935E] shrink-0" />
          {isUniversity ? (
            <span>
              <strong className="text-[#E66F33]">对高校科研与学科的三大吸引力：</strong>
              ① 省去千万级采购与维保负担；② 一次性提供稀缺的“跨本体泛化（Cross-Embodiment）”顶会实验集群；③ 强力背书重点实验室与国家重大专项申报。
            </span>
          ) : isXionganExec ? (
            <span>
              <strong className="text-[#F4935E]">开放中立底座：</strong>
              全面兼容优必选、乐聚、智元、自变量、云深处及协作臂，支持新机型即插即用
            </span>
          ) : (
            <span>
              <strong className="text-[#E66F33]">开放中立的跨本体底座：</strong>
              {isXiongan
                ? '全面兼容优必选、乐聚、智元、自变量、云深处及睿尔曼力控臂，支持区域机器人生态新机型即插即用接入。'
                : '全面兼容优必选、乐聚、智元、自变量、云深处及睿尔曼力控臂，支持重庆本地及成渝机器人生态新机型即插即用接入。'}
            </span>
          )}
        </div>
        <span className={`shrink-0 ${isXionganExec ? 'text-[12.5px] font-bold' : 'text-[10px]'} font-mono-num text-[#B8CAFF]`}>
          5大品牌 · 10款主力机型
        </span>
      </div>

      {/* Optional Web-Only Robot Inspection Modal */}
      {inspectRobot && (
        <div
          className="no-print absolute inset-0 z-30 bg-[#323D7A]/80 backdrop-blur-[2px] rounded flex items-center justify-center p-4"
          onClick={() => setInspectRobot(null)}
        >
          <div
            className="bg-white rounded-lg shadow-2xl border border-[#E2E8F6] w-full max-w-2xl overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 py-2.5 bg-[#323D7A] text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="px-1.5 py-0.5 rounded bg-[#E66F33] text-[10px] font-bold">
                  {inspectRobot.categoryLabel}
                </span>
                <span className="text-sm font-bold">
                  {inspectRobot.brand} · {inspectRobot.model}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setInspectRobot(null)}
                className="p-1 rounded hover:bg-white/15 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 grid grid-cols-12 gap-4 items-center">
              <div
                className={`col-span-6 h-[240px] rounded border border-[#E2E8F6] flex items-center justify-center p-2 ${
                  inspectRobot.darkStage && inspectAngle === 'primary' ? 'bg-[#0B0F17]' : 'bg-white'
                }`}
              >
                <img
                  src={
                    inspectAngle === 'secondary' && inspectRobot.secondaryImg
                      ? inspectRobot.secondaryImg
                      : inspectRobot.primaryImg
                  }
                  alt={`${inspectRobot.brand} ${inspectRobot.model}`}
                  referrerPolicy="no-referrer"
                  className="max-w-full max-h-full object-contain"
                />
              </div>
              <div className="col-span-6 flex flex-col justify-between gap-3">
                <div className="space-y-2.5">
                  <div>
                    <div className="text-[10.5px] font-bold text-slate-500">核心作业定位</div>
                    <div className="text-xs text-[#262E5C] font-medium mt-0.5 leading-relaxed">
                      {inspectRobot.role}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10.5px] font-bold text-slate-500">主力适配场景</div>
                    <div className="text-xs font-bold text-[#3559E0] mt-0.5">{inspectRobot.scenarios}</div>
                  </div>
                  <div className="bg-[#FFF8F4] border border-[#F5D8C8] rounded p-2.5">
                    <div className="text-[10.5px] font-bold text-[#E66F33]">
                      {isUniversity
                        ? '高校科研与课题适配'
                        : isXiongan
                          ? '行业与场景适配定位'
                          : '重庆落地契合度'}
                    </div>
                    <div className="text-xs text-slate-700 mt-0.5 leading-snug">
                      {isUniversity
                        ? inspectRobot.universityFit
                        : isXiongan
                          ? inspectRobot.generalFit
                          : inspectRobot.chongqingFit}
                    </div>
                  </div>
                </div>
                {inspectRobot.secondaryImg && (
                  <div className="flex items-center gap-2 pt-2 border-t border-[#E6ECFA]">
                    <button
                      type="button"
                      onClick={() => setInspectAngle('primary')}
                      className={`flex-1 py-1.5 rounded text-[11px] font-semibold cursor-pointer ${
                        inspectAngle === 'primary'
                          ? 'bg-[#323D7A] text-white'
                          : 'bg-[#F7F9FE] text-slate-600'
                      }`}
                    >
                      标准产品图
                    </button>
                    <button
                      type="button"
                      onClick={() => setInspectAngle('secondary')}
                      className={`flex-1 py-1.5 rounded text-[11px] font-semibold cursor-pointer ${
                        inspectAngle === 'secondary'
                          ? 'bg-[#E66F33] text-white'
                          : 'bg-[#F7F9FE] text-slate-600'
                      }`}
                    >
                      {inspectRobot.secondaryLabel || '多视角详图'}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
