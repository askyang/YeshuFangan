import React from 'react';
import {
  ArrowRight,
  Database,
  EyeOff,
  FileCheck2,
  KeyRound,
  Lock,
  Server,
  ShieldCheck,
} from 'lucide-react';

import { useDeckEdition } from '../../context/DeckEditionContext';

export const Slide14DataPipeline: React.FC = () => {
  const { isXionganExec, isUniversity } = useDeckEdition();
  const states = [
    { idx: '01', name: '采集产生', rule: isXionganExec ? '五要素录制' : '任务书五要素录制' },
    { idx: '02', name: '待质检', rule: isXionganExec ? '25% 抽检' : '25%分时段抽检' },
    { idx: '03', name: '质检通过', rule: isXionganExec ? '驳回不跳级' : '驳回不跳级重采' },
    { idx: '04', name: '入库定版', rule: isXionganExec ? '四码锁版' : '四编号对齐锁版' },
    { idx: '05', name: '训练调用', rule: isXionganExec ? 'ACT / VLA' : '驱动 ACT / VLA' },
    { idx: '06', name: '效果回评', rule: isXionganExec ? '仿真+真机' : '2Sim 仿真 + 真机' },
    { idx: '07', name: '反写要求', rule: isXionganExec ? '反写任务书' : '增量反写任务书' },
  ];

  const platforms = [
    {
      purpose: isXionganExec ? '数采 · 标注 · 清洗' : '用途：数采 · 数据标注 · 数据清洗',
      name: 'RobotData 平台',
      badge: isXionganExec ? 'HDF5 / 38路曲线' : 'HDF5 / 38路关节曲线',
      img: '/assets/aistudio/RobotData___bc0d0fc2.png',
      alt: 'Twinverse 数采平台 RobotData 实景界面',
      imgBg: 'bg-white',
      imgClass: 'object-contain',
      accentText: 'text-[#3559E0]',
      headerBg: 'bg-[#EEF3FF] border-[#C9D6FF]',
      caption: isXionganExec
        ? '三视角同步回放 · 帧级清洗 · 38 路关节对齐'
        : '高位/左右腕三视角同步回放 · 帧级清洗剔除 · 38 路 EEF/关节曲线对齐',
    },
    {
      purpose: isXionganExec ? '跨本体控制 · 统一管理' : '用途：跨本体控制 · 统一管理',
      name: 'RobotME 平台',
      badge: '多视角遥操 / 运控',
      img: '/assets/aistudio/RobotME___5431b012.png',
      alt: 'RobotME 跨本体控制与管理平台实景界面',
      imgBg: 'bg-[#141414]',
      imgClass: 'object-contain',
      accentText: 'text-[#323D7A]',
      headerBg: 'bg-[#F2F4FB] border-[#CBD4EE]',
      caption: isXionganExec
        ? '异构本体接管 · 遥操/自动切换 · 实时监控'
        : '异构本体统一接管 · 手动/自动模式切换 · 电量速度双摇杆升降实时监控',
    },
    {
      purpose: isXionganExec ? '数据合成 · 模型验证' : '用途：数据合成 · 模型验证',
      name: '仿真平台',
      badge: '2Sim 虚拟工位',
      img: '/assets/aistudio/_____8ad3d4a3.png',
      alt: '物理仿真平台 3D 虚拟产线与模型验证实景界面',
      imgBg: 'bg-[#D6E0EC]',
      imgClass: 'object-cover object-center',
      accentText: 'text-[#7862E8]',
      headerBg: 'bg-[#F4F1FF] border-[#D8CCFF]',
      caption: isXionganExec
        ? '3D 产线虚拟仿真 · 泛化扩增与策略预验'
        : '虚拟产线人机/物流作业仿真 · 光照位姿泛化扩增与真机部署前策略预验',
    },
  ];

  return (
    <div className="h-full flex flex-col justify-between gap-2.5">
      {/* Top Band: 3 Data Sources + 2Sim Real-to-Sim Accelerator */}
      <div className="grid grid-cols-12 gap-2.5 items-stretch shrink-0">
        <div className="col-span-8 grid grid-cols-3 gap-2">
          <div className="bg-[#FFF8F4] border border-[#F5D8C8] rounded px-3 py-1.5 flex flex-col justify-center">
            <div className={`${isXionganExec ? 'text-[13.5px]' : 'text-[11px]'} font-bold text-[#E66F33]`}>
              源一 · 培训过程数据
            </div>
            <div className={`${isXionganExec ? 'text-[12px]' : 'text-[10px]'} text-slate-700 mt-0.5 leading-snug`}>
              {isXionganExec ? '6 工位实操与纠错轨迹' : '6 工位实操轨迹、考核证据与纠错记录'}
            </div>
          </div>
          <div className="bg-[#F7F9FE] border border-[#C9D6FF] rounded px-3 py-1.5 flex flex-col justify-center">
            <div className={`${isXionganExec ? 'text-[13.5px]' : 'text-[11px]'} font-bold text-[#3559E0]`}>
              源二 · 专职数采数据
            </div>
            <div className={`${isXionganExec ? 'text-[12px]' : 'text-[10px]'} text-slate-700 mt-0.5 leading-snug`}>
              {isXionganExec ? '多模态真机遥操样本' : '多模态真机遥操与 UMI/Ego 高频样本'}
            </div>
          </div>
          <div className="bg-[#F7F9FE] border border-[#CBD4EE] rounded px-3 py-1.5 flex flex-col justify-center">
            <div className={`${isXionganExec ? 'text-[13.5px]' : 'text-[11px]'} font-bold text-[#262E5C]`}>
              源三 · 垂直场景数据
            </div>
            <div className={`${isXionganExec ? 'text-[12px]' : 'text-[10px]'} text-slate-700 mt-0.5 leading-snug`}>
              {isXionganExec ? '7 大行业产线长尾样本' : '7 大行业产线回传与边缘长尾工况样本'}
            </div>
          </div>
        </div>

        {/* Right 4 cols: 2Sim Real-to-Sim Fusion + Commercial Loop Badge for University */}
        <div className="col-span-4 bg-[#323D7A] text-white rounded px-3.5 py-1.5 flex items-center justify-between gap-2">
          <div>
            <div className={`${isXionganExec ? 'text-[11.5px]' : 'text-[10px]'} text-[#9FB4FF] font-semibold`}>
              {isUniversity ? '虚实融合增效 · 已获商业闭环验证' : isXionganExec ? '虚实融合 · 2Sim 合成' : '虚实融合增效 · 2Sim 合成'}
            </div>
            <div className={`${isXionganExec ? 'text-[13.5px]' : 'text-[11.5px]'} font-bold mt-0.5`}>
              {isUniversity ? '高校低成本获取工业级 VLA 语料' : isXionganExec ? '少量真机 × 高保真泛化' : '少量真机 × 物理高保真泛化'}
            </div>
          </div>
          <div className="flex items-center gap-3 shrink-0 border-l border-white/15 pl-3">
            <div className="text-right">
              <div className={`${isXionganExec ? 'text-[20px]' : 'text-base'} font-bold font-mono-num text-[#E66F33] leading-none`}>&gt;90%</div>
              <div className={`${isXionganExec ? 'text-[10.5px]' : 'text-[9px]'} text-[#C7D4FF] mt-0.5`}>
                {isXionganExec ? '虚实匹配' : '虚实匹配度'}
              </div>
            </div>
            <div className="text-right">
              <div className={`${isXionganExec ? 'text-[20px]' : 'text-base'} font-bold font-mono-num text-[#7EA2FF] leading-none`}>-60%</div>
              <div className={`${isXionganExec ? 'text-[10.5px]' : 'text-[9px]'} text-[#C7D4FF] mt-0.5`}>
                {isXionganExec ? '成本降幅' : '采集成本降幅'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Middle Main Showcase: 3 Real Production Platform Interfaces */}
      <div className="flex-1 min-h-0 grid grid-cols-3 gap-3">
        {platforms.map((pf) => (
          <div
            key={pf.name}
            className="bg-white border border-[#C9D6FF] rounded-lg flex flex-col overflow-hidden shadow-[0_1px_4px_rgba(38,46,92,0.06)]"
          >
            {/* Purpose Banner */}
            <div
              className={`px-3 ${isXionganExec ? 'py-1.5 text-[13px]' : 'py-1 text-[11px]'} border-b text-center font-bold ${pf.headerBg} ${pf.accentText}`}
            >
              {pf.purpose}
            </div>

            {/* Platform Title Row */}
            <div className="px-3 pt-1.5 pb-1 flex items-center justify-between">
              <span className={`${isXionganExec ? 'text-[15px]' : 'text-[12.5px]'} font-bold text-[#22284E]`}>
                {pf.name}
              </span>
              <span className={`${isXionganExec ? 'text-[11px]' : 'text-[9.5px]'} font-semibold text-slate-500 font-mono-num`}>
                {pf.badge}
              </span>
            </div>

            {/* Real Platform Screenshot */}
            <div className={`flex-1 min-h-0 mx-2 mb-1.5 rounded border border-[#E2E8F6] overflow-hidden ${pf.imgBg}`}>
              <img
                src={pf.img}
                alt={pf.alt}
                className={`w-full h-full ${pf.imgClass}`}
              />
            </div>

            {/* 1-Line Engineering Caption */}
            <div
              className={`px-2.5 pb-1.5 ${isXionganExec ? 'text-[11.5px] font-medium text-slate-700' : 'text-[9.5px] text-slate-600'} leading-snug text-center`}
            >
              {pf.caption}
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Foundation: Twinverse4.0 Base + Unidirectional 7-State QC Pipeline */}
      <div className="bg-[#F7F9FE] border border-[#C9D6FF] rounded-lg px-3 py-2 flex flex-col gap-1.5 shrink-0">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className={`px-2 py-0.5 rounded bg-[#323D7A] text-white ${isXionganExec ? 'text-[12px]' : 'text-[10.5px]'} font-bold font-mono-num`}>
              Twinverse4.0 底座
            </span>
            <div className={`flex items-center gap-1.5 ${isXionganExec ? 'text-[11.5px]' : 'text-[10px]'} font-semibold text-[#262E5C]`}>
              {['跨本体数采', '孪生体管理', '物理 AI', '实时数据'].map((cap) => (
                <span
                  key={cap}
                  className="px-2 py-0.5 rounded bg-white border border-[#D4E0FA] text-[#3559E0]"
                >
                  {cap}
                </span>
              ))}
            </div>
          </div>
          <span className={`${isXionganExec ? 'text-[12px]' : 'text-[10px]'} font-bold text-[#E66F33]`}>
            {isXionganExec ? '单向 7 态质控闭环（仅定版集入训）' : '单向 7 态质控闭环（驳回不跳级 · 仅定版集入训）'}
          </span>
        </div>

        <div className="grid grid-cols-7 gap-1.5">
          {states.map((st, idx) => {
            const isGate = idx === 3;
            const isCheck = idx === 2;
            return (
              <div
                key={st.idx}
                className={`px-2 py-1.5 rounded border flex flex-col justify-between ${
                  isGate
                    ? 'bg-[#323D7A] text-white border-[#323D7A]'
                    : isCheck
                      ? 'bg-[#FFF8F4] text-[#262E5C] border-[#E66F33]'
                      : 'bg-white text-[#262E5C] border-[#E2E8F6]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`${isXionganExec ? 'text-[12px]' : 'text-[10px]'} font-mono-num font-bold ${
                      isGate || isCheck ? 'text-[#E66F33]' : 'text-[#3559E0]'
                    }`}
                  >
                    {st.idx} {st.name}
                  </span>
                  {idx < 6 && (
                    <ArrowRight
                      className={`w-2.5 h-2.5 shrink-0 ${isGate ? 'text-[#B8CAFF]' : 'text-[#3559E0]/50'}`}
                    />
                  )}
                </div>
                <div
                  className={`${isXionganExec ? 'text-[10.5px]' : 'text-[9px]'} mt-0.5 leading-tight ${
                    isGate ? 'text-[#D5DDF8]' : 'text-slate-600'
                  }`}
                >
                  {st.rule}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom 4-Version Binding Strip (+ University Research Attraction & Closed-Loop Transaction Proof) */}
      {isUniversity ? (
        <div className="bg-[#323D7A] text-white rounded px-4 py-1.5 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2 text-[10.5px] min-w-0">
            <span className="px-2 py-0.5 bg-[#E66F33] rounded font-bold shrink-0">
              已跑通数采商业闭环交易
            </span>
            <span className="text-[#E6ECFF] truncate">
              <strong className="text-white">对高校科研吸引力：</strong>
              免费/共享级开放 HDF5 / LeRobot 标准工业级多模态集（5000h定版 · 四版本强绑定可复现），直撑顶会论文评测与科研成果转化
            </span>
          </div>
          <span className="text-[10px] font-mono-num font-bold text-[#9FB4FF] shrink-0">
            工业级质量 · 学术转化双认证
          </span>
        </div>
      ) : (
        <div
          className={`bg-[#323D7A] text-white rounded px-4 ${isXionganExec ? 'py-2' : 'py-1.5'} flex items-center justify-between gap-4 shrink-0`}
        >
          <span className={`${isXionganExec ? 'text-[13px]' : 'text-[11px]'} font-bold text-[#B8CAFF] shrink-0`}>
            {isXionganExec ? '四版本强绑定（可复现 · 可审计）' : '四类版本强绑定（可复现 · 可审计）'}
          </span>
          <div className={`flex items-center gap-2 ${isXionganExec ? 'text-[12.5px]' : 'text-[11px]'} font-semibold`}>
            <span className="px-2.5 py-0.5 bg-[#E66F33] rounded">数据集版本</span>
            <span className="text-[#9FB4FF]">↔</span>
            <span className="px-2.5 py-0.5 bg-[#3559E0] rounded">模型版本</span>
            <span className="text-[#9FB4FF]">↔</span>
            <span className="px-2.5 py-0.5 bg-white/15 rounded">任务书版本</span>
            <span className="text-[#9FB4FF]">↔</span>
            <span className="px-2.5 py-0.5 bg-white/15 rounded">质检口径版本</span>
          </div>
          <span className={`${isXionganExec ? 'text-[12px] font-semibold' : 'text-[10.5px]'} text-[#C7D4FF] shrink-0`}>
            跨城复训零口径偏差
          </span>
        </div>
      )}
    </div>
  );
};

export const Slide15OpcTrustedPlatform: React.FC = () => {
  const { isXionganExec } = useDeckEdition();

  const guarantees = [
    {
      icon: Lock,
      title: isXionganExec ? '采集即加密 · 不落明文' : '采集即加密 · 普通环境不落明文',
      desc: isXionganExec
        ? '端侧网关 SM4/SM2 近源分块加密上传，普通环境全程零明文。'
        : '零信任网关本地录制并执行 SM4-GCM / SM2 近源分块加密，经 V2 通道加密上传云端并生成入库回执。',
    },
    {
      icon: EyeOff,
      title: isXionganExec ? '平台不见明文 · 一客一 UKey' : '平台不见明文 · 一客一 UKey 绑定',
      desc: isXionganExec
        ? '私钥由客户 UKey 硬件独占，云端仅核验密文首片与摘要。'
        : '私钥由客户 UKey 硬件独占，云端仅核验密文首片前 256 字节与 SHA-256 摘要，管理账号不可代看。',
    },
    {
      icon: ShieldCheck,
      title: isXionganExec ? '水印受控加工 · 密文不出域' : '受控水印加工 · 原始密文不出域',
      desc: isXionganExec
        ? '按需取帧叠动态水印，支持受控接入 RobotData 清洗标注。'
        : '低清(854×480)与高清授权回看均按需取帧叠动态水印；支持受控接入自研工具链（RobotData）清洗标注。',
    },
    {
      icon: FileCheck2,
      title: isXionganExec ? '用途分开授权 · 国密全审计' : '用途分开授权 · 全链路国密审计',
      desc: isXionganExec
        ? '回看/标注/二开独立审批，到期停读、全流程审计确权。'
        : '回看、清洗、标注、模型二开须独立审批，授权过期或撤销立即停读；全环节写入审计日志、权属可确证。',
    },
  ];

  return (
    <div className="h-full flex flex-col justify-between gap-2.5">
      {/* Top Hero Row (Enlarged ~262px): Left Live Xiong'an OPC System Screenshot + Right 4 Core Trusted Guarantees */}
      <div className="grid grid-cols-12 gap-3.5 items-stretch shrink-0">
        {/* Left 6 cols: Official Live Portal Screenshot (Larger 6-col uncropped showcase + bottom tech strip) */}
        <div className="col-span-6 bg-[#09123B] border border-[#2C3E8C] rounded-lg overflow-hidden flex flex-col justify-between shadow-xs">
          <div className="px-3.5 py-1.5 bg-[#111D55] border-b border-white/10 flex items-center justify-between">
            <span className={`${isXionganExec ? 'text-[13.5px]' : 'text-[11.5px]'} font-bold text-white`}>
              OPC 模数空间服务系统
            </span>
            <span className={`${isXionganExec ? 'text-[11.5px]' : 'text-[10px]'} font-mono-num text-[#8AA7FF] font-semibold`}>
              已投运 · V1.0
            </span>
          </div>
          <div className="w-full aspect-[1598/584] bg-[#09123B] overflow-hidden flex items-center justify-center">
            <img
              src="/assets/aistudio/__________762f822c.png"
              alt="OPC 具身智能模数空间服务系统界面"
              className="w-full h-full object-contain"
            />
          </div>
          <div
            className={`px-3.5 py-1.5 bg-[#0D184A] border-t border-white/10 flex items-center justify-between ${isXionganExec ? 'text-[11.5px]' : 'text-[10px]'} text-[#B8CCFF]`}
          >
            <span className="font-semibold text-white/90">国家可信数据空间标准 · 零信任近源加密</span>
            <span className="font-mono-num text-[#FFAD82] font-semibold">SM2 / SM3 / SM4 全栈</span>
          </div>
        </div>

        {/* Right 6 cols: 2x2 Core Trusted Security Guarantees (Enlarged Typography & Balanced Padding) */}
        <div className="col-span-6 grid grid-cols-2 gap-2.5">
          {guarantees.map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.title}
                className={`bg-[#F2F6FF] border border-[#D4E0FA] text-[#22284E] rounded-lg px-3.5 ${isXionganExec ? 'py-3 items-center' : 'py-2.5 items-start'} flex gap-2.5`}
              >
                <div
                  className={`${isXionganExec ? 'w-8 h-8' : 'w-7 h-7 mt-0.5'} rounded-md bg-white border border-[#D4E0FA] flex items-center justify-center shrink-0 shadow-2xs`}
                >
                  <Icon className={`${isXionganExec ? 'w-4.5 h-4.5' : 'w-4 h-4'} text-[#E66F33]`} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className={`${isXionganExec ? 'text-[14.5px]' : 'text-[12px]'} font-bold text-[#22284E] leading-snug`}>
                    {p.title}
                  </div>
                  <p
                    className={`${isXionganExec ? 'text-[12.5px] mt-1 leading-[1.4]' : 'text-[10.5px] mt-1.5 leading-[1.45]'} text-slate-600`}
                  >
                    {p.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Middle: 3-Layer Zero-Trust Architecture (Balanced ~245px height with zero dead bottom gap) */}
      <div className="flex-1 min-h-0 grid grid-cols-12 gap-3.5">
        {/* Layer 1: Edge Gateway + UKey */}
        <div className="col-span-4 rounded-lg border border-[#F5D8C8] bg-[#FFF8F4] px-4 py-3 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className={`${isXionganExec ? 'text-[12.5px]' : 'text-[11px]'} font-mono-num font-bold text-[#E66F33]`}>
                LAYER 01 · 端侧可信采集
              </span>
              <KeyRound className="w-4 h-4 text-[#E66F33]" />
            </div>
            <h3 className={`${isXionganExec ? 'text-[16px] mt-1' : 'text-[13.5px] mt-0.5'} font-bold text-[#262E5C]`}>
              零信任数采网关 + UKey 硬件绑定
            </h3>
            {isXionganExec ? (
              <ul className="mt-2.5 space-y-2.5 text-[13px] text-slate-700 leading-[1.42]">
                <li className="flex items-start gap-1.5">
                  <span className="font-bold text-[#E66F33]">•</span>
                  <span>
                    <strong className="text-[#262E5C]">硬件强绑定：</strong>账号—网关—UKey 在位校验，换绑不继承权限
                  </span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="font-bold text-[#E66F33]">•</span>
                  <span>
                    <strong className="text-[#262E5C]">近源加密上传：</strong>本地录制后 SM4/SM2 封存，加密上传签回执
                  </span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="font-bold text-[#E66F33]">•</span>
                  <span>
                    <strong className="text-[#262E5C]">多格式合规导入：</strong>支持 HDF5 / LeRobot / ROS2 / MCAP 续传
                  </span>
                </li>
              </ul>
            ) : (
              <ul className="mt-2 space-y-2 text-[11px] text-slate-700 leading-[1.45]">
                <li className="flex items-start gap-1.5">
                  <span className="font-bold text-[#E66F33]">•</span>
                  <span>
                    <strong>账号—网关—UKey 强绑定：</strong>办理业务全程须 UKey 在位验证；更换网关或 UKey 须原账号重绑，新账号不继承原权限。
                  </span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="font-bold text-[#E66F33]">•</span>
                  <span>
                    <strong>本地录制与近源封存：</strong>按任务订单完成 Episode 录制回看后执行端侧 SM4-GCM / SM2 加密，经 V2 通道上传签发回执。
                  </span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="font-bold text-[#E66F33]">•</span>
                  <span>
                    <strong>历史样本多格式合规导入：</strong>支持 HDF5、LeRobot、ROS2 Bag、MCAP、MP4/MKV 分片预检、断点续传与加密入库。
                  </span>
                </li>
              </ul>
            )}
          </div>
          <div className={`mt-2 pt-2 border-t border-[#F5D8C8] ${isXionganExec ? 'text-[12.5px]' : 'text-[10.5px]'} font-bold text-[#C8531A]`}>
            {isXionganExec ? '破痛点：企业“怕工艺泄密、不敢数采”' : '解决痛点：产线企业“怕工艺泄密、不敢开放真机数采”'}
          </div>
        </div>

        {/* Layer 2: Cloud Ciphertext Verification + Controlled Cleaning/Labeling */}
        <div className="col-span-4 rounded-lg border border-[#C9D6FF] bg-[#F7F9FE] px-4 py-3 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className={`${isXionganExec ? 'text-[12.5px]' : 'text-[11px]'} font-mono-num font-bold text-[#3559E0]`}>
                LAYER 02 · 云端密文与受控治理
              </span>
              <Server className="w-4 h-4 text-[#3559E0]" />
            </div>
            <h3 className={`${isXionganExec ? 'text-[16px] mt-1' : 'text-[13.5px] mt-0.5'} font-bold text-[#262E5C]`}>
              密文核验存证 + 受控清洗标注工作台
            </h3>
            {isXionganExec ? (
              <ul className="mt-2.5 space-y-2.5 text-[13px] text-slate-700 leading-[1.42]">
                <li className="flex items-start gap-1.5">
                  <span className="font-bold text-[#3559E0]">•</span>
                  <span>
                    <strong className="text-[#262E5C]">云端密文核验：</strong>仅校首片 256B 与 SHA-256，三方同版对账
                  </span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="font-bold text-[#3559E0]">•</span>
                  <span>
                    <strong className="text-[#262E5C]">动态水印回看：</strong>低清/高清按需取帧加水印，不触原始密钥
                  </span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="font-bold text-[#3559E0]">•</span>
                  <span>
                    <strong className="text-[#262E5C]">受控工具接入：</strong>内置工作台 + 接入 RobotData，密文不外发
                  </span>
                </li>
              </ul>
            ) : (
              <ul className="mt-2 space-y-2 text-[11px] text-slate-700 leading-[1.45]">
                <li className="flex items-start gap-1.5">
                  <span className="font-bold text-[#3559E0]">•</span>
                  <span>
                    <strong>三方回执与十六进制密文核验：</strong>采集/运营/需求方按同版本核对交付；云端仅核验密文首片前 256 字节与 SHA-256 摘要。
                  </span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="font-bold text-[#3559E0]">•</span>
                  <span>
                    <strong>分级水印受控回看：</strong>低清预览（854×480）与授权高清回看均由受控服务按需取帧加动态水印，用户无需持有原始密钥。
                  </span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="font-bold text-[#3559E0]">•</span>
                  <span>
                    <strong>内置 + 受控接入自研工具链：</strong>支持内置工具及登记接入自研平台（如 RobotData）受控清洗标注，原始密文不外发。
                  </span>
                </li>
              </ul>
            )}
          </div>
          <div className={`mt-2 pt-2 border-t border-[#C9D6FF] ${isXionganExec ? 'text-[12.5px]' : 'text-[10.5px]'} font-bold text-[#3559E0]`}>
            {isXionganExec ? '破痛点：外包标注“易拷贝、难追责”' : '解决痛点：数据外包清洗标注“易拷贝泄露、难追责管控”'}
          </div>
        </div>

        {/* Layer 3: Separated Authorization + Model Secondary Dev + Audit */}
        <div className="col-span-4 rounded-lg border border-[#D8CCFF] bg-[#F8F6FF] px-4 py-3 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className={`${isXionganExec ? 'text-[12.5px]' : 'text-[11px]'} font-mono-num font-bold text-[#7862E8]`}>
                LAYER 03 · 分开授权与合规二开
              </span>
              <Database className="w-4 h-4 text-[#7862E8]" />
            </div>
            <h3 className={`${isXionganExec ? 'text-[16px] mt-1' : 'text-[13.5px] mt-0.5'} font-bold text-[#262E5C]`}>
              用途分开审批 + 固定版本受控二开
            </h3>
            {isXionganExec ? (
              <ul className="mt-2.5 space-y-2.5 text-[13px] text-slate-700 leading-[1.42]">
                <li className="flex items-start gap-1.5">
                  <span className="font-bold text-[#7862E8]">•</span>
                  <span>
                    <strong className="text-[#262E5C]">用途独立审批：</strong>回看/标注/二开分开授权，不可下载转授
                  </span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="font-bold text-[#7862E8]">•</span>
                  <span>
                    <strong className="text-[#262E5C]">定版受控二开：</strong>内置 LeRobot / PyTorch，锁版本、到期止读
                  </span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="font-bold text-[#7862E8]">•</span>
                  <span>
                    <strong className="text-[#262E5C]">国密审计确权：</strong>全栈 SM2/SM3/SM4 存证，权属合规可核验
                  </span>
                </li>
              </ul>
            ) : (
              <ul className="mt-2 space-y-2 text-[11px] text-slate-700 leading-[1.45]">
                <li className="flex items-start gap-1.5">
                  <span className="font-bold text-[#7862E8]">•</span>
                  <span>
                    <strong>细粒度授权与受控委托：</strong>回看、清洗、标注、模型二开分别审批；委托加工不含下载与转授权，成果严格归属原项目。
                  </span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="font-bold text-[#7862E8]">•</span>
                  <span>
                    <strong>内置模型二次开发工作台：</strong>基于 LeRobot 与 PyTorch（ACT / Diffusion Policy），锁定固定数据集版本，授权失效即止读。
                  </span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="font-bold text-[#7862E8]">•</span>
                  <span>
                    <strong>国密全栈与权属审计闭环：</strong>遵循国密 SM2/SM3/SM4 与国家可信数据空间标准，全流程审计存证并支持产权核验。
                  </span>
                </li>
              </ul>
            )}
          </div>
          <div className={`mt-2 pt-2 border-t border-[#D8CCFF] ${isXionganExec ? 'text-[12.5px]' : 'text-[10.5px]'} font-bold text-[#674FD6]`}>
            {isXionganExec ? '破痛点：央国企“权属难确证、合规高”' : '解决痛点：央国企数据“权属难确证、合规监管门槛高”'}
          </div>
        </div>
      </div>

      {/* Bottom End-to-End Trusted Workflow Strip */}
      <div
        className={`bg-[#323D7A] text-white rounded px-4 py-2 flex items-center justify-between ${isXionganExec ? 'text-[12.5px]' : 'text-[11px]'} shrink-0`}
      >
        <span className="font-bold text-[#B8CAFF] shrink-0">
          {isXionganExec ? 'OPC 可信全链路：' : 'OPC 可信数据处理全链路（V1.0）：'}
        </span>
        <div className="flex items-center gap-1.5 font-medium">
          <span>{isXionganExec ? '① UKey 领单' : '① UKey 鉴权领单'}</span>
          <ArrowRight className="w-3 h-3 text-[#E66F33]" />
          <span>{isXionganExec ? '② 近源加密' : '② 网关近源加密上传'}</span>
          <ArrowRight className="w-3 h-3 text-[#E66F33]" />
          <span>{isXionganExec ? '③ 密文核验' : '③ 密文首片/摘要核验'}</span>
          <ArrowRight className="w-3 h-3 text-[#E66F33]" />
          <span>{isXionganExec ? '④ 水印标注' : '④ 水印受控清洗标注'}</span>
          <ArrowRight className="w-3 h-3 text-[#E66F33]" />
          <span>{isXionganExec ? '⑤ 锁版定集' : '⑤ 锁定固定版本数据集'}</span>
          <ArrowRight className="w-3 h-3 text-[#E66F33]" />
          <span className="font-bold text-[#FFB088]">
            {isXionganExec ? '⑥ 授权二开（不出域）' : '⑥ 授权模型二开（数据不出域）'}
          </span>
        </div>
      </div>
    </div>
  );
};
