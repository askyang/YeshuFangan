import React, { useState } from 'react';
import {
  CheckCircle2,
  Database,
  MapPin,
  Shield,
  Wrench,
} from 'lucide-react';
import { CAD_ZONES } from '../../data/deckData';
import { useDeckEdition } from '../../context/DeckEditionContext';

export const Slide04FlagshipBaseline: React.FC = () => {
  const { isXionganExec, isUniversity } = useDeckEdition();
  const pipeline = [
    {
      step: '01',
      name: '数采标注',
      brief: '多视角遥操 · 四编号质检',
      output: isXionganExec ? '5000h · 96.7%合格' : '定版 5000h · 合格 96.7%',
    },
    {
      step: '02',
      name: '模型训练',
      brief: 'ACT / Diffusion / VLA',
      output: isXionganExec ? 'GPU 算力池化调度' : '统一 GPU 算力池化调度',
    },
    {
      step: '03',
      name: '仿真验证',
      brief: isXionganExec ? '2Sim 虚实前置评估' : '2Sim 虚实融合前置评估',
      output: isXionganExec ? '高并发低成本闭环' : '低成本高并发闭环测试',
    },
    {
      step: '04',
      name: '真机部署',
      brief: '跨本体下发 · 安全联锁',
      output: isXionganExec ? '多品牌异构本体适配' : '48 台套异构本体适配',
    },
    {
      step: '05',
      name: '综合运维',
      brief: '三维拆装 · 排障保养',
      output: '故障停机 -22.5%',
    },
  ];

  return (
    <div className="h-full flex flex-col justify-between gap-3 relative">
      {/* Top Section (8:4 natural 16:9 photo ratio split) */}
      <div className="grid grid-cols-12 gap-3 items-stretch shrink-0">
        {/* Left 8 cols: 2 Flagship Real Photos locked to native 16:9 ratio */}
        <div className="col-span-8 grid grid-cols-2 gap-3">
          <div className="flex flex-col rounded-md overflow-hidden border border-[#E2E8F6] bg-white">
            <div className="w-full aspect-[16/9] overflow-hidden bg-[#F7F9FE]">
              <img
                src="/assets/aistudio/xiongan_base_exterior.jpg"
                alt="雄安人工智能实训基地实景"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <div
              className={`shrink-0 bg-[#F2F6FF] border-t border-[#E2E8F6] text-[#141D40] px-3 py-1.5 flex items-center justify-between font-bold ${
                isXionganExec ? 'text-[13.5px]' : 'text-[11.5px]'
              }`}
            >
              <span>雄安人工智能实训基地实景</span>
              <span className={`${isXionganExec ? 'text-[12px]' : 'text-[10px]'} font-mono-num font-bold text-[#2B50D8]`}>
                7万㎡总载体
              </span>
            </div>
          </div>

          <div className="flex flex-col rounded-md overflow-hidden border border-[#E2E8F6] bg-white">
            <div className="w-full aspect-[16/9] overflow-hidden bg-[#F7F9FE]">
              <img
                src="/assets/aistudio/xiongan_center_interior.jpg"
                alt="机器人创训中心实训现场"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <div
              className={`shrink-0 bg-[#F2F6FF] border-t border-[#E2E8F6] text-[#141D40] px-3 py-1.5 flex items-center justify-between font-bold ${
                isXionganExec ? 'text-[13.5px]' : 'text-[11.5px]'
              }`}
            >
              <span>机器人创训中心实训现场</span>
              <span className={`${isXionganExec ? 'text-[12px]' : 'text-[10px]'} font-mono-num font-bold text-[#E66F33]`}>
                1000㎡核心
              </span>
            </div>
          </div>
        </div>

        {/* Right 4 cols: Unified Compact Scale (2x2) + Verified Operations Strip */}
        <div className="col-span-4 flex flex-col justify-between gap-2">
          <div className="grid grid-cols-2 grid-rows-2 gap-1.5 flex-1">
            <div className="bg-white border border-[#E2E8F6] rounded-md px-3 py-1.5 flex flex-col justify-center">
              <div className="flex items-baseline justify-between gap-1">
                <span
                  className={`${
                    isXionganExec ? 'text-[23px] xl:text-[25px]' : 'text-[19px] xl:text-[21px]'
                  } font-extrabold font-mono-num text-[#2B50D8] leading-none`}
                >
                  7万㎡
                </span>
                <span className={`${isXionganExec ? 'text-[11px]' : 'text-[9.5px]'} font-bold text-[#E66F33]`}>
                  1000㎡核心
                </span>
              </div>
              <div className={`${isXionganExec ? 'text-[12.5px]' : 'text-[10.5px]'} text-slate-600 mt-1 font-semibold truncate`}>
                总建面 · 已投运
              </div>
            </div>

            <div className="bg-white border border-[#E2E8F6] rounded-md px-3 py-1.5 flex flex-col justify-center">
              <div className="flex items-baseline justify-between gap-1">
                <span
                  className={`${
                    isXionganExec ? 'text-[23px] xl:text-[25px]' : 'text-[19px] xl:text-[21px]'
                  } font-extrabold font-mono-num text-[#141D40] leading-none`}
                >
                  25间+1
                </span>
                <span className={`${isXionganExec ? 'text-[11px]' : 'text-[9.5px]'} text-slate-500 font-medium`}>
                  楼上+楼下
                </span>
              </div>
              <div className={`${isXionganExec ? 'text-[12.5px]' : 'text-[10.5px]'} text-slate-600 mt-1 font-semibold truncate`}>
                实训室 + 创训中心
              </div>
            </div>

            <div className="bg-white border border-[#E2E8F6] rounded-md px-3 py-1.5 flex flex-col justify-center">
              <div className="flex items-baseline justify-between gap-1">
                <span
                  className={`${
                    isXionganExec ? 'text-[23px] xl:text-[25px]' : 'text-[19px] xl:text-[21px]'
                  } font-extrabold font-mono-num text-[#2B50D8] leading-none`}
                >
                  18+
                </span>
                <span className={`${isXionganExec ? 'text-[11px]' : 'text-[9.5px]'} font-bold text-[#E66F33]`}>
                  7大行业
                </span>
              </div>
              <div className={`${isXionganExec ? 'text-[12.5px]' : 'text-[10.5px]'} text-slate-600 mt-1 font-semibold truncate`}>
                工业与城市场景
              </div>
            </div>

            <div className="bg-white border border-[#E2E8F6] rounded-md px-3 py-1.5 flex flex-col justify-center">
              <div className="flex items-baseline justify-between gap-1">
                <span
                  className={`${
                    isXionganExec ? 'text-[23px] xl:text-[25px]' : 'text-[19px] xl:text-[21px]'
                  } font-extrabold font-mono-num text-[#141D40] leading-none`}
                >
                  2000+
                </span>
                <span className={`${isXionganExec ? 'text-[11px]' : 'text-[9.5px]'} font-bold text-[#E66F33]`}>
                  36期 · 央视
                </span>
              </div>
              <div className={`${isXionganExec ? 'text-[12.5px]' : 'text-[10.5px]'} text-slate-600 mt-1 font-semibold truncate`}>
                累计培训人次
              </div>
            </div>
          </div>

          {/* Lower: Operational Verification Strip */}
          <div className="shrink-0 bg-[#F2F6FF] border border-[#D4E0FA] text-[#141D40] rounded-md px-2.5 py-2">
            <div className="flex items-center justify-between pb-1 mb-1.5 border-b border-[#DCE5FA]">
              <span className={`${isXionganExec ? 'text-[12px]' : 'text-[10.5px]'} font-bold text-[#141D40]`}>
                数采运营实测（可核验）
              </span>
              <span className={`${isXionganExec ? 'text-[11px]' : 'text-[9.5px]'} font-mono-num text-[#E66F33] font-bold`}>
                两月爬坡实测
              </span>
            </div>
            <div className="grid grid-cols-4 gap-1.5 text-center">
              {[
                { val: '3.2h', sub: '2.05→3.65h', label: '台均日采', cls: 'text-[#E66F33]' },
                { val: '96.7%', sub: '86.2→96.7%', label: '质检合格', cls: 'text-[#2B50D8]' },
                { val: '5000h', sub: '25%抽检锁版', label: '定版数据', cls: 'text-[#141D40]' },
                { val: '-22.5%', sub: '200→155h', label: '停机压降', cls: 'text-[#0E9F6E]' },
              ].map((m) => (
                <div key={m.label} className="bg-white border border-[#E2E8F6] rounded py-1.5 px-0.5">
                  <div
                    className={`${
                      isXionganExec ? 'text-[15.5px]' : 'text-[13px]'
                    } font-extrabold font-mono-num ${m.cls} leading-tight`}
                  >
                    {m.val}
                  </div>
                  {!isXionganExec && (
                    <div className="text-[8.5px] font-mono-num text-slate-600 mt-0.5 leading-none">{m.sub}</div>
                  )}
                  <div className={`${isXionganExec ? 'text-[11px] font-semibold text-slate-600 mt-1' : 'text-[8.5px] text-slate-500 mt-0.5'}`}>
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section (Full 12 Columns): 5-Step Arrow Pipeline */}
      <div className="flex-1 min-h-0 bg-[#F7F9FE] border border-[#E2E8F6] rounded-lg px-4 py-3 flex flex-col justify-between">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-4 bg-digitwin-gradient inline-block shrink-0 rounded-full" />
            <span className={`${isXionganExec ? 'text-[15.5px]' : 'text-[13px]'} font-bold text-[#141D40]`}>
              统一跨本体软件底座：一个底座支撑教、训、考全链路
            </span>
          </div>

          <span
            className={`${
              isXionganExec ? 'text-[12px]' : 'text-[10.5px]'
            } font-bold text-[#2B50D8] bg-white border border-[#DCE5FA] px-2.5 py-0.5 rounded`}
          >
            端到端 5 步标准工程流水线
          </span>
        </div>

        <div className="flex items-center justify-between gap-2 flex-1 my-2">
          {pipeline.map((p, idx) => (
            <React.Fragment key={p.step}>
              <div className="flex-1 h-full py-2.5 px-3 rounded-lg border-2 border-[#3559E0]/65 bg-white flex flex-col items-center justify-between text-center">
                <span className={`${isXionganExec ? 'text-[12px]' : 'text-[10px]'} font-mono-num font-extrabold text-[#E66F33]`}>
                  STEP {p.step}
                </span>
                <div>
                  <div
                    className={`${
                      isXionganExec ? 'text-[18px] xl:text-[19px]' : 'text-[15px] xl:text-[16px]'
                    } font-extrabold text-[#141D40] tracking-tight whitespace-nowrap`}
                  >
                    {p.name}
                  </div>
                  <div className={`${isXionganExec ? 'text-[12.5px] font-medium' : 'text-[10.5px]'} text-slate-600 mt-1 whitespace-nowrap`}>
                    {p.brief}
                  </div>
                </div>
                <div
                  className={`w-full mt-1.5 pt-1.5 border-t border-[#E6ECFA] ${
                    isXionganExec ? 'text-[12px]' : 'text-[10px]'
                  } font-bold font-mono-num text-[#2B50D8] whitespace-nowrap`}
                >
                  {p.output}
                </div>
              </div>

              {idx < pipeline.length - 1 && (
                <svg
                  viewBox="0 0 28 16"
                  className="w-6 h-4 shrink-0 text-[#3559E0]/80"
                  aria-hidden="true"
                >
                  <line x1="1" y1="8" x2="19" y2="8" stroke="currentColor" strokeWidth="2.6" />
                  <polygon points="17,2.5 27,8 17,13.5" fill="currentColor" />
                </svg>
              )}
            </React.Fragment>
          ))}
        </div>

        <div className={`flex items-center justify-between ${isXionganExec ? 'text-[12.5px]' : 'text-[11px]'} text-slate-600 pt-1.5 border-t border-[#E2E8F6]`}>
          <span>
            <strong className="text-[#141D40]">全链路打通：</strong>
            多视角数采 → GPU 训练 → 2Sim 评估 → 真机下发 → DTStudio 三维运维
          </span>
          <span className="font-mono-num font-bold text-[#2B50D8] shrink-0">
            {isUniversity
              ? '已全面建成投运 · 四校零重资产自建即可拎包共享'
              : '开放中立 · 多品牌异构本体统一适配'}
          </span>
        </div>
      </div>
    </div>
  );
};

export const Slide05CadLayout: React.FC = () => {
  const { isXiongan, isXionganExec, isUniversity } = useDeckEdition();
  const [selectedZoneId, setSelectedZoneId] = useState<string | null>(null);
  const [imgError, setImgError] = useState<boolean>(false);

  const scenarioZones = CAD_ZONES.filter((z) => z.areaType === '实景落地测训区');
  const baseZones = CAD_ZONES.filter((z) => z.areaType === '基础能力实训区');

  const universityHardwareRows = [
    {
      type: '旗舰服务器',
      codes: 'S1–S2',
      qty: '2 台',
      spec: 'i9 · 64GB 内存 · RTX 5090',
      area: 'B特种 / C石化消防',
      usage: '运营管理主服 + VLA 大模型本地训练平台',
      badgeCls: 'bg-[#323D7A] text-white',
    },
    {
      type: '仿真推理机',
      codes: 'T01–T20',
      qty: '20 台',
      spec: 'i7 24核32线程 · 64G · 32G显存',
      area: '部署9 + 场景8 + 采/运/迎3',
      usage: '9工位模型烧写与真机联调、仿真推理及产线实训',
      badgeCls: 'bg-[#3559E0] text-white',
    },
    {
      type: '数采标注清洗',
      codes: 'D1–D3',
      qty: '3 台',
      spec: 'i7 20核28线程 · 32G · 24G显存',
      area: '异构本体操作实训区',
      usage: '机械臂多视角真机数据采集、帧级标注与清洗',
      badgeCls: 'bg-[#E66F33] text-white',
    },
    {
      type: '运维保障机',
      codes: 'W1–W2',
      qty: '2 台',
      spec: 'i7 20核28线程 · 32G · 24G显存',
      area: '异构本体操作实训区',
      usage: '本体数据采集标注清洗及多机集群运维保障',
      badgeCls: 'bg-[#7862E8] text-white',
    },
  ];

  return (
    <div className="h-full flex flex-col justify-between gap-2.5">
      {/* Top Static Summary & Hardware Inventory Bar */}
      <div className="shrink-0 flex items-center justify-between gap-3 bg-[#F7F9FE] border border-[#E2E8F6] rounded px-3.5 py-1.5">
        {isUniversity ? (
          <>
            <div className="flex items-center gap-2.5 text-[11.5px] font-bold text-[#262E5C]">
              <span className="px-2 py-0.5 rounded bg-[#323D7A] text-white text-[10px] font-mono-num">
                共 27 台 · 均可移动
              </span>
              <span>教学区 17 台 ＋ 场景区 10 台</span>
            </div>
            <div className="flex items-center gap-3 text-[11px] text-slate-700 font-mono-num">
              <span>
                <strong className="text-[#262E5C]">RTX 5090</strong> 主服 ×2
              </span>
              <span>
                <strong className="text-[#3559E0]">32G显存</strong> 仿真推理 ×20
              </span>
              <span>
                <strong className="text-[#E66F33]">24G显存</strong> 数采/运维 ×5
              </span>
              <span className="px-2 py-0.5 rounded bg-[#EEF3FE] border border-[#C6D6FB] font-bold text-[#3559E0]">
                824GB 本地总显存池
              </span>
            </div>
          </>
        ) : (
          <>
            <div className={`flex items-center gap-3 font-bold text-[#141D40] ${isXionganExec ? 'text-[13.5px]' : 'text-[11.5px]'}`}>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-xs bg-[#2B50D8] inline-block" />
                左区 · 实景测训（6区 · 10台）
              </span>
              <span className="text-slate-300">|</span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-xs bg-[#7862E8] inline-block" />
                右区 · 基础实训（5区 · 17台）
              </span>
            </div>

            <div className={`flex items-center gap-3.5 text-slate-700 font-mono-num ${isXionganExec ? 'text-[13px] font-semibold' : 'text-[11px]'}`}>
              <span>
                <strong className="text-[#2B50D8]">T01–20</strong> 仿真(20)
              </span>
              <span>
                <strong className="text-[#E66F33]">D1–3</strong> 数采(3)
              </span>
              <span>
                <strong className="text-[#141D40]">S1–2</strong> RTX5090(2)
              </span>
              <span>
                <strong className="text-[#7862E8]">W1–2</strong> 运维(2)
              </span>
            </div>
          </>
        )}
      </div>

      {/* Upper Full-Width Panoramic CAD Blueprint on Crisp Pure-White Background */}
      <div className="shrink-0 relative bg-white rounded-md border border-[#DCE5FA] shadow-2xs px-2.5 py-2 flex flex-col">
        <div className={`relative w-full ${isXionganExec ? 'h-[224px]' : 'h-[218px]'} bg-white overflow-hidden flex items-center justify-center`}>
          {!imgError ? (
            <img
              src="/assets/aistudio/___________adac8ffe.png"
              alt="1000㎡具身智能创训中心最新CAD现场平面规划图"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-contain select-none"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center text-slate-500 text-xs p-6">
              <MapPin className="w-6 h-6 mb-2 text-[#E66F33]" />
              <span>1000㎡ CAD 平面规划底图</span>
            </div>
          )}

          {/* Clean Non-Obstructing Interactive Zone Highlight Overlay */}
          <div className="absolute inset-0">
            {CAD_ZONES.map((zone) => {
              const isSelected = zone.id === selectedZoneId;
              return (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => setSelectedZoneId(isSelected ? null : zone.id)}
                  style={{
                    left: `${zone.xPercent}%`,
                    top: `${zone.yPercent}%`,
                    width: `${zone.wPercent}%`,
                    height: `${zone.hPercent}%`,
                  }}
                  title={`${zone.code} · ${zone.name}（${zone.stations.join(' / ')}）`}
                  className={`absolute rounded-sm transition-all cursor-pointer ${
                    isSelected
                      ? 'border-2 border-[#E66F33] bg-[#E66F33]/15 ring-2 ring-[#E66F33]/40 z-20'
                      : 'border border-transparent hover:border-[#3559E0]/60 hover:bg-[#3559E0]/10 z-10'
                  }`}
                />
              );
            })}
          </div>
        </div>

        <div className={`mt-1 pt-1 border-t border-[#EDF1FA] flex items-center justify-between ${isXionganExec ? 'text-[12px]' : 'text-[10px]'} text-slate-500`}>
          <span className="font-bold text-[#141D40]">
            1000㎡ 创训中心实测 CAD 平面图（11 大分区 · 27 台移动算力节点）
          </span>
          <span className="font-mono-num text-[#2B50D8] font-semibold">
            点击任一分区可联动高亮定位
          </span>
        </div>
      </div>

      {/* Lower Section: University GPU Workstation Spec Showcase vs Standard 11-Zone Hardware Matrix */}
      {isUniversity ? (
        <div className="flex-1 min-h-0 grid grid-cols-12 gap-3">
          {/* Left 7 cols: Full 27-Workstation GPU Hardware Configuration Table */}
          <div className="col-span-7 bg-white border border-[#C9D6FF] rounded-md p-2.5 flex flex-col justify-between min-h-0">
            <div className="flex items-center justify-between pb-1.5 border-b border-[#E6ECFA] shrink-0">
              <span className="text-[11.5px] font-bold text-[#262E5C]">
                27 台可移动 GPU 算力工作站硬核配置清单（已全部落位）
              </span>
              <span className="text-[9.5px] font-mono-num font-bold text-[#3559E0]">
                机械臂必配独显机 · UMI/Ego 免配主机
              </span>
            </div>

            <div className="flex-1 min-h-0 mt-1.5 flex flex-col justify-between gap-1.5">
              {universityHardwareRows.map((row) => (
                <div
                  key={row.codes}
                  className="flex-1 bg-[#F7F9FE] border border-[#E6ECFA] rounded px-2.5 py-1.5 grid grid-cols-12 gap-2 items-center"
                >
                  <div className="col-span-3 flex items-center gap-1.5 min-w-0">
                    <span
                      className={`px-1.5 py-0.5 rounded text-[9px] font-mono-num font-bold shrink-0 ${row.badgeCls}`}
                    >
                      {row.codes}
                    </span>
                    <div className="min-w-0">
                      <div className="text-[10.5px] font-bold text-[#262E5C] leading-tight truncate">
                        {row.type}
                      </div>
                      <div className="text-[9px] font-mono-num font-bold text-[#E66F33] leading-tight">
                        {row.qty}
                      </div>
                    </div>
                  </div>
                  <div className="col-span-4 text-[10px] font-mono-num font-bold text-[#3559E0] leading-snug">
                    {row.spec}
                  </div>
                  <div className="col-span-5 text-[9.5px] text-slate-700 leading-snug">
                    <span className="font-semibold text-[#262E5C]">{row.area}：</span>
                    {row.usage}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right 5 cols: Area Distribution + Direct Value to Four Universities */}
          <div className="col-span-5 flex flex-col justify-between gap-2 min-h-0">
            {/* Two Area Distribution Cards */}
            <div className="grid grid-cols-2 gap-2 shrink-0">
              <div className="bg-white border border-[#D8CCFF] rounded-md p-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-[#7862E8]">教学实训区</span>
                  <span className="text-[11px] font-mono-num font-bold text-[#262E5C]">17 台</span>
                </div>
                <ul className="mt-1.5 space-y-0.5 text-[9.5px] text-slate-600 leading-snug">
                  <li>• <strong>部署实训 9 台</strong>（T05–T13 · 烧写联调）</li>
                  <li>• <strong>本体数采 6 台</strong>（W1/W2/D1–D3/T03）</li>
                  <li>• <strong>运维 1 台 + 迎宾 1 台</strong>（T02 / T04）</li>
                </ul>
              </div>
              <div className="bg-white border border-[#C9D6FF] rounded-md p-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-[#3559E0]">工业场景区</span>
                  <span className="text-[11px] font-mono-num font-bold text-[#262E5C]">10 台</span>
                </div>
                <ul className="mt-1.5 space-y-0.5 text-[9.5px] text-slate-600 leading-snug">
                  <li>• <strong>制造装配 4 台</strong>（T01/T14/T15/T16）</li>
                  <li>• <strong>旗舰主服 2 台</strong>（特种S1 / 石化消防S2）</li>
                  <li>• <strong>管廊2 + 能源1 + 物流1</strong>（T17–T20）</li>
                </ul>
              </div>
            </div>

            {/* University Leadership Value Highlight Box */}
            <div className="flex-1 bg-[#323D7A] text-white rounded-md p-3 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="text-[11.5px] font-bold text-[#FFB088]">
                  对四校教学与科研的核心算力价值
                </span>
                <span className="text-[9.5px] font-mono-num px-1.5 py-0.5 rounded bg-white/15 text-[#C7D8FF]">
                  零自建机房成本
                </span>
              </div>
              <div className="space-y-1.5 text-[10px] text-[#E6ECFF] leading-snug mt-1">
                <div>
                  <strong className="text-white">01 整班并发实训：</strong>
                  9工位独立 32G 显存部署机 + 6台数采清洗机，支持 50 人班同步跑仿真、模型烧写与真机联调。
                </div>
                <div>
                  <strong className="text-white">02 科研弹性编组：</strong>
                  27 台全配独显且按桌可移动，支持高校教研组按课题灵活编排，叠加 2 台 RTX 5090 主服直接跑 VLA 微调。
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex-1 min-h-0 grid grid-cols-2 gap-3">
          {/* Left 6 cols: 实景落地测训区 (6 Zones, 10 Nodes) */}
          <div className="bg-white border border-[#E2E8F6] rounded-md p-2.5 flex flex-col justify-between min-h-0">
            <div className="flex items-center justify-between pb-1.5 border-b border-[#E6ECFA]">
              <span className={`${isXionganExec ? 'text-[14px]' : 'text-[11.5px]'} font-bold text-[#2B50D8]`}>
                A–F · 实景测训区（6区 · 10台）
              </span>
              <span className={`${isXionganExec ? 'text-[12px]' : 'text-[10px]'} text-slate-500 font-mono-num font-semibold`}>
                左半区 · 真实工位
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2 flex-1 mt-2">
              {scenarioZones.map((z) => {
                const isSelected = z.id === selectedZoneId;
                return (
                  <button
                    key={z.id}
                    type="button"
                    onClick={() => setSelectedZoneId(isSelected ? null : z.id)}
                    className={`text-left px-3 py-1.5 rounded border flex flex-col justify-center transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#FFF8F4] border-[#E66F33] ring-1 ring-[#E66F33]/30'
                        : 'bg-[#F7F9FE] border-[#E6ECFA] hover:border-[#3559E0]/50'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className={`${
                          isXionganExec ? 'text-[11.5px] px-1.5 py-0.5' : 'text-[9.5px] px-1.5 py-0.5'
                        } font-mono-num font-bold rounded shrink-0 ${
                          isSelected ? 'bg-[#E66F33] text-white' : 'bg-[#2B50D8] text-white'
                        }`}
                      >
                        {z.code}
                      </span>
                      <span className={`${isXionganExec ? 'text-[13.5px]' : 'text-[11px]'} font-bold text-[#141D40] truncate`}>
                        {z.name.replace(/^[A-F]区\s*·\s*/, '')}
                      </span>
                    </div>
                    <div className={`${isXionganExec ? 'text-[12px]' : 'text-[10px]'} font-mono-num font-semibold text-[#2B50D8] mt-1 truncate`}>
                      {z.stations.join(' / ')}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right 6 cols: 基础能力实训区 (5 Zones, 17 Nodes) + Replication Strip */}
          <div className="bg-white border border-[#E2E8F6] rounded-md p-2.5 flex flex-col justify-between min-h-0">
            <div className="flex items-center justify-between pb-1.5 border-b border-[#E6ECFA]">
              <span className={`${isXionganExec ? 'text-[14px]' : 'text-[11.5px]'} font-bold text-[#7862E8]`}>
                基础实训区（5区 · 17台）
              </span>
              <span className={`${isXionganExec ? 'text-[12px]' : 'text-[10px]'} text-slate-500 font-mono-num font-semibold`}>
                右半区 · 教/采/修/部
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2 flex-1 mt-2">
              {baseZones.map((z) => {
                const isSelected = z.id === selectedZoneId;
                return (
                  <button
                    key={z.id}
                    type="button"
                    onClick={() => setSelectedZoneId(isSelected ? null : z.id)}
                    className={`text-left px-3 py-1.5 rounded border flex flex-col justify-center transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#FFF8F4] border-[#E66F33] ring-1 ring-[#E66F33]/30'
                        : 'bg-[#F7F9FE] border-[#E6ECFA] hover:border-[#7862E8]/50'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className={`${
                          isXionganExec ? 'text-[11.5px] px-1.5 py-0.5' : 'text-[9.5px] px-1.5 py-0.5'
                        } font-bold rounded shrink-0 ${
                          isSelected ? 'bg-[#E66F33] text-white' : 'bg-[#7862E8] text-white'
                        }`}
                      >
                        {z.code}
                      </span>
                      <span className={`${isXionganExec ? 'text-[13.5px]' : 'text-[11px]'} font-bold text-[#141D40] truncate`}>
                        {z.name}
                      </span>
                    </div>
                    <div className={`${isXionganExec ? 'text-[12px]' : 'text-[10px]'} font-mono-num font-semibold text-[#6A56D6] mt-1 truncate`}>
                      {z.stations.join(' / ')}
                    </div>
                  </button>
                );
              })}

              {/* 6th slot in 2x3 grid: Modular 90-Day Replication Callout */}
              <div className="bg-[#EEF3FE] border border-[#C6D6FB] rounded px-3 py-1.5 flex flex-col justify-center">
                <div className={`${isXionganExec ? 'text-[13.5px]' : 'text-[10.5px]'} font-bold text-[#141D40]`}>
                  模块化快速复刻
                </div>
                <div className={`${isXionganExec ? 'text-[12px]' : 'text-[10px]'} text-[#E66F33] font-bold leading-snug mt-0.5`}>
                  {isXionganExec
                    ? '可移动工位 · 90 天标准复刻'
                    : isXiongan
                      ? '可移动防静电工位 · 区域 90 天标准复刻'
                      : '可移动防静电工位 · 重庆 90 天标准复刻'}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export const Slide06ProductionSystem: React.FC = () => {
  const { isXiongan, isXionganExec, isUniversity } = useDeckEdition();
  return (
    <div className="h-full flex flex-col justify-between gap-2.5">
      {/* Top Static 3-Color Route Legend Bar */}
      <div className="shrink-0 flex items-center justify-between gap-3 bg-[#F7F9FE] border border-[#E2E8F6] rounded px-4 py-2">
        <div className={`flex items-center gap-4 font-bold ${isXionganExec ? 'text-[13.5px]' : 'text-[11px]'}`}>
          <span className="flex items-center gap-1.5 text-[#E66F33]">
            <span className="w-5 h-[3.5px] rounded-full bg-[#E66F33] inline-block" />
            {isUniversity ? '橙线 · 育人才（实战与认证）' : isXionganExec ? '橙线 · 训人' : '橙线 · 训人（技能与考证）'}
          </span>
          <span className="text-slate-300">|</span>
          <span className="flex items-center gap-1.5 text-[#2B50D8]">
            <span className="w-5 h-[3.5px] rounded-full bg-[#2B50D8] inline-block" />
            {isUniversity ? '蓝线 · 训策略（真机与产线）' : isXionganExec ? '蓝线 · 训机器' : '蓝线 · 训机器（工位与外循环）'}
          </span>
          <span className="text-slate-300">|</span>
          <span className="flex items-center gap-1.5 text-[#7862E8]">
            <span className="w-5 h-[3.5px] rounded-full bg-[#7862E8] inline-block" />
            {isUniversity ? '紫线 · 产科研数据（模型与论文）' : isXionganExec ? '紫线 · 训模型' : '紫线 · 训模型（数采与内循环）'}
          </span>
        </div>
        <span className={`${isXionganExec ? 'text-[14px]' : 'text-[11.5px]'} font-bold text-[#141D40] shrink-0`}>
          {isUniversity ? (
            <>
              一次进场实训 ＝ <span className="text-[#E66F33]">育人才</span> ＋{' '}
              <span className="text-[#3559E0]">训策略</span> ＋{' '}
              <span className="text-[#7862E8]">产科研数据</span> 三项产出
            </>
          ) : (
            <>
              一次任务执行 ＝ <span className="text-[#E66F33]">训人</span> ＋{' '}
              <span className="text-[#2B50D8]">训机器</span> ＋{' '}
              <span className="text-[#7862E8]">训模型</span> 三份成果
            </>
          )}
        </span>
      </div>

      {/* Main Split: Left 7 cols Static 3-Color Dual-Loop SVG Schematic, Right 5 cols Matched 3 Pillars */}
      <div className="flex-1 min-h-0 grid grid-cols-12 gap-3.5">
        {/* Left SVG Dual-Loop 3-Color Architecture */}
        <div className="col-span-7 bg-white border border-[#E2E8F6] rounded-md p-2.5 flex items-center justify-center">
          <svg
            viewBox="0 0 680 380"
            className="w-full h-full max-h-full"
            role="img"
            aria-label="三训并行双循环三色线路生产系统图"
          >
            <defs>
              <marker id="arrowS6Dark" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
                <polygon points="0 0, 7 3.5, 0 7" fill="#323D7A" />
              </marker>
              <marker id="arrowS6Orange" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
                <polygon points="0 0, 7 3.5, 0 7" fill="#E66F33" />
              </marker>
              <marker id="arrowS6Blue" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
                <polygon points="0 0, 7 3.5, 0 7" fill="#3559E0" />
              </marker>
              <marker id="arrowS6Purple" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
                <polygon points="0 0, 7 3.5, 0 7" fill="#7862E8" />
              </marker>
            </defs>

            {/* Subtle Zone Backdrops inside SVG for instant PPT visual grouping */}
            <rect
              x="8"
              y="10"
              width="202"
              height="358"
              rx="8"
              fill="#F7F9FE"
              stroke="#E6ECFA"
              strokeWidth="1"
            />
            <text x="109" y="360" textAnchor="middle" fill="#64748B" fontSize="9.5" fontWeight="600">
              左翼 · 内外双循环反哺进化
            </text>

            {/* ==================== LEFT DUAL FEEDBACK LOOPS ==================== */}
            {/* Purple Inner Loop: 模型训练 → 模型回流本体 → 反哺人操作真机 */}
            <path
              d="M 228 336 L 96 336 L 96 300"
              fill="none"
              stroke="#7862E8"
              strokeWidth="2.4"
              markerEnd="url(#arrowS6Purple)"
            />
            <path
              d="M 166 272 L 194 272 L 194 122 L 222 122"
              fill="none"
              stroke="#7862E8"
              strokeWidth="2.4"
              markerEnd="url(#arrowS6Purple)"
            />
            {/* Compact Inner-Loop Label Pill */}
            <rect x="171" y="182" width="46" height="32" rx="4" fill="#F6F4FF" stroke="#7862E8" strokeWidth="1" />
            <text x="194" y="196" textAnchor="middle" fill="#7862E8" fontSize="8.5" fontWeight="700">
              内循环
            </text>
            <text x="194" y="208" textAnchor="middle" fill="#5B46C8" fontSize="8">
              模型反哺
            </text>

            {/* Blue Outer Loop: 模型回流本体 → 本体能力增强 → 更难更真任务 → 升级标准任务书 */}
            <line
              x1="96"
              y1="246"
              x2="96"
              y2="220"
              stroke="#3559E0"
              strokeWidth="2.2"
              markerEnd="url(#arrowS6Blue)"
            />
            <line
              x1="96"
              y1="166"
              x2="96"
              y2="140"
              stroke="#3559E0"
              strokeWidth="2.2"
              markerEnd="url(#arrowS6Blue)"
            />
            <path
              d="M 96 86 L 96 38 L 222 38"
              fill="none"
              stroke="#3559E0"
              strokeWidth="2.4"
              markerEnd="url(#arrowS6Blue)"
            />
            {/* Compact Outer-Loop Label Pill */}
            <rect x="112" y="24" width="90" height="22" rx="4" fill="#EEF3FE" stroke="#3559E0" strokeWidth="1" />
            <text x="157" y="38.5" textAnchor="middle" fill="#3559E0" fontSize="8.5" fontWeight="700">
              外循环 · 升级任务书
            </text>

            {/* Left Feedback Cards */}
            <g>
              <rect x="24" y="86" width="142" height="48" rx="5" fill="#FFFFFF" stroke="#3559E0" strokeWidth="1.6" />
              <rect x="24" y="86" width="5" height="48" rx="2" fill="#3559E0" />
              <text x="98" y="106" textAnchor="middle" fill="#262E5C" fontSize="11" fontWeight="700">
                更难更真任务
              </text>
              <text x="98" y="122" textAnchor="middle" fill="#475569" fontSize="9">
                反推新选题与判定标准
              </text>

              <rect x="24" y="166" width="142" height="48" rx="5" fill="#FFFFFF" stroke="#3559E0" strokeWidth="1.6" />
              <rect x="24" y="166" width="5" height="48" rx="2" fill="#3559E0" />
              <text x="98" y="186" textAnchor="middle" fill="#262E5C" fontSize="11" fontWeight="700">
                本体能力增强
              </text>
              <text x="98" y="202" textAnchor="middle" fill="#475569" fontSize="9">
                承接高复杂度工业工位
              </text>

              <rect x="24" y="246" width="142" height="50" rx="5" fill="#F6F4FF" stroke="#7862E8" strokeWidth="1.8" />
              <rect x="24" y="246" width="5" height="50" rx="2" fill="#7862E8" />
              <text x="98" y="267" textAnchor="middle" fill="#262E5C" fontSize="11" fontWeight="700">
                模型回流本体
              </text>
              <text x="98" y="283" textAnchor="middle" fill="#5B46C8" fontSize="9" fontWeight="600">
                自主作业率持续提升
              </text>
            </g>

            {/* ==================== CENTER CORE PRODUCTION SPINE ==================== */}
            {/* Node 1: 标准任务书 */}
            <rect x="228" y="14" width="176" height="48" rx="6" fill="#323D7A" />
            <text x="316" y="34" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700">
              标准任务书（五要素）
            </text>
            <text x="316" y="50" textAnchor="middle" fill="#B8CAFF" fontSize="9.5">
              场景 · 教具 · 步骤 · 标准 · 视频
            </text>

            {/* 3 Parallel Mini Colored Arrows Showing Simultaneous Trigger */}
            <line x1="292" y1="62" x2="292" y2="85" stroke="#E66F33" strokeWidth="2.2" markerEnd="url(#arrowS6Orange)" />
            <line x1="316" y1="62" x2="316" y2="85" stroke="#3559E0" strokeWidth="2.2" markerEnd="url(#arrowS6Blue)" />
            <line x1="340" y1="62" x2="340" y2="85" stroke="#7862E8" strokeWidth="2.2" markerEnd="url(#arrowS6Purple)" />

            {/* Node 2: 人操作真机（三训并行核心枢纽） */}
            <rect x="228" y="90" width="176" height="52" rx="6" fill="#FFFFFF" stroke="#323D7A" strokeWidth="2" />
            {/* 3-Color Top Accent Strip Inside Hub */}
            <rect x="230" y="91" width="57" height="4" fill="#E66F33" />
            <rect x="287" y="91" width="58" height="4" fill="#3559E0" />
            <rect x="345" y="91" width="57" height="4" fill="#7862E8" />
            <text x="316" y="114" textAnchor="middle" fill="#262E5C" fontSize="12" fontWeight="700">
              人操作真机（三训并行）
            </text>
            <text x="316" y="131" textAnchor="middle" fill="#E66F33" fontSize="9.5" fontWeight="600">
              56门课工位轮转 ＋ 实景作业
            </text>

            {/* Purple Data & Model Spine Downward */}
            <line x1="316" y1="142" x2="316" y2="165" stroke="#7862E8" strokeWidth="2.4" markerEnd="url(#arrowS6Purple)" />

            {/* Node 3: 三源汇聚 + 25% 质检 */}
            <rect x="228" y="170" width="176" height="46" rx="6" fill="#FFFFFF" stroke="#7862E8" strokeWidth="1.6" />
            <text x="316" y="190" textAnchor="middle" fill="#262E5C" fontSize="11.5" fontWeight="700">
              三源汇聚 ＋ 25% 质检
            </text>
            <text x="316" y="205" textAnchor="middle" fill="#475569" fontSize="9.5">
              培训 / 专采 / 场景 · 驳回重采
            </text>

            <line x1="316" y1="216" x2="316" y2="237" stroke="#7862E8" strokeWidth="2.4" markerEnd="url(#arrowS6Purple)" />

            {/* Node 4: OPC 可信定版数据集 */}
            <rect x="228" y="242" width="176" height="46" rx="6" fill="#F6F4FF" stroke="#7862E8" strokeWidth="1.8" />
            <text x="316" y="262" textAnchor="middle" fill="#262E5C" fontSize="11.5" fontWeight="700">
              {isUniversity ? '高质量定版科研数据集' : 'OPC 可信定版数据集'}
            </text>
            <text x="316" y="277" textAnchor="middle" fill="#5B46C8" fontSize="9.5" fontWeight="600">
              {isUniversity ? '标准对齐 · 四版本可复现' : '近源加密 · 四编号可追溯'}
            </text>

            <line x1="316" y1="288" x2="316" y2="309" stroke="#7862E8" strokeWidth="2.4" markerEnd="url(#arrowS6Purple)" />

            {/* Node 5: 模型训练 → 仿真 → 部署 */}
            <rect x="228" y="314" width="176" height="46" rx="6" fill="#323D7A" />
            <rect x="228" y="356" width="176" height="4" rx="2" fill="#7862E8" />
            <text x="316" y="334" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="700">
              模型训练 → 仿真 → 部署
            </text>
            <text x="316" y="349" textAnchor="middle" fill="#D5DDF8" fontSize="9.5">
              ACT / Diffusion / VLA 策略进化
            </text>

            {/* ==================== RIGHT 3-COLOR INDEPENDENT EXPORTS ==================== */}
            {/* Orange Track 1: 训人线 → ① 人才出口 */}
            <path
              d="M 404 105 L 448 105 L 448 56 L 492 56"
              fill="none"
              stroke="#E66F33"
              strokeWidth="2.4"
              markerEnd="url(#arrowS6Orange)"
            />
            <rect x="424" y="69" width="48" height="17" rx="3" fill="#FFF8F4" stroke="#E66F33" strokeWidth="1" />
            <text x="448" y="80.5" textAnchor="middle" fill="#E66F33" fontSize="8.5" fontWeight="700">
              训人线
            </text>

            {/* Blue Track 2: 训机器线 → ② 机器人出口 */}
            <path
              d="M 404 127 L 448 127 L 448 144 L 492 144"
              fill="none"
              stroke="#3559E0"
              strokeWidth="2.4"
              markerEnd="url(#arrowS6Blue)"
            />
            <rect x="422" y="135" width="52" height="17" rx="3" fill="#EEF3FE" stroke="#3559E0" strokeWidth="1" />
            <text x="448" y="146.5" textAnchor="middle" fill="#3559E0" fontSize="8.5" fontWeight="700">
              训机器线
            </text>

            {/* Purple Track 3: 训模型线 → ③ 数据与模型出口 (from both Dataset & Trained Model) */}
            <path
              d="M 404 265 L 448 265 L 448 232 L 492 232"
              fill="none"
              stroke="#7862E8"
              strokeWidth="2.4"
              markerEnd="url(#arrowS6Purple)"
            />
            <path
              d="M 404 336 L 448 336 L 448 265"
              fill="none"
              stroke="#7862E8"
              strokeWidth="1.8"
              strokeDasharray="4 3"
            />
            <rect x="422" y="236" width="52" height="17" rx="3" fill="#F6F4FF" stroke="#7862E8" strokeWidth="1" />
            <text x="448" y="247.5" textAnchor="middle" fill="#7862E8" fontSize="8.5" fontWeight="700">
              训模型线
            </text>

            {/* Export Card ① 人才出口 */}
            <g>
              <rect x="498" y="28" width="154" height="54" rx="5" fill="#FFF8F4" stroke="#E66F33" strokeWidth="1.8" />
              <rect x="498" y="28" width="5" height="54" rx="2" fill="#E66F33" />
              <text x="577" y="50" textAnchor="middle" fill="#262E5C" fontSize="11.5" fontWeight="700">
                ① 人才出口
              </text>
              <text x="577" y="67" textAnchor="middle" fill="#C8531A" fontSize="9.5" fontWeight="600">
                国证/企证 · 就业 · OPC创业
              </text>
            </g>

            {/* Export Card ② 机器人出口 */}
            <g>
              <rect x="498" y="116" width="154" height="54" rx="5" fill="#F2F6FF" stroke="#3559E0" strokeWidth="1.8" />
              <rect x="498" y="116" width="5" height="54" rx="2" fill="#3559E0" />
              <text x="577" y="138" textAnchor="middle" fill="#262E5C" fontSize="11.5" fontWeight="700">
                ② 机器人出口
              </text>
              <text x="577" y="155" textAnchor="middle" fill="#3559E0" fontSize="9.5" fontWeight="600">
                实景验证 · 产线稳定交付
              </text>
            </g>

            {/* Export Card ③ 数据与模型出口 */}
            <g>
              <rect x="498" y="204" width="154" height="54" rx="5" fill="#F6F4FF" stroke="#7862E8" strokeWidth="1.8" />
              <rect x="498" y="204" width="5" height="54" rx="2" fill="#7862E8" />
              <text x="577" y="226" textAnchor="middle" fill="#262E5C" fontSize="11.5" fontWeight="700">
                ③ 数据与模型出口
              </text>
              <text x="577" y="243" textAnchor="middle" fill="#5B46C8" fontSize="9.5" fontWeight="600">
                可信数据集 · 模型 · SOP库
              </text>
            </g>

            {/* Far-Right Unified Convergence Bus from all 3 Exports into Regional Impact */}
            <line x1="652" y1="55" x2="668" y2="55" stroke="#E66F33" strokeWidth="2" />
            <line x1="652" y1="143" x2="668" y2="143" stroke="#3559E0" strokeWidth="2" />
            <line x1="652" y1="231" x2="668" y2="231" stroke="#7862E8" strokeWidth="2" />
            <path
              d="M 668 55 L 668 330 L 656 330"
              fill="none"
              stroke="#323D7A"
              strokeWidth="2"
              markerEnd="url(#arrowS6Dark)"
            />

            {/* Unified Regional Impact Box */}
            <rect x="498" y="298" width="154" height="62" rx="6" fill="#323D7A" />
            <text x="575" y="323" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700">
              {isUniversity ? '赋能高校学科与科研跃升' : isXiongan ? '赋能区域产业升级' : '赋能重庆产业升级'}
            </text>
            <text x="575" y="342" textAnchor="middle" fill="#B8CAFF" fontSize="9.5">
              {isUniversity ? '教学 · 科研 · 就业三向贯通' : '三出口联动汇聚 · 反向聚产'}
            </text>
          </svg>
        </div>

        {/* Right 5 cols: Three Color-Matched Static Pillars + Product Anchor */}
        <div className="col-span-5 flex flex-col justify-between gap-2.5">
          <div className={`${isXionganExec ? 'flex-1 p-4 flex flex-col justify-center' : 'p-3'} rounded border border-[#F5D8C8] border-l-4 border-l-[#E66F33] bg-[#FFFDFB]`}>
            <div className="flex items-center justify-between gap-2">
              <span className={`${isXionganExec ? 'text-[16.5px]' : 'text-[13.5px]'} font-extrabold text-[#E66F33] flex items-center gap-1.5`}>
                <CheckCircle2 className={`${isXionganExec ? 'w-5 h-5' : 'w-4 h-4'} shrink-0`} /> 训人 · 可上岗复合人才
              </span>
              <span className={`${isXionganExec ? 'text-[11.5px]' : 'text-[10px]'} font-mono-num font-bold text-[#E66F33] bg-[#FFF0E6] px-2 py-0.5 rounded shrink-0`}>
                橙线 · 出口①
              </span>
            </div>
            <p className={`${isXionganExec ? 'text-[13.5px] font-medium text-slate-700 mt-2 leading-relaxed' : 'text-[11.5px] text-slate-600 mt-1.5 leading-snug'}`}>
              {isXionganExec
                ? '56门课 + 6工位轮转，安全一票否决，沉淀实操证据与双部委认证'
                : 'T型能力模型牵引，56门课进入6类工位轮转，先理论后实训再验收、安全项一票否决，沉淀可核验实操证据与联合认证。'}
            </p>
          </div>

          <div className={`${isXionganExec ? 'flex-1 p-4 flex flex-col justify-center' : 'p-3'} rounded border border-[#D4E0FA] border-l-4 border-l-[#2B50D8] bg-[#FAFDFE]`}>
            <div className="flex items-center justify-between gap-2">
              <span className={`${isXionganExec ? 'text-[16.5px]' : 'text-[13.5px]'} font-extrabold text-[#2B50D8] flex items-center gap-1.5`}>
                <Wrench className={`${isXionganExec ? 'w-5 h-5' : 'w-4 h-4'} shrink-0`} /> 训机器 · 稳定工业作业力
              </span>
              <span className={`${isXionganExec ? 'text-[11.5px]' : 'text-[10px]'} font-mono-num font-bold text-[#2B50D8] bg-[#EEF3FE] px-2 py-0.5 rounded shrink-0`}>
                蓝线 · 外循环
              </span>
            </div>
            <p className={`${isXionganExec ? 'text-[13.5px] font-medium text-slate-700 mt-2 leading-relaxed' : 'text-[11.5px] text-slate-600 mt-1.5 leading-snug'}`}>
              {isXionganExec
                ? '1:1 复现 7 大行业真工位，持续增强本体能力并反推更难任务'
                : '高保真复现7大行业央国企与制造龙头真实工位，试采3–5条快速校准步骤，驱动本体能力增强并反推更难更真任务。'}
            </p>
          </div>

          <div className={`${isXionganExec ? 'flex-1 p-4 flex flex-col justify-center' : 'p-3'} rounded border border-[#DDD5FA] border-l-4 border-l-[#7862E8] bg-[#FCFBFF]`}>
            <div className="flex items-center justify-between gap-2">
              <span className={`${isXionganExec ? 'text-[16.5px]' : 'text-[13.5px]'} font-extrabold text-[#7862E8] flex items-center gap-1.5`}>
                <Database className={`${isXionganExec ? 'w-5 h-5' : 'w-4 h-4'} shrink-0`} /> 训模型 · 可信数据集与模型
              </span>
              <span className={`${isXionganExec ? 'text-[11.5px]' : 'text-[10px]'} font-mono-num font-bold text-[#7862E8] bg-[#F3F0FF] px-2 py-0.5 rounded shrink-0`}>
                紫线 · 内循环
              </span>
            </div>
            <p className={`${isXionganExec ? 'text-[13.5px] font-medium text-slate-700 mt-2 leading-relaxed' : 'text-[11.5px] text-slate-600 mt-1.5 leading-snug'}`}>
              {isUniversity
                ? '实训过程即科研数据生产，四版本严格绑定可复现，直接驱动 ACT / Diffusion / VLA 前沿算法迭代与论文评测。'
                : isXionganExec
                  ? '实训即产数，OPC 国密加密 + 四版本绑定，驱动 VLA 模型进化'
                  : '生产过程即数据生产，OPC平台国密近源加密与四版本绑定，驱动 ACT / Diffusion / VLA 持续进化并回流真机本体。'}
            </p>
          </div>

          <div className={`bg-[#263166] text-white rounded ${isXionganExec ? 'p-3.5' : 'p-3'} flex items-center justify-between gap-3 shrink-0`}>
            <div>
              <div className={`${isXionganExec ? 'text-[14px]' : 'text-xs'} font-bold text-[#F4935E]`}>
                {isUniversity ? '面向四校的产教协同核心价值' : '标准化产品核心壁垒'}
              </div>
              <div className={`${isXionganExec ? 'text-[13.5px] font-semibold text-white' : 'text-[11.5px] text-[#D5DDF8]'} mt-0.5`}>
                {isUniversity
                  ? '一次进场实训 · 同步赋能教学育人、科研攻关与产线转化'
                  : '可重复运行 · 可量化验收 · 可持续迭代 · 可跨城复制'}
              </div>
            </div>
            <Shield className="w-7 h-7 text-[#7EA2FF] shrink-0 opacity-90" />
          </div>
        </div>
      </div>
    </div>
  );
};
