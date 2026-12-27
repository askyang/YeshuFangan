import React from 'react';
import { useDeckEdition } from '../context/DeckEditionContext';

interface DualCityBackdropProps {
  variant: 'cover' | 'closing';
}

/**
 * Edition-differentiated architectural drafting backdrops in Digitwin Corporate VI
 * (Digitwin Blue #2B50D8, Energy Orange #E66F33, Institutional Navy #141D40):
 *  - university: Warm archival paper (#FAF8F2) with fine academic lattice (Xiong'an Hub × 4 Universities)
 *  - xiongan:    Matte architectural blueprint navy (#141D40) with Xiong'an landmarks → Standardized Modular Grid
 *  - chongqing:  Obsidian-slate industrial plane (#101526) with Chongqing skyline & mountain-river CAD elevation
 */
export const DualCityBackdrop: React.FC<DualCityBackdropProps> = ({ variant }) => {
  const isCover = variant === 'cover';
  const uid = isCover ? 'cov' : 'cls';
  const { isXiongan, isUniversity } = useDeckEdition();

  /* ============================================================================
   * 1. UNIVERSITY EDITION — Light Archival Academic Monograph Backdrop
   * ========================================================================== */
  if (isUniversity) {
    return (
      <div
        className="absolute inset-0 pointer-events-none overflow-hidden select-none bg-[#FAF8F2]"
        aria-hidden="true"
      >
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 1280 720"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <pattern id={`${uid}-ugrid`} width="48" height="48" patternUnits="userSpaceOnUse">
              <path
                d="M 48 0 L 0 0 0 48"
                fill="none"
                stroke="#DFD9CD"
                strokeWidth="0.6"
                strokeOpacity="0.55"
              />
            </pattern>
          </defs>

          {/* Subtle archival stone drafting paper grid */}
          <rect width="1280" height="720" fill={`url(#${uid}-ugrid)`} />

          {/* Clean right-hand academic margin tint panel */}
          <rect
            x={isCover ? 820 : 880}
            y="0"
            width={isCover ? 460 : 400}
            height="720"
            fill="#F3EFE5"
            opacity="0.72"
          />
          <line
            x1={isCover ? 820 : 880}
            y1="0"
            x2={isCover ? 820 : 880}
            y2="720"
            stroke="#DCD5C7"
            strokeWidth="1"
          />

          {/* Right-side Architectural Emblem: Xiong'an Flagship × 4 Relocated Universities Lattice */}
          {isCover ? (
            <g transform="translate(1045, 310)">
              {/* Concentric drafting measurement rings */}
              <circle cx="0" cy="0" r="185" fill="none" stroke="#D5CEBF" strokeWidth="1" strokeDasharray="3 5" />
              <circle cx="0" cy="0" r="136" fill="none" stroke="#C8C0AF" strokeWidth="0.9" />
              <circle cx="0" cy="0" r="78" fill="none" stroke="#2547BD" strokeWidth="1" strokeOpacity="0.32" />

              {/* Crosshair drafting axes */}
              <line x1="-205" y1="0" x2="205" y2="0" stroke="#D5CEBF" strokeWidth="0.8" />
              <line x1="0" y1="-205" x2="0" y2="205" stroke="#D5CEBF" strokeWidth="0.8" />

              {/* Geometric diamond connecting the 4 universities */}
              <polygon
                points="0,-136 136,0 0,136 -136,0"
                fill="rgba(37, 71, 189, 0.035)"
                stroke="#2547BD"
                strokeWidth="1.15"
                strokeOpacity="0.45"
              />

              {/* Radial resource conduits from central Xiong'an Base to 4 universities */}
              {[
                { x: 0, y: -136, label: '北交大', sub: '轨道交通与智能体' },
                { x: 136, y: 0, label: '北科大', sub: '智能制造与材料' },
                { x: 0, y: 136, label: '北林大', sub: '生态感知与农林' },
                { x: -136, y: 0, label: '中国地大', sub: '地下空间与勘探' },
              ].map((node, idx) => (
                <g key={node.label}>
                  <line
                    x1="0"
                    y1="0"
                    x2={node.x}
                    y2={node.y}
                    stroke={idx % 2 === 0 ? '#2547BD' : '#CC5B24'}
                    strokeWidth="1.2"
                    strokeOpacity="0.55"
                  />
                  <circle cx={node.x} cy={node.y} r="7" fill="#FAF8F2" stroke="#1B254A" strokeWidth="1.6" />
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r="2.6"
                    fill={idx % 2 === 0 ? '#2547BD' : '#CC5B24'}
                  />
                  <text
                    x={node.x === 0 ? 0 : node.x > 0 ? node.x + 16 : node.x - 16}
                    y={node.y === -136 ? node.y - 18 : node.y === 136 ? node.y + 24 : node.y - 4}
                    textAnchor={node.x === 0 ? 'middle' : node.x > 0 ? 'start' : 'end'}
                    fontSize="12"
                    fontWeight="700"
                    fill="#1B254A"
                  >
                    {node.label}
                  </text>
                  <text
                    x={node.x === 0 ? 0 : node.x > 0 ? node.x + 16 : node.x - 16}
                    y={node.y === -136 ? node.y - 4 : node.y === 136 ? node.y + 38 : node.y + 11}
                    textAnchor={node.x === 0 ? 'middle' : node.x > 0 ? 'start' : 'end'}
                    fontSize="9.5"
                    fill="#6E6A61"
                  >
                    {node.sub}
                  </text>
                </g>
              ))}

              {/* Central Xiong'an Flagship Training Field Hub */}
              <rect
                x="-46"
                y="-28"
                width="92"
                height="56"
                rx="3"
                fill="#1B254A"
                stroke="#2547BD"
                strokeWidth="1.2"
              />
              <text x="0" y="-4" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#FFFFFF">
                雄安训练场
              </text>
              <text x="0" y="13" textAnchor="middle" fontSize="9" fill="#E6A17D" fontFamily="monospace">
                5大共享资源
              </text>
            </g>
          ) : (
            /* Subtle Closing Architectural Corner Compass */
            <g transform="translate(1110, 185)" opacity="0.55">
              <circle cx="0" cy="0" r="115" fill="none" stroke="#C8C0AF" strokeWidth="0.9" strokeDasharray="3 4" />
              <circle cx="0" cy="0" r="72" fill="none" stroke="#2547BD" strokeWidth="0.9" strokeOpacity="0.4" />
              <line x1="-130" y1="0" x2="130" y2="0" stroke="#C8C0AF" strokeWidth="0.8" />
              <line x1="0" y1="-130" x2="0" y2="130" stroke="#C8C0AF" strokeWidth="0.8" />
              <polygon points="0,-72 72,0 0,72 -72,0" fill="none" stroke="#CC5B24" strokeWidth="1" strokeOpacity="0.5" />
            </g>
          )}

          {/* Subtle Xiong'an architectural ink elevation along lower right edge (Cover only) */}
          {isCover && (
            <g
              transform="translate(838, 495) scale(0.82)"
              stroke="#1B254A"
              strokeOpacity="0.22"
              fill="none"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {/* Xiong'an Station */}
              <ellipse cx="90" cy="70" rx="74" ry="11" />
              <path d="M 16 70 L 26 92 L 154 92 L 164 70" />
              {/* Sinochem Golden Reed */}
              <path d="M 192 92 C 192 48 197 10 214 -18 C 231 10 236 48 236 92" />
              <line x1="214" y1="-18" x2="214" y2="92" />
              {/* Innovation Pavilion */}
              <rect x="256" y="46" width="110" height="46" />
              <path d="M 248 46 Q 311 36 374 46" />
              {/* Computing Center Arch */}
              <path d="M 388 92 L 388 60 Q 424 44 460 60 L 460 92" />
              <path d="M 402 92 A 22 20 0 0 1 446 92" />
            </g>
          )}
        </svg>
      </div>
    );
  }

  /* ============================================================================
   * 2. XIONG'AN STANDARD EDITION — Matte Architectural Blueprint Navy
   * ========================================================================== */
  if (isXiongan) {
    return (
      <div
        className="absolute inset-0 pointer-events-none overflow-hidden select-none"
        aria-hidden="true"
      >
        {/* Clean matte institutional blueprint navy base (no purple glow) */}
        <div
          className="absolute inset-0"
          style={{
            background: isCover
              ? 'linear-gradient(155deg, #121A3B 0%, #192554 58%, #1E316E 100%)'
              : 'linear-gradient(155deg, #111836 0%, #18234F 62%, #1D2D66 100%)',
          }}
        />

        {/* Crisp lower elevation floor band */}
        <div
          className="absolute inset-x-0 bottom-0"
          style={{
            height: isCover ? '31%' : '26%',
            background: 'rgba(12, 18, 42, 0.52)',
            borderTop: '1px solid rgba(148, 179, 245, 0.22)',
          }}
        />

        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 1280 720"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <pattern id={`${uid}-xgrid`} width="64" height="64" patternUnits="userSpaceOnUse">
              <path
                d="M 64 0 L 0 0 0 64"
                fill="none"
                stroke="#9DB8F2"
                strokeWidth="0.55"
                strokeOpacity="0.12"
              />
            </pattern>
            <linearGradient id={`${uid}-xwire`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#E4ECFF" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#7C9EF2" stopOpacity="0.45" />
            </linearGradient>
          </defs>

          <rect width="1280" height="720" fill={`url(#${uid}-xgrid)`} />

          {/* Clean architectural coordinate frame ticks */}
          <g stroke="#9DB8F2" strokeOpacity="0.22" strokeWidth="1">
            <line x1="48" y1="96" x2="1232" y2="96" strokeDasharray="2 6" />
            <line x1="820" y1="96" x2="820" y2={isCover ? 574 : 612} strokeOpacity="0.16" />
          </g>

          {/* Left Horizon: Xiong'an Flagship Architectural Elevation */}
          <g
            transform={isCover ? 'translate(54, 434) scale(0.96)' : 'translate(64, 486) scale(0.86)'}
            stroke={`url(#${uid}-xwire)`}
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity={isCover ? 0.42 : 0.34}
          >
            {/* 1. Xiong'an Station */}
            <g strokeWidth="1.2">
              <ellipse cx="90" cy="126" rx="74" ry="12" />
              <ellipse cx="90" cy="122" rx="54" ry="7" strokeOpacity="0.65" />
              <path d="M 16 126 L 26 148 L 154 148 L 164 126" />
              {[42, 66, 90, 114, 138].map((x) => (
                <line key={x} x1={x} y1="135" x2={x} y2="148" strokeOpacity="0.55" />
              ))}
            </g>

            {/* 2. Sinochem "Golden Reed" Tower */}
            <g strokeWidth="1.3">
              <path d="M 192 148 C 192 98 197 48 214 14 C 231 48 236 98 236 148" />
              <path d="M 203 148 C 204 102 207 56 214 20 C 221 56 224 102 225 148" strokeOpacity="0.65" />
              <line x1="214" y1="14" x2="214" y2="148" strokeOpacity="0.6" />
              {[46, 66, 86, 106, 126].map((y) => (
                <line key={y} x1="196" y1={y} x2="232" y2={y} strokeWidth="0.7" strokeOpacity="0.45" />
              ))}
            </g>

            {/* 3. Xiong'an Innovation Pavilion */}
            <g strokeWidth="1.2">
              <rect x="252" y="96" width="118" height="52" />
              <path d="M 244 96 Q 311 84 378 96" strokeWidth="1.35" />
              <rect x="288" y="114" width="46" height="34" strokeOpacity="0.8" />
              <line x1="252" y1="114" x2="370" y2="114" strokeOpacity="0.55" />
            </g>

            {/* 4. Xiong'an Computing Center Arch */}
            <g strokeWidth="1.2">
              <path d="M 384 148 L 384 114 Q 422 98 460 114 L 460 148" />
              <path d="M 398 148 A 24 22 0 0 1 446 148" strokeOpacity="0.8" />
              <path d="M 408 148 A 14 13 0 0 1 436 148" strokeOpacity="0.5" />
            </g>
          </g>

          {/* Right Side: Standardized National Modular Replication Schematic (Cover only) */}
          {isCover && (
            <g transform="translate(865, 162)" opacity="0.82">
              <rect
                x="0"
                y="0"
                width="340"
                height="248"
                fill="rgba(16, 24, 56, 0.45)"
                stroke="#4E73E3"
                strokeWidth="1"
                strokeOpacity="0.45"
              />
              <line x1="0" y1="32" x2="340" y2="32" stroke="#4E73E3" strokeOpacity="0.35" strokeWidth="1" />
              <text x="14" y="20" fontSize="10" fontFamily="monospace" fill="#9DB8F2" letterSpacing="1.5">
                STANDARD MODULE · 1000㎡ CAD BLUEPRINT
              </text>
              <circle cx="322" cy="16" r="3" fill="#E66F33" />

              {[
                { x: 18, y: 50, w: 96, h: 78, code: 'MOD-01', title: '异构实训区' },
                { x: 122, y: 50, w: 96, h: 78, code: 'MOD-02', title: '实景作业区' },
                { x: 226, y: 50, w: 96, h: 78, code: 'MOD-03', title: 'OPC可信库' },
              ].map((m, idx) => (
                <g key={m.code}>
                  <rect
                    x={m.x}
                    y={m.y}
                    width={m.w}
                    height={m.h}
                    fill="rgba(43, 80, 216, 0.14)"
                    stroke={idx === 2 ? '#E66F33' : '#7C9EF2'}
                    strokeOpacity={idx === 2 ? 0.65 : 0.45}
                    strokeWidth="1"
                  />
                  <text x={m.x + 10} y={m.y + 22} fontSize="9" fontFamily="monospace" fill={idx === 2 ? '#F49D6E' : '#9DB8F2'}>
                    {m.code}
                  </text>
                  <text x={m.x + 10} y={m.y + 44} fontSize="11.5" fontWeight="600" fill="#E6EEFF">
                    {m.title}
                  </text>
                  <line
                    x1={m.x + 10}
                    y1={m.y + 58}
                    x2={m.x + m.w - 10}
                    y2={m.y + 58}
                    stroke="#7C9EF2"
                    strokeOpacity="0.28"
                  />
                </g>
              ))}

              <line x1="42" y1="184" x2="298" y2="184" stroke="#4E73E3" strokeWidth="1.2" strokeDasharray="4 4" />
              {[
                { x: 42, label: '雄安母本', orange: false },
                { x: 170, label: '90天标准复刻', orange: false },
                { x: 298, label: '区域产业枢纽', orange: true },
              ].map((pt) => (
                <g key={pt.label}>
                  <circle
                    cx={pt.x}
                    cy="184"
                    r="5"
                    fill={pt.orange ? '#E66F33' : '#2B50D8'}
                    stroke="#E4ECFF"
                    strokeWidth="1.2"
                  />
                  <text
                    x={pt.x}
                    y="206"
                    textAnchor="middle"
                    fontSize="10"
                    fill={pt.orange ? '#F49D6E' : '#C5D5FA'}
                  >
                    {pt.label}
                  </text>
                </g>
              ))}
            </g>
          )}

          {/* Crisp precision horizon datum line (solid blue -> orange, zero blur) */}
          <line
            x1="48"
            y1={isCover ? 574 : 614}
            x2="1232"
            y2={isCover ? 574 : 614}
            stroke="#2B50D8"
            strokeWidth="1.5"
            strokeOpacity="0.8"
          />
          <line
            x1="960"
            y1={isCover ? 574 : 614}
            x2="1232"
            y2={isCover ? 574 : 614}
            stroke="#E66F33"
            strokeWidth="2"
          />
        </svg>
      </div>
    );
  }

  /* ============================================================================
   * 3. CHONGQING SPECIAL EDITION — Obsidian-Zinc Industrial Editorial
   * ========================================================================== */
  return (
    <div
      className="absolute inset-0 pointer-events-none overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Matte deep obsidian-graphite industrial navy */}
      <div
        className="absolute inset-0"
        style={{
          background: isCover
            ? 'linear-gradient(138deg, #0E1324 0%, #161E38 56%, #1D284C 100%)'
            : 'linear-gradient(145deg, #0E1324 0%, #151D36 60%, #1B2647 100%)',
        }}
      />

      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 1280 720"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern id={`${uid}-cgrid`} width="48" height="48" patternUnits="userSpaceOnUse">
            <path
              d="M 48 0 L 0 0 0 48"
              fill="none"
              stroke="#94A3B8"
              strokeWidth="0.5"
              strokeOpacity="0.1"
            />
          </pattern>
          <linearGradient id={`${uid}-cwire`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#F1F5F9" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#6482D6" stopOpacity="0.4" />
          </linearGradient>
        </defs>

        <rect width="1280" height="720" fill={`url(#${uid}-cgrid)`} />

        {/* Architectural diagonal industrial steel plane on right */}
        <polygon
          points="795,0 1280,0 1280,720 685,720"
          fill="#1A2342"
          fillOpacity="0.55"
        />
        <line
          x1="795"
          y1="0"
          x2="685"
          y2="720"
          stroke="#E66F33"
          strokeWidth="1.4"
          strokeOpacity="0.48"
        />

        {/* Lower industrial horizon band */}
        <rect
          x="0"
          y={isCover ? 548 : 596}
          width="1280"
          height={isCover ? 172 : 124}
          fill="#0B0F1E"
          fillOpacity="0.62"
        />

        {/* Crisp dashed strategic corridor: Xiong'an -> Chongqing */}
        <path
          d={isCover ? 'M 210 548 Q 590 270 1015 446' : 'M 210 582 Q 610 340 1025 548'}
          fill="none"
          stroke="#E66F33"
          strokeWidth="1.8"
          strokeDasharray="6 6"
          strokeOpacity="0.72"
        />

        {/* Compact Xiong'an Origin Landmark Silhouette (Lower-left) */}
        <g
          transform={isCover ? 'translate(52, 444) scale(0.72)' : 'translate(60, 492) scale(0.65)'}
          stroke="#9DB8F2"
          fill="none"
          strokeWidth="1.2"
          opacity="0.34"
        >
          <ellipse cx="90" cy="126" rx="74" ry="12" />
          <path d="M 16 126 L 26 148 L 154 148 L 164 126" />
          <path d="M 192 148 C 192 98 197 48 214 14 C 231 48 236 98 236 148" />
          <rect x="252" y="96" width="118" height="52" />
          <path d="M 244 96 Q 311 84 378 96" />
        </g>

        {/* Prominent Right-Hand Chongqing Architectural Elevation (Crisp CAD, no neon blur) */}
        <g
          transform={isCover ? 'translate(715, 368) scale(1.04)' : 'translate(750, 434) scale(0.9)'}
          stroke={`url(#${uid}-cwire)`}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={isCover ? 0.62 : 0.42}
        >
          <path
            d="M -15 174 L 60 124 L 128 154 L 214 98 L 310 150 L 418 106 L 515 174"
            stroke="#5D7CE0"
            strokeWidth="0.9"
            strokeOpacity="0.38"
          />

          {/* 1. Qiansimen Cable-Stayed Bridge */}
          <g strokeWidth="1.25">
            <line x1="0" y1="148" x2="186" y2="148" strokeWidth="1.5" />
            <path d="M 94 40 L 106 102 L 94 174 L 82 102 Z" strokeWidth="1.4" />
            {[18, 36, 54, 72].map((x, idx) => (
              <line key={`l-${x}`} x1="92" y1={56 + idx * 12} x2={x} y2="148" strokeWidth="0.75" strokeOpacity="0.6" />
            ))}
            {[114, 132, 150, 168].map((x, idx) => (
              <line key={`r-${x}`} x1="96" y1={92 - idx * 12} x2={x} y2="148" strokeWidth="0.75" strokeOpacity="0.6" />
            ))}
          </g>

          {/* 2. Raffles City Chongqing */}
          <g strokeWidth="1.35">
            <path d="M 206 174 Q 202 102 216 26 L 236 26 Q 226 102 232 174" />
            <path d="M 244 174 Q 241 94 256 14 L 278 14 Q 268 94 272 174" />
            <path d="M 284 174 Q 282 94 296 14 L 318 14 Q 308 94 312 174" />
            <path d="M 324 174 Q 323 102 336 28 L 356 28 Q 348 102 352 174" />

            {/* Crystal Skybridge */}
            <path
              d="M 196 54 Q 282 42 368 54 L 366 68 Q 282 57 198 68 Z"
              fill="rgba(230, 111, 51, 0.22)"
              stroke="#F8FAFC"
              strokeWidth="1.5"
            />
          </g>

          {/* 3. Chongqing Grand Theatre */}
          <g strokeWidth="1.2">
            <path d="M 374 174 L 382 128 L 424 110 L 468 126 L 486 174" />
            <path d="M 382 128 L 434 142 L 468 126" strokeOpacity="0.7" />
            <line x1="434" y1="142" x2="434" y2="174" strokeOpacity="0.7" />
          </g>

          <path d="M 16 184 Q 120 179 230 184 T 490 182" stroke="#E66F33" strokeOpacity="0.45" strokeWidth="1" />
        </g>

        {/* Crisp Two-Hub Coordinates (no blur filter) */}
        <circle cx={210} cy={isCover ? 548 : 582} r="4" fill="#3B62E6" />
        <circle cx={210} cy={isCover ? 548 : 582} r="8.5" fill="none" stroke="#3B62E6" strokeOpacity="0.55" />

        <circle cx={isCover ? 1015 : 1025} cy={isCover ? 446 : 548} r="4.5" fill="#E66F33" />
        <circle cx={isCover ? 1015 : 1025} cy={isCover ? 446 : 548} r="10" fill="none" stroke="#E66F33" strokeOpacity="0.6" />

        {/* Sharp Orange-to-Steel Baseline Datum */}
        <line
          x1="48"
          y1={isCover ? 550 : 598}
          x2="1232"
          y2={isCover ? 550 : 598}
          stroke="#2B4ED0"
          strokeWidth="1.4"
          strokeOpacity="0.6"
        />
        <line
          x1="48"
          y1={isCover ? 550 : 598}
          x2="380"
          y2={isCover ? 550 : 598}
          stroke="#E66F33"
          strokeWidth="2.2"
        />

        {isCover && (
          <g fontSize="10" fontFamily="monospace" letterSpacing="1.6">
            <text x="195" y="568" textAnchor="middle" fill="#9DB8F2" opacity="0.72">
              XIONG&apos;AN · 旗舰母本
            </text>
            <text x="1008" y="568" textAnchor="middle" fill="#F49D6E" opacity="0.92">
              CHONGQING · 33618 西部智造双核
            </text>
          </g>
        )}
      </svg>
    </div>
  );
};
