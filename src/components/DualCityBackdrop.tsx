import React from 'react';
import { useDeckEdition } from '../context/DeckEditionContext';

interface DualCityBackdropProps {
  variant: 'cover' | 'closing';
}

/**
 * Executive architectural wireframe backdrop crafted in official Digitwin Corporate VI:
 *  - Tech Dark Blue (#323D7A) deep structural base
 *  - Scientific Blue (#3559E0) -> Purple Midpoint (#7862E8) -> Energetic Orange (#E66F33) luminous horizon & trajectory arc
 *  - Left horizon: Xiong'an landmarks (Xiong'an Station, Sinochem "Golden Reed" Tower, Innovation Pavilion, Computing Center)
 *  - Right horizon: Regional Hub / Chongqing landmarks
 */
export const DualCityBackdrop: React.FC<DualCityBackdropProps> = ({ variant }) => {
  const isCover = variant === 'cover';
  const uid = isCover ? 'cov' : 'cls';
  const { isXiongan, isUniversity } = useDeckEdition();

  return (
    <div
      className="absolute inset-0 pointer-events-none overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Refined Airier Digitwin Sapphire-Indigo Executive Depth Base */}
      <div
        className="absolute inset-0"
        style={{
          background: isCover
            ? 'linear-gradient(142deg, #212A68 0%, #2C398A 46%, #344BB0 82%, #3E60D4 118%)'
            : 'linear-gradient(148deg, #202863 0%, #2B3785 50%, #3448A8 86%, #3B55BD 100%)',
        }}
      />

      {/* Softened Digitwin Top-Right Luminous Brand Gradient Aura */}
      <div
        className="absolute inset-0"
        style={{
          background: isCover
            ? 'radial-gradient(ellipse 65% 55% at 88% 12%, rgba(120, 98, 232, 0.30) 0%, rgba(230, 111, 51, 0.14) 48%, rgba(44, 57, 138, 0) 78%)'
            : 'radial-gradient(ellipse 60% 50% at 86% 18%, rgba(120, 98, 232, 0.28) 0%, rgba(230, 111, 51, 0.14) 52%, rgba(43, 55, 133, 0) 80%)',
        }}
      />

      {/* Crisp Lower Horizon Plane Band */}
      <div
        className="absolute inset-x-0 bottom-0"
        style={{
          height: isCover ? '33%' : '30%',
          background:
            'linear-gradient(180deg, rgba(53, 89, 224, 0.18) 0%, rgba(38, 49, 117, 0.45) 55%, rgba(28, 36, 88, 0.78) 100%)',
          borderTop: '1px solid rgba(147, 180, 255, 0.26)',
        }}
      />

      {/* Luminous Architectural Dual-City Wireframe SVG */}
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 1280 720"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          {/* Subtle architectural blueprint grid */}
          <pattern id={`${uid}-grid`} width="64" height="64" patternUnits="userSpaceOnUse">
            <path
              d="M 64 0 L 0 0 0 64"
              fill="none"
              stroke="#B4CCFF"
              strokeWidth="0.55"
              strokeOpacity="0.14"
            />
          </pattern>

          {/* Softened Digitwin Brand Horizon Glow Line */}
          <linearGradient id={`${uid}-horizon`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3559E0" stopOpacity="0" />
            <stop offset="22%" stopColor="#7EA0FF" stopOpacity="0.75" />
            <stop offset="56%" stopColor="#9B89F5" stopOpacity="0.9" />
            <stop offset="84%" stopColor="#F08A54" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#E66F33" stopOpacity="0" />
          </linearGradient>

          {/* Dual-hub strategic connection arc gradient */}
          <linearGradient id={`${uid}-arc`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#7EA0FF" stopOpacity="0.88" />
            <stop offset="50%" stopColor="#9B89F5" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#F08A54" stopOpacity="0.92" />
          </linearGradient>

          {/* Soft glow filter for horizon & hub nodes */}
          <filter id={`${uid}-glow`} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Architectural line stroke */}
          <linearGradient id={`${uid}-wireStroke`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#E6ECFF" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#7C9BFF" stopOpacity="0.52" />
          </linearGradient>

          <radialGradient id={`${uid}-ambientRight`} cx="78%" cy="62%" r="34%">
            <stop offset="0%" stopColor="#7862E8" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#7862E8" stopOpacity="0" />
          </radialGradient>

          <radialGradient id={`${uid}-ambientLeft`} cx="22%" cy="68%" r="28%">
            <stop offset="0%" stopColor="#3559E0" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#3559E0" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Subtle Architectural Blueprint Grid */}
        <rect width="1280" height="720" fill={`url(#${uid}-grid)`} />

        {/* Ambient Atmospheric Glows */}
        <rect width="1280" height="720" fill={`url(#${uid}-ambientRight)`} />
        <rect width="1280" height="720" fill={`url(#${uid}-ambientLeft)`} />

        {/* Perspective Floor Rays */}
        <g stroke="#93B4FF" strokeOpacity="0.16" strokeWidth="0.8">
          <line x1="0" y1="535" x2="290" y2="590" />
          <line x1="0" y1="558" x2="270" y2="604" />
          <line x1="0" y1="582" x2="250" y2="618" />
          <line x1="0" y1="606" x2="230" y2="632" />
          <line x1="0" y1="630" x2="210" y2="646" />
          <line x1="0" y1="655" x2="190" y2="660" />

          <line x1="1280" y1="535" x2="990" y2="590" />
          <line x1="1280" y1="558" x2="1010" y2="604" />
          <line x1="1280" y1="582" x2="1030" y2="618" />
          <line x1="1280" y1="606" x2="1050" y2="632" />
          <line x1="1280" y1="630" x2="1070" y2="646" />
          <line x1="1280" y1="655" x2="1090" y2="660" />
        </g>

        {/* Dual-Hub Luminous Trajectory Arc: Xiong'an -> Chongqing */}
        <g opacity={isCover ? 0.65 : 0.48}>
          <path
            d={isCover ? 'M 265 550 Q 655 215 1030 468' : 'M 240 585 Q 640 315 1040 565'}
            fill="none"
            stroke={`url(#${uid}-arc)`}
            strokeWidth="2.4"
            strokeDasharray="6 6"
          />
          <path
            d={isCover ? 'M 265 550 Q 655 280 1030 468' : 'M 240 585 Q 640 375 1040 565'}
            fill="none"
            stroke="#93B4FF"
            strokeWidth="0.9"
            strokeOpacity="0.45"
          />
        </g>

        {/* LEFT HORIZON WIREFRAME: XIONG'AN LANDMARKS */}
        <g
          transform={isCover ? 'translate(58, 438) scale(0.95)' : 'translate(68, 488) scale(0.86)'}
          stroke={`url(#${uid}-wireStroke)`}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={isCover ? 0.34 : 0.36}
        >
          {/* 1. Xiong'an Station */}
          <g strokeWidth="1.2">
            <ellipse cx="90" cy="126" rx="74" ry="12" />
            <ellipse cx="90" cy="122" rx="54" ry="7" strokeOpacity="0.7" />
            <path d="M 16 126 L 26 148 L 154 148 L 164 126" />
            <line x1="42" y1="134" x2="42" y2="148" strokeOpacity="0.65" />
            <line x1="66" y1="136" x2="66" y2="148" strokeOpacity="0.65" />
            <line x1="90" y1="137" x2="90" y2="148" strokeOpacity="0.65" />
            <line x1="114" y1="136" x2="114" y2="148" strokeOpacity="0.65" />
            <line x1="138" y1="134" x2="138" y2="148" strokeOpacity="0.65" />
          </g>

          {/* 2. Sinochem "Golden Reed" Tower */}
          <g strokeWidth="1.3">
            <path d="M 192 148 C 192 98 197 48 214 14 C 231 48 236 98 236 148" />
            <path d="M 203 148 C 204 102 207 56 214 20 C 221 56 224 102 225 148" strokeOpacity="0.7" />
            <line x1="214" y1="14" x2="214" y2="148" strokeOpacity="0.65" />
            {[42, 58, 74, 90, 106, 122, 136].map((y) => (
              <line key={y} x1="196" y1={y} x2="232" y2={y} strokeWidth="0.7" strokeOpacity="0.5" />
            ))}
          </g>

          {/* 3. Xiong'an Innovation Pavilion */}
          <g strokeWidth="1.2">
            <rect x="252" y="96" width="118" height="52" />
            <path d="M 244 96 Q 311 84 378 96" strokeWidth="1.4" />
            <rect x="288" y="114" width="46" height="34" strokeOpacity="0.85" />
            <line x1="252" y1="114" x2="370" y2="114" strokeOpacity="0.6" />
            <line x1="252" y1="130" x2="288" y2="130" strokeOpacity="0.5" />
            <line x1="334" y1="130" x2="370" y2="130" strokeOpacity="0.5" />
            {[268, 282, 340, 354].map((x) => (
              <line key={x} x1={x} y1="96" x2={x} y2="148" strokeWidth="0.7" strokeOpacity="0.45" />
            ))}
          </g>

          {/* 4. Xiong'an Computing Center Arch */}
          <g strokeWidth="1.2">
            <path d="M 384 148 L 384 114 Q 422 98 460 114 L 460 148" />
            <path d="M 398 148 A 24 22 0 0 1 446 148" strokeOpacity="0.85" />
            <path d="M 408 148 A 14 13 0 0 1 436 148" strokeOpacity="0.55" />
            <line x1="384" y1="122" x2="460" y2="122" strokeOpacity="0.45" />
          </g>
        </g>

        {/* RIGHT HORIZON WIREFRAME: CHONGQING LANDMARKS */}
        <g
          transform={isCover ? 'translate(730, 396) scale(1.02)' : 'translate(760, 456) scale(0.9)'}
          stroke={`url(#${uid}-wireStroke)`}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={isCover ? 0.56 : 0.42}
        >
          {/* Mountain Ridges */}
          <path
            d="M -20 182 L 55 130 L 122 162 L 210 105 L 308 158 L 415 112 L 515 182"
            stroke="#7862E8"
            strokeWidth="0.95"
            strokeOpacity="0.34"
          />

          {/* 1. Qiansimen Cable-Stayed Bridge */}
          <g strokeWidth="1.25">
            <line x1="0" y1="154" x2="188" y2="154" strokeWidth="1.5" />
            <line x1="0" y1="160" x2="188" y2="160" strokeOpacity="0.6" />
            <path d="M 94 42 L 106 106 L 94 182 L 82 106 Z" strokeWidth="1.45" />
            <path d="M 94 58 L 101 106 L 94 152 L 87 106 Z" strokeOpacity="0.55" />
            {[16, 32, 48, 64, 78].map((x, idx) => (
              <line
                key={`cl-${x}`}
                x1="92"
                y1={56 + idx * 10}
                x2={x}
                y2="154"
                strokeWidth="0.75"
                strokeOpacity="0.65"
              />
            ))}
            {[110, 124, 140, 156, 172].map((x, idx) => (
              <line
                key={`cr-${x}`}
                x1="96"
                y1={96 - idx * 10}
                x2={x}
                y2="154"
                strokeWidth="0.75"
                strokeOpacity="0.65"
              />
            ))}
            <line x1="36" y1="160" x2="36" y2="182" strokeOpacity="0.7" />
            <line x1="152" y1="160" x2="152" y2="182" strokeOpacity="0.7" />
          </g>

          {/* 2. Raffles City Chongqing */}
          <g strokeWidth="1.35">
            <path d="M 206 182 Q 202 108 216 30 L 236 30 Q 226 108 232 182" />
            <path d="M 244 182 Q 241 100 256 18 L 278 18 Q 268 100 272 182" />
            <path d="M 284 182 Q 282 100 296 18 L 318 18 Q 308 100 312 182" />
            <path d="M 324 182 Q 323 108 336 32 L 356 32 Q 348 108 352 182" />

            {[86, 108, 130, 152, 170].map((y) => (
              <g key={`fl-${y}`} strokeWidth="0.6" strokeOpacity="0.45">
                <line x1="208" y1={y} x2="231" y2={y} />
                <line x1="246" y1={y} x2="271" y2={y} />
                <line x1="286" y1={y} x2="311" y2={y} />
                <line x1="326" y1={y} x2="351" y2={y} />
              </g>
            ))}

            {/* Horizontal Crystal Skybridge */}
            <path
              d="M 196 58 Q 282 46 368 58 L 366 72 Q 282 61 198 72 Z"
              fill="rgba(104, 50, 255, 0.2)"
              stroke="#E6ECFF"
              strokeWidth="1.6"
            />
            {[218, 242, 266, 290, 314, 338].map((x) => (
              <line
                key={`sb-${x}`}
                x1={x}
                y1="54"
                x2={x}
                y2="68"
                stroke="#E6ECFF"
                strokeWidth="0.8"
                strokeOpacity="0.7"
              />
            ))}
          </g>

          {/* 3. Chongqing Grand Theatre */}
          <g strokeWidth="1.2">
            <path d="M 374 182 L 382 136 L 424 118 L 468 134 L 486 182" />
            <path d="M 382 136 L 434 150 L 468 134" strokeOpacity="0.75" />
            <line x1="424" y1="118" x2="434" y2="150" strokeOpacity="0.7" />
            <line x1="434" y1="150" x2="434" y2="182" strokeOpacity="0.7" />
            <line x1="398" y1="156" x2="476" y2="156" strokeOpacity="0.45" />
          </g>

          {/* Two-River Confluence Shimmer Lines */}
          <g stroke="#7862E8" strokeOpacity="0.45" strokeWidth="0.9">
            <path d="M 18 192 Q 110 186 205 192 T 395 192 T 495 190" />
            <path d="M 65 201 Q 175 196 285 201 T 465 200" strokeOpacity="0.28" />
          </g>
        </g>

        {/* Crisp Glowing Digitwin Horizon Baseline */}
        <line
          x1="40"
          y1={isCover ? 579 : 618}
          x2="1240"
          y2={isCover ? 579 : 618}
          stroke={`url(#${uid}-horizon)`}
          strokeWidth="2.2"
          filter={`url(#${uid}-glow)`}
        />

        {/* Dual-Hub Glowing Anchor Nodes (Scientific Blue -> Energetic Orange) */}
        <g filter={`url(#${uid}-glow)`}>
          <circle cx={isCover ? 265 : 240} cy={isCover ? 550 : 585} r="4.5" fill="#4D79FF" />
          <circle
            cx={isCover ? 265 : 240}
            cy={isCover ? 550 : 585}
            r="9.5"
            fill="none"
            stroke="#4D79FF"
            strokeWidth="1.1"
            strokeOpacity="0.55"
          />

          <circle cx={isCover ? 1030 : 1040} cy={isCover ? 468 : 565} r="4.5" fill="#E66F33" />
          <circle
            cx={isCover ? 1030 : 1040}
            cy={isCover ? 468 : 565}
            r="10.5"
            fill="none"
            stroke="#E66F33"
            strokeWidth="1.2"
            strokeOpacity="0.6"
          />
        </g>

        {/* Subtle Architectural Landmark Captions along Horizon */}
        {isCover && (
          <g fontSize="10" fontFamily="sans-serif" letterSpacing="2" fill="#C7D6FF" opacity="0.62">
            <text x="230" y="596" textAnchor="middle">
              雄安 · 旗舰样板底座
            </text>
            <text x="1008" y="596" textAnchor="middle" fill="#FFAE80" opacity="0.9">
              {isUniversity
                ? '首批4所疏解高校 · 雄安产教融合'
                : isXiongan
                  ? '区域节点 · 标准化复制枢纽'
                  : '重庆 · 西部智造双核'}
            </text>
          </g>
        )}
      </svg>
    </div>
  );
};
