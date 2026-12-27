export interface ChapterMeta {
  id: string;
  label: string;
  shortLabel: string;
  startSlide: number;
}

export interface SlideMeta {
  id: number;
  displayNumber?: number;
  chapterId: string;
  chapterLabel: string;
  kicker: string;
  title: string;
  shortTitle: string;
  takeaway: string;
  sources: string;
  speakerNotes: string;
  revisionFocus: string;
  revisionOrigin: string;
}

export const CHAPTERS: ChapterMeta[] = [
  { id: 'strategy', label: '01 战略定位', shortLabel: '战略定位', startSlide: 1 },
  { id: 'product', label: '02 载体产品', shortLabel: '载体产品', startSlide: 4 },
  { id: 'talent', label: '03 训人体系', shortLabel: '训人体系', startSlide: 7 },
  { id: 'scenario', label: '04 训机实景', shortLabel: '训机实景', startSlide: 10 },
  { id: 'trusted-data', label: '05 可信数据', shortLabel: '可信数据', startSlide: 15 },
  { id: 'chongqing', label: '06 重庆落地', shortLabel: '重庆落地', startSlide: 17 },
];

export const SLIDES: SlideMeta[] = [
  {
    id: 1,
    chapterId: 'strategy',
    chapterLabel: '封面',
    kicker: '国家具身智能战略 · 雄安示范 → 重庆复制',
    title: '具身智能训练场产品与重庆落地汇报方案',
    shortTitle: '封面 · 雄安模式复制重庆',
    takeaway: '训人 · 训机器 · 训模型 ｜ 培训人 · 留下人 · 服务产业 · 聚集产业',
    sources: '汇报对象：重庆市相关领导及产业园区 ｜ 版本：V3.2 16:9 汇报专版（共 20 页 · Digitwin 视觉规范）',
    speakerNotes:
      '各位领导好。今天汇报的是《具身智能训练场产品与重庆落地汇报方案》。我们把在雄安新区已投运验证的“具身智能训练场”产品、56门课程与运营体系进行了系统梳理，并结合国家具身智能战略与重庆“33618”现代制造业集群需求，形成一套可快速复制到重庆的标准化建设与运营方案。整份汇报共20页，核心围绕“一套生产系统、一个可信底座、一条聚产闭环”展开。',
    revisionFocus: 'V3.2 全面采用 Digitwin 企业视觉规范，新增成员登录意见收集簿（CSV/JSON 归档）、管理员多方案意见簿后台及手机端横屏预览与快捷提意见体验。',
    revisionOrigin: 'V3.2 正式发布版（雄安标准版 & 重庆专版 & 雄安高校版同步升级）',
  },
  {
    id: 2,
    chapterId: 'strategy',
    chapterLabel: '01 战略与机遇',
    kicker: '01 / 时代背景与产业拐点',
    title: '新质生产力引领，缺人、缺数据、缺场景倒逼训练场成为国家刚需基础设施',
    shortTitle: '国家战略与产业三大缺口',
    takeaway: '国家“十五五”与“人工智能+”战略同向叠加，破解“学术与工业脱节、算法与设备割裂”必须依靠实景训练场',
    sources:
      '[1] 中共中央《“十五五”规划建议》；[2] 国务院《关于深入实施“人工智能+”行动的意见》；[3] 工信部、国资委《2026实景实训专项行动》；[4] IDC & 信通院《具身智能训练场研究报告（2026）》；[5] 智联猎头《2026中国具身智能人才报告》',
    speakerNotes:
      '从国家战略看，“十五五”规划建议明确前瞻布局具身智能等未来产业，国务院“人工智能+”行动与工信部、国资委实景实训专项行动密集落地。当前人形机器人已从实验室技术验证迈向规模交付（2026上半年全球出货同比增长432.1%），但产业大规模进厂面临三大卡点：一是缺人，具身相关人才缺口约100万，且传统高校存在“学术与工业脱节、算法与设备割裂”；二是缺数据，国内合规真机存量仅50万-百万小时级，距离亿小时级训练需求存在约60倍鸿沟；三是缺真实产线验证场景。训练场正是打通这三道关卡的国家级公共基础设施。',
    revisionFocus: '删除未确认居家场景，融入“新质生产力”及“学术与工业脱节、算法与设备割裂”双重痛点洞察；三阶段全展开一目了然。',
    revisionOrigin: '国家战略总纲 + 产业缺口实证',
  },
  {
    id: 3,
    chapterId: 'strategy',
    chapterLabel: '01 战略与机遇',
    kicker: '01 / 顶层格局与商业推进逻辑',
    title: '复制雄安“三叉戟”范式到重庆，构建“育人—留人—服产—聚产”国家战略双核',
    shortTitle: '“三叉戟”架构与聚产商业闭环',
    takeaway: '先建实训基地育人，筛选优质人才对接OPC创业与央国企岗位，以人才和场景为磁心反向聚集产业链',
    sources: '来源：雄安具身智能创新中心顶层规划、汇报核心商业闭环、国家区域协同战略定位',
    speakerNotes:
      '很多地方建训练场容易陷入“只买一堆机器人、建完没人用”的困境。雄安模式跑通的核心在于“三叉戟”协同架构与四步商业推进逻辑：第一，由具身研究院做技术策源、创训基地做人才与实景实训、OPC创新社区做创业孵化；第二，商业推进严格遵循“先落地实训基地开展人才培训 → 通过平台与赛事筛选优质人才提供OPC创业机会 → 定向向本地央国企与龙头制造企业输送紧缺工程师 → 反向吸引本体、模型与集成企业集聚”。今天我们把这套范式从京津冀拔高到国家具身智能战略，打造“雄安—重庆”南北双核示范。',
    revisionFocus: '四步聚产闭环全部并列明晰呈现，无需点击切换即可一眼看清“育人→留人→服产→聚产”量化产出。',
    revisionOrigin: '雄安三叉戟范式 + 商业闭环总纲',
  },
  {
    id: 4,
    chapterId: 'product',
    chapterLabel: '02 载体与产品',
    kicker: '02 / 旗舰载体与实证基线',
    title: '一次投入，持续复用——雄安旗舰训练场已完成全链路运行验证',
    shortTitle: '已投运旗舰训练场与实证指标',
    takeaway: '7万㎡基地底座、1000㎡创训核心区、48台异构本体集群已投运，台均人效3.2h与96.7%合格率可现场核验',
    sources: '来源：雄安人工智能实训基地运营台账（截至2026年12月）、雄安数采运营汇报、央视网专题报道',
    speakerNotes:
      '我们不是拿概念图来汇报，而是在雄安已经把旗舰训练场真正跑通并跑出了可核验的运营基线。雄安人工智能实训基地总建面7万㎡、配25间特色实训室，其中1000㎡的具身智能创训中心已部署48台套多形态机器人。截至2026年12月，已累计开展36期、超2000人次实训；在数据生产侧，单台日均有效采集达到3.2小时，12月抽检数据合格率达96.7%，月度设备故障停机从200小时压降到155小时。底部统一跨本体软件底座将数采标注、模型训练、仿真验证、真机部署与综合运维五个环节打通，可以极大降低重庆落地建设的试错成本。',
    revisionFocus: '保持 16:9 原比例实景图不走形，STEP 01–05 全链路箭头流程图每步均直接展示核心标准与验证产出，适配 PPT 静态直读。',
    revisionOrigin: '旗舰训练场实证 + 跨本体底座箭头版式',
  },
  {
    id: 5,
    chapterId: 'product',
    chapterLabel: '02 载体与产品',
    kicker: '02 / 空间规划与最新CAD图纸',
    title: '1000㎡创训中心标准布局——实景测训与基础实训双区联动，27台算力节点精准落位',
    shortTitle: '最新实测CAD布局与工位图',
    takeaway: '采用最新实测CAD布局方案：1000㎡标准核心区部署左实景10台+右基础17台全移动算力，可按重庆场地模块化复刻',
    sources: '来源：现场平面规划图（最新CAD Layout）、具身智能实训中心电脑硬件摆放方案（共27台计算节点）',
    speakerNotes:
      '这是我们最新定版的现场CAD布局图，总面积约1000㎡，按“左实景、右基础”科学划分为两大功能区：左侧为实景落地测训区，涵盖A区制造装配拆码垛、B区特种加工、C区石化消防、D区物流分拣、E区能源电力、F区管廊巡检等工业与城市场景，配10台算力节点含2台RTX5090主服；右侧为基础能力实训区，集成机器人超市、UMI/Ego采集、异构本体操作、9工位部署实训与设备运维区，配17台算力节点。下方完整列出了全部11个分区的设备落位，支持按重庆场地快速模块化复刻。',
    revisionFocus: 'PPT 化改造：右侧由“仅显示单个点击分区”升级为“全区 11 分区 × 27 台算力节点完整静态落位清单”，同时保留网页点击高亮。',
    revisionOrigin: '最新CAD原图 + 27台硬件摆放方案',
  },
  {
    id: 6,
    chapterId: 'product',
    chapterLabel: '02 载体与产品',
    kicker: '02 / 核心产品观与生产系统',
    title: '交付的不是一块场地，而是一套“一次执行、三份成果”的标准化生产系统',
    shortTitle: '“三训并行”标准化生产系统',
    takeaway: '以任务书五要素为起点，一次真实作业并行产出“可上岗人才 + 稳定作业机器人 + 定版高质量数据集/模型”三份成果',
    sources: '来源：中国信通院《具身智能训练场研究报告（2026）》、雄安人工智能研究院具身智能训练场运营资料',
    speakerNotes:
      '我们的核心产品理念是：向重庆交付的绝不只是一块装修好的场地或一批设备，而是一套可重复运行、可度量、可迭代的生产系统。只要按标准任务书启动一次真机实训，就能同步触发“三训并行”：操作员在真实工位完成实操拿到考核证据（训人），机器人在标准化复现场景中打磨动作轨迹（训机器），全过程产生的三源数据经25%抽检清洗定版后直接驱动模型训练与仿真验证（训模型）。一次投入、一次任务，同步产出人才、机器人作业能力和可信数据资产三份成果。',
    revisionFocus: '完整双循环生产系统架构图 + 三大价值出口全量静态清晰呈现，Digitwin 蓝橙深蓝配色层次更鲜明。',
    revisionOrigin: '核心产品观双循环架构',
  },
  {
    id: 7,
    chapterId: 'talent',
    chapterLabel: '03 训人体系',
    kicker: '03 / 复合型人才培养体系创新',
    title: '“T型能力模型 + 三层金字塔课程”——重塑国家具身智能复合人才供给标准',
    shortTitle: 'T型人才模型与三层金字塔课程',
    takeaway: '横向夯实工程与数据通识底盘，纵向锻造算法仿真、多模态数采与跨本体运维三大专精柱，实现楼上桌面到楼下实景无缝进阶',
    sources: '来源：新质生产力复合型人才供给体系设计、雄安AI实训基地56门课程与三位一体配套体系',
    speakerNotes:
      '在人才培养顶层设计上，我们打造“T型复合型人才模型”与“三层金字塔课程体系”。T型的横杠是工程基础、数据素养、系统思维和行业业务洞察；T型的纵柱分为算法与仿真、多模态数据工程、跨本体部署运维三大专精方向。对应到教学实施，56门分层课程（主线8篇36章 + 18门场景课）按通识层筑基、专业层深耕、实战层落地三层递进，配合“楼上25间特色实训室学原理、楼下1000㎡实景创训中心做真机”的空间动线，彻底破解产教脱节难题。',
    revisionFocus: 'PPT 静态化改造：三大专精纵柱核心能力与金字塔三层空间递进要点全部直接展开呈现，无须点击切换即可完整阅读。',
    revisionOrigin: 'T型人才模型 + 三层金字塔课程体系',
  },
  {
    id: 8,
    chapterId: 'talent',
    chapterLabel: '03 训人体系',
    kicker: '03 / 岗课赛证闭环与工位轮转',
    title: '“岗-课-赛-证”四位一体闭环——6类工位轮转、自主实验底座与三层权威认证',
    shortTitle: '岗课赛证闭环、工位轮转与认证',
    takeaway: '坚持“先理论→后实训→再验收、安全项一票否决”，自主打造软硬实操实验基线，以国证+企证+赛证打通就业最后一公里',
    sources: '来源：工业和信息化部教育与考试中心 & 人力资源和社会保障部社会保障能力建设中心《具身智能技术员（初/中/高级）》认证体系、雄安实训基地课程清单与双轨师资规范',
    speakerNotes:
      '如何保证“学完即可上岗、考核有据可查”？我们构建了“岗-课-赛-证”全生态闭环：以产业岗位标准反向映射56门课程与6类核心工位（数据采集、模型推理训练、仿真搭建、真机部署、机械运维、场景综合实战），50人标准班分组轮转，安全项一票否决。同时，所有软硬实操实验自主可控开发，采取“先立标准化可用基线、随场景敏捷迭代”的工程策略。结业出口直接对接双部委国家级权威认证——工业和信息化部教育与考试中心、人力资源和社会保障部社会保障能力建设中心颁发的“具身智能技术员（初/中/高级）”证书，并叠加央国企联合定制证与白名单赛事认证，真正实现持证上岗、直通产线。',
    revisionFocus: 'PPT 静态化改造：6 类工位全部直接呈现操作内容与考核证据，取消必须点击才能看到细节的隐藏面板。',
    revisionOrigin: '岗课赛证闭环 + 六工位轮转 + P1-P4 认证表',
  },
  {
    id: 9,
    chapterId: 'talent',
    chapterLabel: '03 训人体系',
    kicker: '03 / 能力标准 · 三类培养体系 · 区域轻资产复制',
    title: 'L1–L6 能力坐标 × “基础/精英/定制”三类培养体系 × “1+1”重庆轻资产辐射',
    shortTitle: 'L1–L6、三类培养班与“1+1”复制',
    takeaway: '以 8 篇 36 章固化 L1–L6 跃迁门槛，按“基础班/精英班/定制班”弹性排课并贯彻“80%仿真/20%真机”，依托“1+1”模式辐射成渝院校',
    sources: '来源：《具身智能岗位能力培养方案》、《具身智能机器人基础与应用实践（8篇36章）》、工信部教考中心等级权重规范',
    speakerNotes:
      '这一页是我们最新沉淀的教研工程化方法论，也是最适合向重庆市教委、高校与本地企业推介的核心亮点。第一，我们将优必选、云深处、智元、乐聚四家头部本体课程整合成 8 篇 36 章完整主线，对应 L1 到 L6 六级可核验能力坐标，每级均设清晰跃迁门槛；第二，学习周期不固化、按需求弹性排课，围绕不同生源与企业需求打造“基础班（L1–L3通用上岗与数采作业）、精英班（L3–L5系统开发与现场交付）、定制班（L4–L6+央国企产线实战与VLA算法攻关）”三类培养体系，全程贯彻“80% 高密度仿真 + 20% 关键真机验证”教学法，大幅压降真机损耗；第三，依托“1+1”属地轻资产复制模式，由川渝区县院校承担 L1–L2 低成本基础课，统一输送至重庆旗舰中心集中完成 L3–L4 真机实操与考评，实现“一次重资产投入、辐射成渝多地招生”。',
    revisionFocus: '弱化固定天数限制，突出“基础班 / 精英班 / 定制班”三类弹性培养体系，并与 L1–L6 能力坐标、80%仿真/20%真机教学法及“1+1”轻资产辐射模式闭环联动。',
    revisionOrigin: '具身智能培养方案.pdf + 36章课纲.pdf 精华提炼',
  },
  {
    id: 10,
    chapterId: 'scenario',
    chapterLabel: '04 训机实景',
    kicker: '04 / 实景落地场景总表 · 7大类11子场景',
    title: '龙头企业「三维赋能」共建真景——7大场景大类、11个实训子场景全景矩阵',
    shortTitle: '7大类11子场景与龙头企景共建',
    takeaway: '携手央国企与行业龙头构建「场景共建·业务定训·就业托底」三维闭环，全面覆盖7大类11子场景与高质量岗位出口',
    sources: '来源：《具身智能实训场景总表（7大场景大类·11个子场景）》、《机器人本体及配套设备硬件总表》（2026年12月口径）',
    speakerNotes:
      '在场景选择上，我们深度绑定行业龙头与央国企，充分发挥企业不可替代的「三维赋能」作用：第一维是场景共建、筑牢真景基座，由施耐德电气、中国一汽、中远重工、昆仑数智、中国华能、雄安管廊公司、消防学院、雄安园林、雄安邮政等合作伙伴导入真实工艺与工装标准，确保场景真实有效；第二维是业务定训、锚定双维能力，企业最懂一线业务，直接界定该场景所需的具身模型能力与岗位人员能力；第三维是就业托底、贯通产教出口，通过订单班与考核直认提供高确定性岗位保障。按《具身智能实训场景总表》规划7大类11个真实工业与城市场景，与后续56门课程和10本教材100%口径统一。',
    revisionFocus: '依据《具身智能实训场景总表》校准为 7 大类 × 11 子场景，融入真实共建伙伴矩阵并升级龙头企业「景·训·岗」三维赋能机制。',
    revisionOrigin: '具身智能实训场景总表（7大类11子场景）+ 合作伙伴实景模块清单',
  },
  {
    id: 11,
    chapterId: 'scenario',
    chapterLabel: '04 训机实景',
    kicker: '04 / 企业共建样板解剖 · 对标世界500强灯塔产线',
    title: '制造场景任务书解剖：低压电气开关离散装配产线“三工站”全流程实训',
    shortTitle: '施耐德真产线任务书样板解剖',
    takeaway: '施耐德真产线完整呈现龙头企业「三维赋能」：真工位共建保场景有效、业务专家定具身与人员能力标准、链主产线与生态直通就业出口',
    sources: '来源：施耐德低压电气制造业实景需求任务书、断路器灯塔工厂实拍及《具身智能实训场景总表》（制造09/10/11子场景）',
    speakerNotes:
      '为了让各位领导直观看到企业「三维赋能」是如何落地的，这一页我们拿世界500强施耐德电气的一条真实低压电气开关离散装配厂线做解剖样板：第一维场景共建，把灯塔工厂真实的“双路精准上料 → 工站A精密组装 → 包装箱4×5码垛”三工站1:1导入训练场，保证场景真实有效；第二维业务定训，由最懂工艺的产线专家直接界定视觉纠偏、六维力控、MES回传等具身能力及运维/调试人员能力标准；第三维就业托底，学员考核达标后直接对接链主工厂及产线集成商岗位，这套真产线任务书也可无缝复刻至重庆“33618”离散制造集群。',
    revisionFocus: '新增独立标杆解剖页：融合断路器灯塔工厂实拍图 + 离散装配产线三工站矢量工艺动线图 + 三大标准任务书（物料/设备/验收指标）。',
    revisionOrigin: '施耐德低压电气产线需求 + 灯塔工厂实拍',
  },
  {
    id: 12,
    chapterId: 'scenario',
    chapterLabel: '04 训机实景',
    kicker: '04 / 总体软件与技术架构 · Twinverse4.0',
    title: 'Twinverse4.0 六层融合技术架构',
    shortTitle: 'Twinverse4.0 六层总体技术架构',
    takeaway: '六层解耦架构顶层融合7大类11子场景与56门实训课程，中层集成六大业务子系统，底层纳管多台异构本体',
    sources: '来源：Twinverse4.0 创训平台总体软件与技术架构定稿',
    speakerNotes:
      '面对市面上百花齐放的机器人品牌与多样化教学实景，训练场最怕被单一厂商绑定、或软硬件与课程“两张皮”。我们在雄安验证了 Twinverse4.0 六层融合架构：最顶层融合“多场景与课程层”，将 7 大类 11 子场景与 56 门分层课程直接挂载至业务流；应用接入层面向管理员、讲师、学员三类工作空间；核心中层打通数采平台 Robot-Data、本体控制 Robot ME、三维运维 DTStudio、模型训练 TrainMgm、物理仿真 SimME2.0 与课程管理 ClassMgm 六大业务子系统；下层由统一身份认证、Dora/ROS/ManiSkill/OpenPI/K8S 开源引擎与 48 台套多品牌异构本体+RTX5090算力集群构成。接下来两页我们将分别展开 56 门课程教材图谱与 48 台套本体集群实拍。',
    revisionFocus: '【PPT 独立成页】专注呈现完整的六层融合技术架构及六大业务子系统核心能力，静态一览无遗。',
    revisionOrigin: 'Twinverse4.0 六层总体架构定稿',
  },
  {
    id: 13,
    chapterId: 'scenario',
    chapterLabel: '04 训机实景',
    kicker: '04 / 场景池全景与 56 门分层实训教材',
    title: '同一门场景任务课·三训共用——7大类11子场景与 56 门配套实训教材图谱',
    shortTitle: '56门课程与10本实训教材图谱',
    takeaway: '56门完整课程（14通识+24专业+18场景课）与实训教材开箱即教，实现“训人、训机、产数”同课共用',
    sources: '来源：具身智能机器人实训系列教材（10本代表教材）、场景池全景图（7大类·11子场景→18门场景课）',
    speakerNotes:
      '为解决训练场“有硬件缺教材、高校难以开课”的痛点，我们配套沉淀了 56 门分层课程与系列实训教材。顶部清晰展示了课程结构：14 门通识筑基课 + 24 门专业核心课 + 18 门场景实战课（其中 11 门对应 7 大类 11 个典型工业与城市场景，7 门为全场景共用的数据采集、模型训练、仿真、运控、部署与运维通用步骤课）。下方完整陈列了 3 本通用核心步骤教材与 7 本行业实景实战教材封面，直接挂载至 Twinverse4.0 课程管理引擎，助力重庆高校和实训中心开箱即教。',
    revisionFocus: '10 本真实教材封面以 5×2 原比例完整铺开展示，与 P10 七大场景大类 1 对 1 呼应。',
    revisionOrigin: '56门课程体系 + 10本实训系列教材封面 + 场景池全景',
  },
  {
    id: 14,
    chapterId: 'scenario',
    chapterLabel: '04 训机实景',
    kicker: '04 / 全形态多品牌硬件底座',
    title: '全形态异构本体集群——五大头部厂商协同纳管，精准适配重庆多维实景',
    shortTitle: '全形态异构本体集群图谱',
    takeaway: '覆盖双足人形、轮式双臂、协作机械臂、四足/轮足与UMI/Ego数采套件等全形态本体，跨品牌统一接入不绑定单一硬件厂商',
    sources: '来源：雄安具身智能创训中心多品牌异构本体实物图谱（优必选 / 乐聚 / 智元 / 自变量 / 云深处）',
    speakerNotes:
      '这是雄安旗舰训练场已部署并接入统一底座的全形态异构本体集群，我们在本页集中展示了 10 款主力代表机型：第一排涵盖优必选 Walker S2/C1、乐聚 Roban 2、智元灵犀 X2 四款双足人形，以及优必选 Cruzr Y1 重载轮式双臂；第二排涵盖乐聚 Kuavo 5-W、智元精灵 G2、自变量量子 1 号 Pro 三款轮式双臂数采主力，以及云深处山猫 M20 轮足与绝影 X30 工业级防护四足。每一款都明确标注了对应的重庆“33618”制造产线或山地城市治理适配场景，真正做到开放中立、按需组合。',
    revisionFocus: '10 款精选无水印主力机型实拍以 5×2 原比例完整展示，并附重庆场景适配说明。',
    revisionOrigin: '全形态异构本体图谱 + 10款主力机型精修实拍图',
  },
  {
    id: 15,
    chapterId: 'trusted-data',
    chapterLabel: '05 可信数据',
    kicker: '05 / 训模型与三源成集 · 真实工具链',
    title: '三源成集、虚实融合——三大自研工具链贯通生产，四类版本绑定可复现',
    shortTitle: '三源生产工具链与7态质控闭环',
    takeaway: '融合三源真机与2Sim合成数据，由三大实景工具链承载 Twinverse4.0 与单向7态质控，错误归因反写规则并实现模型回流本体与人才进场双轨反哺',
    sources: '来源：Twinverse4.0 实景工具链（RobotData / RobotME / 仿真平台）、中国信通院《具身智能训练场研究报告（2026）》、2Sim 虚实数据方案',
    speakerNotes:
      '训练场的长期核心资产是高质量具身数据集。我们首创“三源成集”模式，把培训过程、专职数采和垂直产线三源真机数据与2Sim虚实融合数据（虚实匹配度超90%、综合采集成本降低60%）统一汇入三大自研生产平台：左侧 RobotData 负责 HDF5 帧级清洗、三视角同步回放与 38 路 EEF/关节曲线对齐标注；中间 RobotME 负责跨品牌异构本体统一接管与遥操运控；右侧仿真平台负责虚拟产线数据合成与模型真机前预验证。三大工具链统一跑在 Twinverse4.0 底座上，严守单向 7 态流转与“驳回不跳级”铁律，实现四类版本强绑定，并把每一次质检偏差反写为新版任务书与 SOP，推动“模型回流本体 + 持证人才进场”双轨反哺。',
    revisionFocus: '【方案 A 融合】嵌入 RobotData、RobotME、仿真平台三张真实运行界面，贯通 Twinverse4.0 底座、7 态单向质控、四版本绑定与双轨反哺闭环。',
    revisionOrigin: '三大工具链实景图 + 三源成集 + 7态质控与反哺闭环',
  },
  {
    id: 16,
    chapterId: 'trusted-data',
    chapterLabel: '05 可信数据',
    kicker: '05 / 核心底座 · OPC 数据可信平台',
    title: '“采集即加密、平台不见明文”——OPC 具身智能数据可信安全底座',
    shortTitle: 'OPC 数据可信平台与加密能力',
    takeaway: '紧扣雄安已投运 OPC 模数空间 V1.0 能力，以零信任网关 + 一客一 UKey + 受控水印治理 + 用途分开授权，保障客户数据不出域、权属可确证',
    sources: '来源：雄安科学园 OPC 具身智能模数空间服务系统实景、《产品操作手册 V1.0》（国密 SM2/SM3/SM4、国家可信数据空间标准）',
    speakerNotes:
      '这一页聚焦重庆领导和本地央国企最关心的“数据安全与可信”核心能力。左上角是已在雄安科学园投运的 OPC 具身智能模数空间服务系统实景界面，严格对照《产品操作手册 V1.0》构建三层零信任底座：第一，端侧零信任数采网关与一客一 UKey 硬件强绑定，本地录制后即执行 SM4-GCM / SM2 近源加密并经 V2 通道上传，普通环境全程不落明文；第二，云端仅核验密文首片前 256 字节与 SHA-256 摘要，平台运营方不见明文，低清(854×480)与高清授权回看均叠加动态水印，并支持受控接入 RobotData 等自研清洗标注平台，原始密文始终不出域；第三，回看、清洗、标注与基于 LeRobot/PyTorch（ACT / Diffusion Policy）的模型二次开发实行用途分开审批，授权到期立即停读，全链路写入国密审计日志。',
    revisionFocus: '【方案 A 融合】左上嵌入雄安科学园 OPC 实景门户，紧扣《产品操作手册 V1.0》呈现端侧 UKey 加密、密文核验、受控接入自研工具链与用途分开审批闭环。',
    revisionOrigin: '雄安 OPC 实景门户 + 操作手册 V1.0 + 国密合规体系',
  },
  {
    id: 17,
    chapterId: 'chongqing',
    chapterLabel: '06 运营与重庆落地',
    kicker: '06 / 三环自转飞轮与可持续造血体系',
    title: '以人才为底座、以场景为抓手、以产业为出口——三环自转构建可持续造血体系',
    shortTitle: '三环自转飞轮与分层造血体系',
    takeaway: '内环生产、中环能力、外环区域三环互促自转；通过基础认证班、精英研创班与央国企定制班分层造血，叠加场景二开与 OPC 孵化实现高确定性盈利',
    sources: '来源：雄安具身智能实训基地运营方案（三层闭环模型与分层实训产品体系）、年度核心运营指标',
    speakerNotes:
      '政府最关心的核心问题是：训练场建起来以后，能否不靠持续财政输血实现自我造血？这一页把“三层闭环自转飞轮”和“分层商业造血产品”放在一起讲透：左侧是长期运转的底层引擎——内环抓“三训并行·三源成集”生产闭环，中环抓“学用贯通·持证就业”能力闭环，外环抓“赋能33618·产业扩容”区域闭环，三环互促供能；右侧是直接对应的三层造血产品——标准基础班（0.4万/人次）筑牢年1400+人才底座与稳定现金流，精英实战班（2.5-3.2万/人次）联动OPC创新社区留人孵化，专家定制班（2.5-3.2万/人次）直连在渝央国企与链主产线，同步承接每年30+项场景二开与数采订单，真正实现可持续自造血。',
    revisionFocus: '融合原 P17 与 P18：弱化未定型赛事排期，左侧放大重构无重叠“三层闭环自转飞轮”，右侧聚焦三层造血产品与三大硬核年度指标。',
    revisionOrigin: '三层闭环飞轮 + 商业运营自造血分层体系',
  },
  {
    id: 18,
    chapterId: 'chongqing',
    chapterLabel: '06 运营与重庆落地',
    kicker: '06 / 标杆实证与全国产教积淀',
    title: '实战见证——从雄安旗舰场到世界500强产线与300+高校产教协同',
    shortTitle: '标杆案例与产教融合实证',
    takeaway: '一套经过国家级示范区旗舰载体、世界500强灯塔工厂、央国企实景作业与全国300余所院校联合验证的成熟交付能力',
    sources: '来源：央视网报道、雄安数采运营台账（2026/10/15—12/03 实测）、工业灯塔工厂落地案例、全国300+院校产教融合实践',
    speakerNotes:
      '综合来看，我们具备四重经过实战检验的交付背书：第一，雄安旗舰创训中心获央视网专题报道，跑通了从载体、三训、三源到5000小时定版数据集的全链路，两个月实测台均人效由2.05h爬坡至3.65h、合格率达96.7%、月停机由200h压降至155h；第二，在世界500强断路器灯塔工厂（施耐德电气等）落地物料搬运码垛与装配任务；第三，在能源电力巡检操作、3C服务器精密装配等典型工业场景完成真机采集与模型部署；第四，团队及生态伙伴在全国拥有300余所院校AI与智能制造实训基地建设、睿抗机器人大赛等白名单赛事承办及省级产教融合联合体申报的深厚积淀。',
    revisionFocus: '全链路 6 节点验证条 + 4 大真实场景案例实拍卡片升级，并融入雄安数采两个月爬坡实测背书。',
    revisionOrigin: '央视网旗舰报道 + 雄安实测爬坡 + 500强产线 + 4大真实项目案例',
  },
  {
    id: 19,
    chapterId: 'chongqing',
    chapterLabel: '06 运营与重庆落地',
    kicker: '06 / 重庆复制蓝图 · 赋能“33618”集群',
    title: '复制“雄安模式”到重庆——精准锚定重庆“33618”现代制造业集群与三阶段落地路线',
    shortTitle: '重庆“33618”复制蓝图与实施路线',
    takeaway: '雄安标准模块 × 重庆产业特色：90天完成1000㎡创训核心与可信数据底座部署，年内服务本土链主企业并辐射成渝双城经济圈',
    sources: '来源：重庆市“33618”现代制造业集群体系规划、雄安模式标准化复制实施规范（90日快建基线）',
    speakerNotes:
      '重点向各位领导汇报“雄安模式”复制到重庆的具体落地方案。重庆拥有全国领先的“33618”现代制造业集群、西部陆海新通道物流枢纽以及超大城市复杂山地治理场景，是具身智能绝佳的天然大考场。我们将雄安验证成熟的7大场景与“三叉戟”载体精准映射到重庆；实施上按三阶段推进：一期90天内快速部署1000㎡创训核心区与OPC数据可信底座；二期3-12个月联动重庆大学、重邮等本地高校及长安、赛力斯等链主企业，年培1400+人才并加速OPC团队落地；三期2-3年实现“雄安—重庆”南北双核标准与可信数据互联，助力重庆抢占国家具身智能产业制高点。',
    revisionFocus: '雄安→重庆 5 维产业映射表 + 三阶段渐进实施路线全部静态高对比度呈现。',
    revisionOrigin: '重庆“33618”产业映射 + 90日快建基线',
  },
  {
    id: 20,
    chapterId: 'chongqing',
    chapterLabel: '06 运营与重庆落地',
    kicker: '06 / 合作倡议与近期推进建议',
    title: '共建国家具身智能训练场“雄安—重庆”双核示范，携手开启新质生产力新篇章',
    shortTitle: '合作倡议与三步启动建议',
    takeaway: '恳请重庆市及园区领导支持启动载体选址、场景清单对接与产教联盟筹建三项先行工作，加速雄安成熟范式在渝落地生根',
    sources: '汇报完毕 · 敬请各位领导批评指正 ｜ 2026年12月',
    speakerNotes:
      '各位领导，具身智能正处在国家战略布局与产业爆发的历史窗口期。雄安已经跑通了“0到1”的样板，重庆拥有最肥沃的制造业与超大城市“1到N”应用土壤。为推动项目尽快在渝落地见效，我们建议近期先行启动三项工作：第一，共同敲定1000㎡标准创训核心区载体选址与“三叉戟”空间规划；第二，由经信、园区牵头对接首批3-5家重庆链主企业与在渝央国企，固化首批本土实景任务书；第三，联合重庆重点高校与行业学会筹建“成渝具身智能产教融合与OPC创新联盟”。汇报完毕，恳请各位领导指导！',
    revisionFocus: 'Digitwin 品牌光晕双城收官页（20/20），三步启动建议简洁有力，便于领导现场拍板。',
    revisionOrigin: '全案收官升华 + Digitwin 品牌收尾规范',
  },
];

export interface ConfirmedScenario {
  id: string;
  code: string;
  category: string;
  subCountLabel: string;
  benchmark: string;
  sceneImg: string;
  subScenarios: { title: string; spec: string }[];
  hardware: string;
  roles: string;
  enterpriseCoBuild: string;
  universityMapping: string;
  chongqingMapping: string;
}

export const CONFIRMED_SCENARIOS: ConfirmedScenario[] = [
  {
    id: 'manufacturing',
    code: '01',
    category: '智能制造（制造/物流搬运）',
    subCountLabel: '3子场景 · 序号09–11',
    benchmark: '施耐德电气（创新中心）· 中国一汽',
    sceneImg: '/assets/aistudio/cover-09_15015b3b.jpg',
    subScenarios: [
      { title: '09 物料搬运与产线上下料', spec: '料箱/纸箱/机加件0–1.8m全空间取放，±20mm自主纠偏与MES直连' },
      { title: '10 精密装配与质量检测送料', spec: '亚毫米拧螺丝/插接、六维力控超限即停、质量检测送料与通电2C测试' },
      { title: '11 料箱拆垛与码垛', spec: '混SKU/歪斜纠偏、4×5层间错缝稳态码垛、直连WMS回写库存' },
    ],
    hardware: '优必选 Cruzr Y1 / Walker S2 · 乐聚 KUAVO 5/5-W · 智元 精灵G1',
    roles: '产线操作工（转岗督导）· 装配/测试/MES系统集成工程师 · 现场FAE',
    enterpriseCoBuild: '灯塔产线直导真工装 → 定力控/MES能力标准 → 链主工厂订单直招',
    universityMapping: '北科大/北交大联合攻关力控装配与视觉纠偏 → 施耐德/一汽横向课题与录用',
    chongqingMapping: '锚定重庆“33618”智能网联汽车、3C笔电与高端装备离散产线',
  },
  {
    id: 'city-service',
    code: '02',
    category: '城市服务',
    subCountLabel: '3子场景 · 序号02–04',
    benchmark: '雄安管廊公司 · 消防学院 · 雄安园林',
    sceneImg: '/assets/aistudio/cover-04_d9cfbae8.jpg',
    subScenarios: [
      { title: '02 管廊运维（雄安管廊公司）', spec: 'IP67全地形越障、开关电柜门、渗水裂缝与气体探测' },
      { title: '03 城市应急（消防学院）', spec: '耐高温抗毒烟侦检、断网弱光建图、持续负载≥20kg转运' },
      { title: '04 公园巡检（雄安园林）', spec: '无GNSS林地SLAM巡检、火险上报（含商超零售拓展模块）' },
    ],
    hardware: '云深处 绝影X30 + 睿尔曼RM75-B · 乐聚 KUAVO 5-W / 山猫M20S',
    roles: '管廊/园林运维员 · 消防远程操作员 · SLAM/四足运控工程师',
    enterpriseCoBuild: '市政/消防/园林联合建真景 → 实操定级认证 → 城市运维体系定向吸纳',
    universityMapping: '北林大/北交大/地大联合攻关无GNSS建图与越障 → 雄安城服课题与就业',
    chongqingMapping: '契合重庆8D山地管廊隧道、高层消防与两江四岸生态治理',
  },
  {
    id: 'power',
    code: '03',
    category: '能源电力',
    subCountLabel: '1子场景 · 序号06',
    benchmark: '中国华能（数字研究院）',
    sceneImg: '/assets/aistudio/cover-05_9e34bd34.jpg',
    subScenarios: [
      { title: '06 发电站巡检 · 风机检测 · 储能运维', spec: '高压柜温升异响检测、SF₆表计判读、风机检测与储能电站协同运维' },
    ],
    hardware: '云深处 绝影X30 + RM75-B · 优必选 Walker S2 · 智元 远征A2',
    roles: '电力/变电运维员 · 巡检机器人运维与运动控制算法工程师',
    enterpriseCoBuild: '华能联合导真配电与储能工况 → 定安全规程课 → 能源央企定向输送',
    universityMapping: '北科大/中国地大联合攻关电力巡检与储能操作 → 华能横向课题与就业',
    chongqingMapping: '服务成渝特高压电网、水电/储能场站及配电台区运维',
  },
  {
    id: 'petro',
    code: '04',
    category: '石油石化',
    subCountLabel: '1子场景 · 序号07',
    benchmark: '中国石油 · 昆仑数智（雄安）',
    sceneImg: '/assets/aistudio/cover-07_12d23bf0.jpg',
    subScenarios: [
      { title: '07 巡检运维 · 阀门柜体操作 · 加油站', spec: '跑冒滴漏与气体告警、防爆阀门/柜体操作及加油站无人作业验证' },
    ],
    hardware: '云深处 绝影X30（防爆版）+ RM75-B · 智元 远征A2-W',
    roles: '石化巡检工（转岗遥操）· 工艺安全与防爆机器人运维工程师',
    enterpriseCoBuild: '昆仑数智共建防爆阀门工位 → 定高危遥操标准 → 石化园区巡检岗直通',
    universityMapping: '中国地大（北京）联合攻关防爆巡检与阀门操作 → 中石油昆仑数智课题直通',
    chongqingMapping: '适配川渝天然气化工与长寿经开区先进材料化工园区',
  },
  {
    id: 'confined-space',
    code: '05',
    category: '装配特种制造（有限空间）',
    subCountLabel: '1子场景 · 序号08',
    benchmark: '中远重工（特种制造）',
    sceneImg: '/assets/aistudio/cover-08_5e54c8c2.jpg',
    subScenarios: [
      { title: '08 船舶分段/受限空间特种制造', spec: '侧身入狭窄舱格、腰腿臂协同立焊/仰焊与重工特种装配作业' },
    ],
    hardware: '乐聚 KUAVO 5（双足）· 移动底盘+人形上身 · 绝影X30+4臂',
    roles: '船舶焊工（替代高危）· 焊接机器人操作与传感器标定工程师',
    enterpriseCoBuild: '中远重工共建50㎡特种舱格工位 → 工艺师带教标定 → 高危替代转岗',
    universityMapping: '北科大重工与机器人教研组联合攻关受限舱格立焊 → 中远重工研发与录用',
    chongqingMapping: '适配重庆高端装备及长江内河船舶密闭舱室特种加工',
  },
  {
    id: 'logistics',
    code: '06',
    category: '物流快递',
    subCountLabel: '1子场景 · 序号05',
    benchmark: '雄安邮政',
    sceneImg: '/assets/aistudio/cover-06_364899d6.jpg',
    subScenarios: [
      { title: '05 分拣 · 搬运 · 最后一公里配送', spec: '软袋/纸箱混流无序分拣、园区无人搬运与最后一公里末端配送' },
    ],
    hardware: '自变量 量子1号Pro · 优必选 Cruzr Y1 · 智元 精灵G1',
    roles: '分拣/搬运工（转岗督导）· 机器人调试与系统集成工程师',
    enterpriseCoBuild: '雄安邮政导入真实分拣与配送工况 → 训人机协同 → 物流枢纽直聘',
    universityMapping: '北交大智慧物流与AI教研组联合攻关柔性分拣 → 雄安邮政研发与就业',
    chongqingMapping: '赋能西部陆海新通道物流枢纽与保税港区智能分拨',
  },
  {
    id: 'welcome-guide',
    code: '07',
    category: '迎宾导览',
    subCountLabel: '1子场景 · 序号01',
    benchmark: '雄安科创展厅与园区示范馆',
    sceneImg: '/assets/aistudio/cover-10_7b49dcee.jpg',
    subScenarios: [
      { title: '01 展厅迎宾讲解与智能导览', spec: '人脸/语音唤醒、中英双语引领、大模型问答、多机群控与热插拔≥1.5h' },
    ],
    hardware: '优必选 Walker S2 · 备选 智元 远征A2 / 乐聚 KUAVO 5',
    roles: '展厅讲解员（转岗督导）· 交互脚本与具身智能应用工程师',
    enterpriseCoBuild: '园区展馆共建交互场景 → 训群控与脚本开发 → 政企展厅运维上岗',
    universityMapping: '四校AI学院联合攻关多模态大模型交互与群控 → 示范场景验证与实训',
    chongqingMapping: '服务重庆政务科创展厅、招商中心与产业园区示范接待',
  },
];

export interface CadZone {
  id: string;
  code: string;
  name: string;
  areaType: '实景落地测训区' | '基础能力实训区';
  devices: string;
  stations: string[];
  description: string;
  xPercent: number;
  yPercent: number;
  wPercent: number;
  hPercent: number;
}

export const CAD_ZONES: CadZone[] = [
  {
    id: 'zone-c',
    code: 'C区',
    name: '石油石化 + H消防应急',
    areaType: '实景落地测训区',
    devices: '服务器 S2 (1台 · 模型训练主服 · RTX5090)',
    stations: ['S2'],
    description: '对接昆仑数智与消防学院，部署石化阀门柜体、加油机及消防侦检实景设施。',
    xPercent: 2,
    yPercent: 14,
    wPercent: 19,
    hPercent: 28,
  },
  {
    id: 'zone-b',
    code: 'B区',
    name: '特种加工实景',
    areaType: '实景落地测训区',
    devices: '服务器 S1 (1台 · 数据云台主服 · RTX5090)',
    stations: ['S1'],
    description: '对接中远重工受限空间与船舶特种制造工艺，承担高难度工业实操测训。',
    xPercent: 21.5,
    yPercent: 14,
    wPercent: 10.5,
    hPercent: 28,
  },
  {
    id: 'zone-a',
    code: 'A区',
    name: '制造 + 装配 + 拆码垛',
    areaType: '实景落地测训区',
    devices: '仿真推理机 T01/T14/T15/T16 (4台)',
    stations: ['T01', 'T14', 'T15', 'T16'],
    description: '对接施耐德电气与中国一汽，覆盖产线上下料(T01)、拆码垛(T14)及精密装配(T15/T16)。',
    xPercent: 32.5,
    yPercent: 14,
    wPercent: 16.5,
    hPercent: 28,
  },
  {
    id: 'zone-f',
    code: 'F区',
    name: '管廊巡检 + 多地形道路',
    areaType: '实景落地测训区',
    devices: '机动仿真推理机 T17/T18 (2台)',
    stations: ['T17', 'T18'],
    description: '对接雄安管廊公司与雄安园林，模拟地下综合管廊与沙土/坡道/台阶等多地形巡检。',
    xPercent: 13.5,
    yPercent: 56,
    wPercent: 15,
    hPercent: 31,
  },
  {
    id: 'zone-e',
    code: 'E区',
    name: '能源电力实景',
    areaType: '实景落地测训区',
    devices: '仿真推理机 T19 (1台)',
    stations: ['T19'],
    description: '对接中国华能，配置真实配电柜体工位，支撑发电站与储能电站巡检操作训练。',
    xPercent: 29,
    yPercent: 56,
    wPercent: 6.5,
    hPercent: 31,
  },
  {
    id: 'zone-d',
    code: 'D区',
    name: '物流分拣实景',
    areaType: '实景落地测训区',
    devices: '仿真推理机 T20 (1台)',
    stations: ['T20'],
    description: '对接雄安邮政，复现输送线分拣与料箱搬运实景，服务智慧物流任务实训。',
    xPercent: 36.8,
    yPercent: 56,
    wPercent: 13.5,
    hPercent: 31,
  },
  {
    id: 'zone-supermarket',
    code: '超市+左6间',
    name: '机器人超市 & UMI/Ego采集',
    areaType: '基础能力实训区',
    devices: 'UMI / Ego 轻量化无电脑采集工位',
    stations: ['机器人超市', 'UMI/Ego'],
    description: '集中展示与调配多形态本体，左侧6间开展UMI与第一视角Ego低成本高频数采。',
    xPercent: 49.5,
    yPercent: 14,
    wPercent: 32,
    hPercent: 28,
  },
  {
    id: 'zone-collect',
    code: '异构右3间',
    name: '异构本体操作与数采区',
    areaType: '基础能力实训区',
    devices: 'W1/W2运维 + D1–D3标注清洗 + T03 (6台)',
    stations: ['W1', 'W2', 'D1', 'D2', 'D3', 'T03'],
    description: '每台机械臂必配1台专属工作站，实现真机遥操作采集、实时标注与脏数据清洗闭环。',
    xPercent: 82,
    yPercent: 14,
    wPercent: 15,
    hPercent: 28,
  },
  {
    id: 'zone-ops',
    code: '运维区',
    name: '设备运维与拆装实训区',
    areaType: '基础能力实训区',
    devices: '仿真推理机 T02 (1台)',
    stations: ['T02'],
    description: '承担手臂运维、底盘运维、端侧算力排查及机械结构故障虚拟拆装考核。',
    xPercent: 50.8,
    yPercent: 53,
    wPercent: 13.5,
    hPercent: 34,
  },
  {
    id: 'zone-deploy',
    code: '部署区',
    name: '模型烧写与真机部署区',
    areaType: '基础能力实训区',
    devices: '仿真推理机 T05–T13 (9台 · 3组×3工位)',
    stations: ['T05', 'T06', 'T07', 'T08', 'T09', 'T10', 'T11', 'T12', 'T13'],
    description: '3组模块化协作工位，完成大脑/小脑模型烧写、ROS部署及真机联调验收。',
    xPercent: 70.5,
    yPercent: 50,
    wPercent: 20.5,
    hPercent: 38,
  },
  {
    id: 'zone-welcome',
    code: '迎宾区',
    name: '迎宾导览与讲解区',
    areaType: '基础能力实训区',
    devices: '仿真推理机 T04 (1台)',
    stations: ['T04'],
    description: '承接领导视察、政企接待与展厅具身智能机器人导览交互演示。',
    xPercent: 91.5,
    yPercent: 50,
    wPercent: 5.5,
    hPercent: 38,
  },
];

export const TREND_DATA = [
  { date: '10/15', efficiency: 2.05, accuracy: 86.2, downtime: 18 },
  { date: '10/19', efficiency: 2.85, accuracy: 91.0, downtime: 14 },
  { date: '10/22', efficiency: 2.52, accuracy: 92.4, downtime: 4 },
  { date: '10/26', efficiency: 2.75, accuracy: 93.8, downtime: 2 },
  { date: '10/29', efficiency: 2.98, accuracy: 94.1, downtime: 16 },
  { date: '11/03', efficiency: 2.72, accuracy: 95.0, downtime: 3 },
  { date: '11/07', efficiency: 3.15, accuracy: 95.3, downtime: 2 },
  { date: '11/11', efficiency: 2.84, accuracy: 95.6, downtime: 9 },
  { date: '11/16', efficiency: 2.96, accuracy: 96.1, downtime: 2 },
  { date: '11/21', efficiency: 3.12, accuracy: 96.0, downtime: 3 },
  { date: '11/26', efficiency: 3.36, accuracy: 96.4, downtime: 2 },
  { date: '12/02', efficiency: 3.22, accuracy: 96.7, downtime: 1 },
  { date: '12/03', efficiency: 3.65, accuracy: 96.7, downtime: 2 },
];

export const MONTHLY_UTILIZATION = [
  { month: '1月', track: '初级认证班', seats: '90人/班', util: 75, tier: 'basic' },
  { month: '2月', track: '初级认证+OPC1', seats: '90人/班', util: 45, tier: 'basic' },
  { month: '3月', track: '初级认证+校企', seats: '90人/班', util: 75, tier: 'basic' },
  { month: '4月', track: '初级认证+OPC2', seats: '90人/班', util: 75, tier: 'basic' },
  { month: '5月', track: '认证+央企定制', seats: '90人/班', util: 75, tier: 'basic' },
  { month: '6月', track: '专家班·央企就业', seats: '26人/班', util: 60, tier: 'expert' },
  { month: '7月', track: '专家班·央企就业', seats: '26人/班', util: 60, tier: 'expert' },
  { month: '8月', track: '暑期校企实训', seats: '90人/班', util: 100, tier: 'basic' },
  { month: '9月', track: '具身智能挑战赛', seats: '100+团队', util: 85, tier: 'elite' },
  { month: '10月', track: 'OPC创新大赛', seats: '精英赛队', util: 75, tier: 'elite' },
  { month: '11月', track: '专家班·央企定制', seats: '26人/班', util: 65, tier: 'expert' },
  { month: '12月', track: '定制班+订单签约', seats: '26人/班', util: 65, tier: 'expert' },
];

export const REVISION_PILLARS = [
  {
    index: '01',
    title: '全面引入 Digitwin 企业视觉识别规范（A3.Color 精准色值）',
    before: 'v1.0 采用常规政务深蓝与砖橙配色，尚未与 Digitwin 品牌视觉规范统一。',
    after: '严格按照 A3.Color 企业色彩规范重构全案色彩：科技蓝 #0030FF 为主识别色、能量橙 #FF5A00 为点睛强调色、技术深蓝 #251B63 为深色稳重基座、过渡紫 #6832FF 构筑蓝橙渐变主视觉。',
  },
  {
    index: '02',
    title: 'PPT 16:9 静态可读性重构：彻底展开网页标签与隐藏视图（精炼 20 页）',
    before: '网页版中教材图谱、异构本体实拍、培养方案、7大场景详情与6类工位均藏在 Tab 或点击面板中，转成 PPT 后无法翻看。',
    after: '精炼重构为 20 页独立自洽的 16:9 汇报页：涵盖 P09（L1–L6/三类培养班/1+1模式）、P11（施耐德真产线任务书样板解剖）、P13（56门课与教材图谱）、P14（异构本体实拍图谱）、P15/P16（四大实景平台与 OPC 可信底座）及 P17（三环飞轮与造血体系），全案静态直读。',
  },
  {
    index: '03',
    title: '战略高度与商业闭环：雄安“三叉戟”复制到重庆“33618”产业集群',
    before: '原单点底座介绍对政府最关注的“如何自造血、如何以才引产”表达偏弱。',
    after: '确立“雄安示范 × 重庆复制 → 辐射成渝 → 服务国家具身智能战略”双核格局，清晰跑通“育人→留人OPC创业→服务央国企→反向聚产”与“1+1”轻资产辐射模式。',
  },
  {
    index: '04',
    title: 'OPC 数据可信平台严守边界：重国密加密与受控加工，不谈交易佣金',
    before: '易与传统数据交易所概念混淆，缺乏对产线“怕泄密”顾虑的硬件级回应。',
    after: 'P16 聚焦 30 台零信任数采网关 SM4 近源加密、一客一 UKey（平台不见明文）、TEE 受控清洗标注与 SM3 全链路审计，精准消除央国企顾虑。',
  },
  {
    index: '05',
    title: '场景总表校准（7大类11子场景）+ 施耐德真实产线任务书解剖 + 最新实测 CAD 布局',
    before: '旧版场景与教材口径不一致且缺少工业级工艺深度。',
    after: '依据《具身智能实训场景总表》校准 P10（7大类11子场景+7张零重复工程场景图），并新增 P11 用灯塔工厂实拍深拆施耐德低压电气产线“上料→组装→4×5码垛”三工站任务书。',
  },
];
