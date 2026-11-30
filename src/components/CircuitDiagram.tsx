import React from 'react';
import { DiagramType } from '../types/game';

interface CircuitDiagramProps {
  type: DiagramType;
  label: string;
  highlight?: string;
  systemLabel?: string;
}

function inferSystemLabel(type: DiagramType, systemLabel?: string): string {
  if (systemLabel) return systemLabel;
  switch (type) {
    case 'three_phase_supply':
    case 'star_delta_starter':
    case 'forward_reverse':
      return '415V · 50Hz · 3-FASA';
    case 'power_factor':
    case 'hv_substation':
    case 'plc_vfd_solar':
    case 'overhead_line':
    case 'acmv_control':
    case 'soft_starter':
    case 'dc_motor':
    case 'diesel_genset_sync':
    case 'ups_battery':
      return '415V LV · TAHAP 4 / 5';
    default:
      return '240V · 50Hz · 1-FASA';
  }
}

export const CircuitDiagram: React.FC<CircuitDiagramProps> = ({
  type,
  label,
  highlight,
  systemLabel,
}) => {
  return (
    <div className="bg-[#0C1322] border border-slate-700/60 rounded-xl p-4 flex flex-col gap-3">
      <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
        <span className="font-medium text-slate-300 truncate">{label}</span>
        <span className="font-mono-tech text-[11px] text-amber-400/90 shrink-0">
          {inferSystemLabel(type, systemLabel)}
        </span>
      </div>

      <div className="w-full aspect-[16/10] bg-[#070B14] border border-slate-800/80 rounded-lg overflow-hidden flex items-center justify-center p-2">
        {renderDiagramSvg(type, highlight)}
      </div>
    </div>
  );
};

function renderDiagramSvg(type: DiagramType, highlight?: string): React.ReactNode {
  switch (type) {
    case 'schematic_symbols':
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full" aria-label="Simbol Skematik Elektrik">
          <defs>
            <pattern id="grid-sym" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#1E293B" strokeWidth="0.6" />
            </pattern>
          </defs>
          <rect width="400" height="240" fill="url(#grid-sym)" />
          {/* Lamp Symbol */}
          <g transform="translate(75, 70)">
            <circle
              cx="0"
              cy="0"
              r="22"
              fill="none"
              stroke={highlight === 'LAMP_POINT' ? '#F59E0B' : '#94A3B8'}
              strokeWidth="2.5"
            />
            <line
              x1="-15"
              y1="-15"
              x2="15"
              y2="15"
              stroke={highlight === 'LAMP_POINT' ? '#F59E0B' : '#94A3B8'}
              strokeWidth="2.5"
            />
            <line
              x1="15"
              y1="-15"
              x2="-15"
              y2="15"
              stroke={highlight === 'LAMP_POINT' ? '#F59E0B' : '#94A3B8'}
              strokeWidth="2.5"
            />
            <text x="0" y="38" textAnchor="middle" fill="#CBD5E1" fontSize="11" fontFamily="JetBrains Mono">
              LAMPU
            </text>
          </g>

          {/* Dashed Control Link */}
          <path
            d="M 102 65 Q 155 32 198 78"
            fill="none"
            stroke={highlight === 'SWITCH_LINK' ? '#38BDF8' : '#475569'}
            strokeWidth="2"
            strokeDasharray="6 4"
          />

          {/* Two-Way Switch Symbol */}
          <g transform="translate(210, 95)">
            <circle
              cx="0"
              cy="0"
              r="7"
              fill="none"
              stroke={highlight === 'TWO_WAY' || highlight === 'SWITCH_LINK' ? '#38BDF8' : '#94A3B8'}
              strokeWidth="2.5"
            />
            <line
              x1="5"
              y1="-5"
              x2="24"
              y2="-24"
              stroke={highlight === 'TWO_WAY' || highlight === 'SWITCH_LINK' ? '#38BDF8' : '#94A3B8'}
              strokeWidth="2.5"
            />
            <line
              x1="-5"
              y1="5"
              x2="-20"
              y2="20"
              stroke={highlight === 'TWO_WAY' ? '#38BDF8' : '#64748B'}
              strokeWidth="2.2"
            />
            <text x="0" y="42" textAnchor="middle" fill="#CBD5E1" fontSize="11" fontFamily="JetBrains Mono">
              SUIS 2-HALA
            </text>
          </g>

          {/* DP Switch */}
          <g transform="translate(320, 88)">
            <rect
              x="-24"
              y="-22"
              width="48"
              height="44"
              rx="4"
              fill="none"
              stroke={highlight === 'DP_SWITCH' ? '#10B981' : '#94A3B8'}
              strokeWidth="2.2"
            />
            <text
              x="0"
              y="4"
              textAnchor="middle"
              fill={highlight === 'DP_SWITCH' ? '#10B981' : '#CBD5E1'}
              fontSize="12"
              fontWeight="bold"
              fontFamily="JetBrains Mono"
            >
              DP 20A
            </text>
            <text x="0" y="40" textAnchor="middle" fill="#CBD5E1" fontSize="11" fontFamily="JetBrains Mono">
              SUIS KUTUB 2
            </text>
          </g>

          <rect x="24" y="185" width="352" height="34" rx="6" fill="#0F172A" stroke="#334155" />
          <text x="200" y="206" textAnchor="middle" fill="#94A3B8" fontSize="11" fontFamily="JetBrains Mono">
            PIAWAIAN SIMBOL MS IEC 60617 · F432-005-2
          </text>
        </svg>
      );

    case 'db_board':
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full" aria-label="Gambar Rajah Kotak Agihan DB">
          <rect x="20" y="20" width="360" height="200" rx="8" fill="#0F172A" stroke="#334155" strokeWidth="1.5" />
          {/* Incoming Supply */}
          <text x="42" y="44" fill="#94A3B8" fontSize="10" fontFamily="JetBrains Mono">
            METER kWj TNB →
          </text>
          {/* Main Switch */}
          <rect
            x="40"
            y="60"
            width="64"
            height="86"
            rx="4"
            fill="#1E293B"
            stroke={highlight === 'MAIN_TO_MCB' || highlight === 'DB_SYMBOL' ? '#F59E0B' : '#475569'}
            strokeWidth="2"
          />
          <text x="72" y="92" textAnchor="middle" fill="#F8FAFC" fontSize="11" fontWeight="bold" fontFamily="JetBrains Mono">
            SUIS
          </text>
          <text x="72" y="108" textAnchor="middle" fill="#F59E0B" fontSize="11" fontFamily="JetBrains Mono">
            UTAMA
          </text>
          <text x="72" y="126" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="JetBrains Mono">
            63A DP
          </text>

          {/* Bus link */}
          <line x1="104" y1="102" x2="132" y2="102" stroke="#F59E0B" strokeWidth="2.5" />

          {/* RCCB */}
          <rect
            x="132"
            y="60"
            width="74"
            height="86"
            rx="4"
            fill="#1E293B"
            stroke={highlight === 'MAIN_TO_MCB' ? '#38BDF8' : '#475569'}
            strokeWidth="2"
          />
          <text x="169" y="90" textAnchor="middle" fill="#F8FAFC" fontSize="11" fontWeight="bold" fontFamily="JetBrains Mono">
            RCCB
          </text>
          <text x="169" y="108" textAnchor="middle" fill="#38BDF8" fontSize="11" fontFamily="JetBrains Mono">
            40A/30mA
          </text>
          <rect x="155" y="118" width="28" height="14" rx="2" fill="#DC2626" />
          <text x="169" y="128" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="bold" fontFamily="JetBrains Mono">
            T
          </text>

          <line x1="206" y1="102" x2="232" y2="102" stroke="#38BDF8" strokeWidth="2.5" />

          {/* MCB Bank */}
          {[
            { x: 234, label: '6A', sub: 'Lampu', active: highlight === 'MCB_6A' },
            { x: 278, label: '20A', sub: 'Jejari', active: highlight === 'LOOSE_HOTSPOT' || highlight === 'MCB_UPGRADE' },
            { x: 322, label: '32A', sub: 'Gelang', active: highlight === 'TERMINATION' || highlight === 'POLARITY' },
          ].map((mcb) => (
            <g key={mcb.label}>
              <rect
                x={mcb.x}
                y="60"
                width="38"
                height="86"
                rx="4"
                fill="#1E293B"
                stroke={mcb.active ? '#F59E0B' : '#475569'}
                strokeWidth={mcb.active ? 2.5 : 1.5}
              />
              <text x={mcb.x + 19} y="92" textAnchor="middle" fill="#F8FAFC" fontSize="11" fontWeight="bold" fontFamily="JetBrains Mono">
                {mcb.label}
              </text>
              <text x={mcb.x + 19} y="112" textAnchor="middle" fill="#94A3B8" fontSize="8.5" fontFamily="JetBrains Mono">
                {mcb.sub}
              </text>
              <rect x={mcb.x + 10} y="122" width="18" height="8" rx="1" fill={mcb.active ? '#EF4444' : '#10B981'} />
            </g>
          ))}

          {/* Earth & Neutral Bars */}
          <rect x="40" y="170" width="145" height="24" rx="3" fill="#1E3A8A" fillOpacity="0.4" stroke="#3B82F6" />
          <text x="112" y="186" textAnchor="middle" fill="#93C5FD" fontSize="10" fontFamily="JetBrains Mono">
            BAR NEUTRAL (BIRU)
          </text>
          <rect x="210" y="170" width="150" height="24" rx="3" fill="#064E3B" fillOpacity="0.4" stroke="#10B981" />
          <text x="285" y="186" textAnchor="middle" fill="#6EE7B7" fontSize="10" fontFamily="JetBrains Mono">
            BAR BUMI (HIJAU-KUNING)
          </text>
        </svg>
      );

    case 'cable_colors':
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full" aria-label="Kod Warna Kabel MS IEC">
          {/* Live Brown */}
          <g transform="translate(40, 42)">
            <rect x="0" y="0" width="320" height="38" rx="6" fill="#1E293B" stroke="#334155" />
            <rect x="14" y="10" width="120" height="18" rx="4" fill="#92400E" stroke="#D97706" />
            <rect x="134" y="14" width="24" height="10" fill="#F59E0B" />
            <text x="174" y="24" fill="#FDE68A" fontSize="12" fontWeight="bold" fontFamily="JetBrains Mono">
              FASA (LIVE) · COKLAT
            </text>
          </g>
          {/* Neutral Blue */}
          <g transform="translate(40, 98)">
            <rect x="0" y="0" width="320" height="38" rx="6" fill="#1E293B" stroke="#334155" />
            <rect x="14" y="10" width="120" height="18" rx="4" fill="#1D4ED8" stroke="#60A5FA" />
            <rect x="134" y="14" width="24" height="10" fill="#F59E0B" />
            <text x="174" y="24" fill="#BFDBFE" fontSize="12" fontWeight="bold" fontFamily="JetBrains Mono">
              NEUTRAL (N) · BIRU
            </text>
          </g>
          {/* Earth Green-Yellow */}
          <g transform="translate(40, 154)">
            <rect x="0" y="0" width="320" height="38" rx="6" fill="#1E293B" stroke="#334155" />
            <rect x="14" y="10" width="120" height="18" rx="4" fill="#15803D" stroke="#4ADE80" />
            <rect x="44" y="10" width="22" height="18" fill="#FACC15" />
            <rect x="92" y="10" width="22" height="18" fill="#FACC15" />
            <rect x="134" y="14" width="24" height="10" fill="#F59E0B" />
            <text x="174" y="24" fill="#BBF7D0" fontSize="12" fontWeight="bold" fontFamily="JetBrains Mono">
              BUMI (CPC) · HIJAU-KUNING
            </text>
          </g>
        </svg>
      );

    case 'megger_test':
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full" aria-label="Penguji Penebatan Megger 500V DC">
          <rect x="95" y="18" width="210" height="204" rx="14" fill="#1E293B" stroke="#475569" strokeWidth="2" />
          <rect x="115" y="34" width="170" height="82" rx="8" fill="#090E1A" stroke="#334155" />
          <text
            x="200"
            y="64"
            textAnchor="middle"
            fill={highlight === 'MEGGER_FAIL' ? '#EF4444' : '#10B981'}
            fontSize="26"
            fontWeight="bold"
            fontFamily="JetBrains Mono"
          >
            {highlight === 'MEGGER_FAIL' ? '0.40 MΩ' : '≥ 1.0 MΩ'}
          </text>
          <text x="200" y="92" textAnchor="middle" fill="#F59E0B" fontSize="12" fontFamily="JetBrains Mono">
            UJIAN: 500V DC
          </text>
          <circle cx="200" cy="162" r="32" fill="#0F172A" stroke="#F59E0B" strokeWidth="2" />
          <line x1="200" y1="162" x2="220" y2="142" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
          <text x="132" y="168" fill="#94A3B8" fontSize="10" fontFamily="JetBrains Mono">
            L–N
          </text>
          <text x="248" y="168" fill="#94A3B8" fontSize="10" fontFamily="JetBrains Mono">
            L–E
          </text>
          <text x="200" y="210" textAnchor="middle" fill="#CBD5E1" fontSize="10" fontFamily="JetBrains Mono">
            {highlight === 'MEGGER_FAIL' ? 'STATUS: GAGAL (< 1.0 MΩ)' : 'HAD MINIMUM MS IEC: 1.0 MΩ'}
          </text>
        </svg>
      );

    case 'rccb_test':
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full" aria-label="Ujian Pelantikan RCCB">
          <rect x="40" y="32" width="320" height="176" rx="10" fill="#111827" stroke="#334155" />
          <rect x="70" y="54" width="110" height="130" rx="6" fill="#1E293B" stroke="#38BDF8" strokeWidth="2" />
          <text x="125" y="84" textAnchor="middle" fill="#F8FAFC" fontSize="14" fontWeight="bold" fontFamily="JetBrains Mono">
            RCCB
          </text>
          <text x="125" y="106" textAnchor="middle" fill="#38BDF8" fontSize="13" fontFamily="JetBrains Mono">
            {highlight === 'RCCB_10MA' ? 'IΔn: 10 mA' : 'IΔn: 30 mA'}
          </text>
          <rect x="97" y="124" width="56" height="24" rx="4" fill="#DC2626" />
          <text x="125" y="140" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="bold" fontFamily="JetBrains Mono">
            TEST (T)
          </text>

          <g transform="translate(215, 65)">
            <text x="0" y="14" fill="#94A3B8" fontSize="11" fontFamily="JetBrains Mono">
              HAD MASA TRIP (1× IΔn):
            </text>
            <text x="0" y="42" fill="#10B981" fontSize="22" fontWeight="bold" fontFamily="JetBrains Mono">
              ≤ 300 ms
            </text>
            <text x="0" y="72" fill="#94A3B8" fontSize="11" fontFamily="JetBrains Mono">
              ARUS BOCOR (I_L ≠ I_N):
            </text>
            <text x="0" y="96" fill="#F59E0B" fontSize="13" fontFamily="JetBrains Mono">
              GELUNG TERAS BAKI TRIP
            </text>
          </g>
        </svg>
      );

    case 'dol_ladder':
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full" aria-label="Litar Kawalan Pemula DOL">
          <rect x="16" y="16" width="368" height="208" rx="8" fill="#0B1120" stroke="#334155" />
          {/* L & N Rails */}
          <line x1="40" y1="45" x2="360" y2="45" stroke="#D97706" strokeWidth="2.5" />
          <text x="26" y="49" fill="#F59E0B" fontSize="11" fontWeight="bold" fontFamily="JetBrains Mono">
            L
          </text>
          <line x1="40" y1="196" x2="360" y2="196" stroke="#3B82F6" strokeWidth="2.5" />
          <text x="26" y="200" fill="#60A5FA" fontSize="11" fontWeight="bold" fontFamily="JetBrains Mono">
            N
          </text>

          {/* Main Rung */}
          <line x1="80" y1="45" x2="80" y2="75" stroke="#CBD5E1" strokeWidth="2" />
          {/* OLR 95-96 */}
          <rect
            x="60"
            y="75"
            width="40"
            height="24"
            rx="3"
            fill="#1E293B"
            stroke={highlight === 'OLR_95_96' || highlight === 'OLR_TEST' ? '#F59E0B' : '#64748B'}
            strokeWidth="2"
          />
          <text x="80" y="91" textAnchor="middle" fill="#FDE68A" fontSize="9.5" fontFamily="JetBrains Mono">
            95-96
          </text>

          {/* Stop NC */}
          <line x1="100" y1="87" x2="140" y2="87" stroke="#CBD5E1" strokeWidth="2" />
          <rect
            x="140"
            y="75"
            width="46"
            height="24"
            rx="3"
            fill="#7F1D1D"
            stroke={highlight === 'PUSHBUTTONS' ? '#EF4444' : '#B91C1C'}
            strokeWidth="2"
          />
          <text x="163" y="91" textAnchor="middle" fill="#FECACA" fontSize="9.5" fontFamily="JetBrains Mono">
            STOP NC
          </text>

          {/* Start NO */}
          <line x1="186" y1="87" x2="220" y2="87" stroke="#CBD5E1" strokeWidth="2" />
          <rect
            x="220"
            y="75"
            width="52"
            height="24"
            rx="3"
            fill="#064E3B"
            stroke={highlight === 'PUSHBUTTONS' ? '#10B981' : '#059669'}
            strokeWidth="2"
          />
          <text x="246" y="91" textAnchor="middle" fill="#A7F3D0" fontSize="9.5" fontFamily="JetBrains Mono">
            START NO
          </text>

          {/* Hold-On 13-14 Parallel */}
          <path d="M 204 87 L 204 134 L 220 134" fill="none" stroke="#38BDF8" strokeWidth="2" />
          <rect
            x="220"
            y="122"
            width="52"
            height="24"
            rx="3"
            fill="#1E293B"
            stroke={highlight === 'HOLD_ON_13_14' ? '#38BDF8' : '#475569'}
            strokeWidth="2"
          />
          <text x="246" y="138" textAnchor="middle" fill="#7DD3FC" fontSize="9.5" fontFamily="JetBrains Mono">
            13-14 NO
          </text>
          <path d="M 272 134 L 288 134 L 288 87" fill="none" stroke="#38BDF8" strokeWidth="2" />

          {/* Contactor Coil A1-A2 */}
          <line x1="272" y1="87" x2="316" y2="87" stroke="#CBD5E1" strokeWidth="2" />
          <line x1="316" y1="87" x2="316" y2="140" stroke="#CBD5E1" strokeWidth="2" />
          <circle cx="316" cy="156" r="16" fill="#1E293B" stroke="#F59E0B" strokeWidth="2" />
          <text x="316" y="160" textAnchor="middle" fill="#FDE68A" fontSize="10" fontWeight="bold" fontFamily="JetBrains Mono">
            A1-A2
          </text>
          <line x1="316" y1="172" x2="316" y2="196" stroke="#CBD5E1" strokeWidth="2" />

          {/* OLR 97-98 Trip Lamp */}
          <text x="115" y="176" fill="#94A3B8" fontSize="9.5" fontFamily="JetBrains Mono">
            97-98 NO → LAMPU TRIP (AMBER)
          </text>
        </svg>
      );

    case 'motor_terminals':
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full" aria-label="Belitan & Terminal Motor 1-Fasa">
          <rect x="24" y="24" width="352" height="192" rx="10" fill="#0F172A" stroke="#334155" />
          {/* Running Winding */}
          <g transform="translate(54, 66)">
            <text x="0" y="0" fill="#38BDF8" fontSize="11" fontWeight="bold" fontFamily="JetBrains Mono">
              BELITAN LARIAN (U1 - U2) · R RENDAH
            </text>
            <path
              d="M 10 20 Q 25 4 40 20 T 70 20 T 100 20 T 130 20"
              fill="none"
              stroke="#38BDF8"
              strokeWidth="3"
            />
          </g>
          {/* Starting Winding + Capacitor */}
          <g transform="translate(54, 134)">
            <text x="0" y="0" fill="#F59E0B" fontSize="11" fontWeight="bold" fontFamily="JetBrains Mono">
              BELITAN MULA (Z1 - Z2) + KAPASITOR · R TINGGI
            </text>
            <path
              d="M 10 22 Q 22 8 34 22 T 58 22 T 82 22 T 106 22"
              fill="none"
              stroke="#F59E0B"
              strokeWidth="2.5"
            />
            {/* Capacitor symbol */}
            <line x1="106" y1="22" x2="145" y2="22" stroke="#F59E0B" strokeWidth="2" />
            <line x1="145" y1="10" x2="145" y2="34" stroke="#10B981" strokeWidth="3" />
            <line x1="157" y1="10" x2="157" y2="34" stroke="#10B981" strokeWidth="3" />
            <line x1="157" y1="22" x2="210" y2="22" stroke="#F59E0B" strokeWidth="2" />
            <text x="151" y="48" textAnchor="middle" fill="#6EE7B7" fontSize="10" fontFamily="JetBrains Mono">
              KAPASITOR (90°)
            </text>
          </g>
        </svg>
      );

    case 'fault_diagnosis':
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full" aria-label="Diagnosa Kerosakan Litar">
          <rect x="24" y="24" width="352" height="192" rx="10" fill="#111827" stroke="#334155" />
          <line x1="60" y1="74" x2="340" y2="74" stroke="#D97706" strokeWidth="3" />
          <text x="42" y="78" fill="#F59E0B" fontSize="12" fontFamily="JetBrains Mono">
            L
          </text>
          <line x1="60" y1="124" x2="340" y2="124" stroke="#3B82F6" strokeWidth="3" />
          <text x="42" y="128" fill="#60A5FA" fontSize="12" fontFamily="JetBrains Mono">
            N
          </text>
          <line x1="60" y1="174" x2="340" y2="174" stroke="#10B981" strokeWidth="3" strokeDasharray="8 4" />
          <text x="42" y="178" fill="#34D399" fontSize="12" fontFamily="JetBrains Mono">
            E
          </text>

          {highlight === 'SHORT_L_N' && (
            <g>
              <line x1="210" y1="74" x2="210" y2="124" stroke="#EF4444" strokeWidth="4" />
              <circle cx="210" cy="99" r="16" fill="#EF4444" fillOpacity="0.25" stroke="#EF4444" />
              <text x="236" y="103" fill="#FCA5A5" fontSize="11" fontWeight="bold" fontFamily="JetBrains Mono">
                R = 0.2 Ω (PINTAS!)
              </text>
            </g>
          )}

          {(highlight === 'NEUTRAL_EARTH' || highlight === 'EARTH_LEAK') && (
            <g>
              <line
                x1="210"
                y1={highlight === 'EARTH_LEAK' ? 74 : 124}
                x2="210"
                y2="174"
                stroke="#F59E0B"
                strokeWidth="3.5"
                strokeDasharray="4 3"
              />
              <text x="224" y="154" fill="#FDE68A" fontSize="11" fontWeight="bold" fontFamily="JetBrains Mono">
                {highlight === 'EARTH_LEAK' ? 'ARUS BOCOR → BUMI' : 'SENTUHAN N–E (RCCB TRIP)'}
              </text>
            </g>
          )}

          {highlight === 'BROKEN_RING' && (
            <g>
              <rect x="195" y="64" width="30" height="20" fill="#111827" />
              <text x="210" y="56" textAnchor="middle" fill="#EF4444" fontSize="11" fontWeight="bold" fontFamily="JetBrains Mono">
                GELUNG TERPUTUS (r1 = OL)
              </text>
            </g>
          )}
        </svg>
      );

    case 'loto_safety':
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full" aria-label="Keselamatan LOTO dan PPE">
          <rect x="30" y="26" width="340" height="188" rx="10" fill="#1E293B" stroke="#F59E0B" strokeWidth="1.8" />
          <path d="M 110 100 V 78 A 24 24 0 0 1 158 78 V 100" fill="none" stroke="#CBD5E1" strokeWidth="6" />
          <rect x="96" y="100" width="76" height="62" rx="8" fill="#DC2626" stroke="#FCA5A5" strokeWidth="2" />
          <text x="134" y="136" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold" fontFamily="JetBrains Mono">
            LOTO
          </text>
          <g transform="translate(198, 72)">
            <text x="0" y="12" fill="#FDE68A" fontSize="12" fontWeight="bold" fontFamily="JetBrains Mono">
              1. MATI & KUNCI PEMENCIL
            </text>
            <text x="0" y="42" fill="#E2E8F0" fontSize="11" fontFamily="JetBrains Mono">
              2. TAG AMARAN JURUELEKTRIK
            </text>
            <text x="0" y="72" fill="#34D399" fontSize="11" fontWeight="bold" fontFamily="JetBrains Mono">
              3. PROVE–TEST–PROVE (0V)
            </text>
            <text x="0" y="102" fill="#94A3B8" fontSize="10" fontFamily="JetBrains Mono">
              1 ORANG · 1 KUNCI KESELAMATAN
            </text>
          </g>
        </svg>
      );

    case 'clamp_meter':
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full" aria-label="Pengukuran Arus Clamp Meter">
          <rect x="40" y="24" width="320" height="192" rx="10" fill="#0F172A" stroke="#334155" />
          {/* Conductor through jaw */}
          <line x1="60" y1="84" x2="340" y2="84" stroke="#D97706" strokeWidth="6" />
          <ellipse cx="185" cy="84" rx="34" ry="42" fill="none" stroke="#38BDF8" strokeWidth="6" />
          <rect x="145" y="128" width="80" height="72" rx="6" fill="#1E293B" stroke="#475569" strokeWidth="2" />
          <rect x="155" y="138" width="60" height="28" rx="3" fill="#090E1A" />
          <text x="185" y="157" textAnchor="middle" fill="#10B981" fontSize="14" fontWeight="bold" fontFamily="JetBrains Mono">
            {highlight === 'INRUSH_CURRENT' ? '48.5 A' : '8.4 A'}
          </text>
          <text x="275" y="156" fill="#CBD5E1" fontSize="10.5" fontFamily="JetBrains Mono">
            KEPIT 1 WAYAR
          </text>
          <text x="275" y="174" fill="#94A3B8" fontSize="10" fontFamily="JetBrains Mono">
            FASA SAHAJA
          </text>
        </svg>
      );

    case 'cable_calculation':
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full" aria-label="Formula Pengiraan Beban & Kabel">
          <rect x="28" y="24" width="344" height="192" rx="10" fill="#0F172A" stroke="#334155" />
          <text x="50" y="64" fill="#F59E0B" fontSize="13" fontWeight="bold" fontFamily="JetBrains Mono">
            FORMULA KEJURUTERAAN F432-005-2
          </text>
          <rect x="48" y="82" width="304" height="44" rx="6" fill="#1E293B" />
          <text x="200" y="109" textAnchor="middle" fill="#F8FAFC" fontSize="15" fontWeight="bold" fontFamily="JetBrains Mono">
            P = V × I × cos φ · I = P / V
          </text>
          <text x="50" y="156" fill="#94A3B8" fontSize="11" fontFamily="JetBrains Mono">
            • Susutan Voltan Maksimum: ≤ 4% (9.6V @ 240V)
          </text>
          <text x="50" y="180" fill="#94A3B8" fontSize="11" fontFamily="JetBrains Mono">
            • Faktor Ruang Konduit: ≤ 45% (Basi Panjang +10%)
          </text>
        </svg>
      );

    case 'three_phase_supply':
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full" aria-label="Sistem Tiga Fasa 415V">
          <rect x="20" y="18" width="360" height="204" rx="8" fill="#0B1120" stroke="#334155" />
          {/* 3 Phase Busbars + Neutral */}
          <line x1="48" y1="54" x2="352" y2="54" stroke="#B45309" strokeWidth="4" />
          <text x="30" y="58" fill="#F59E0B" fontSize="11" fontWeight="bold" fontFamily="JetBrains Mono">L1</text>

          <line x1="48" y1="84" x2="352" y2="84" stroke="#64748B" strokeWidth="4" />
          <text x="30" y="88" fill="#CBD5E1" fontSize="11" fontWeight="bold" fontFamily="JetBrains Mono">L2</text>

          <line x1="48" y1="114" x2="352" y2="114" stroke="#94A3B8" strokeWidth="4" />
          <text x="30" y="118" fill="#94A3B8" fontSize="11" fontWeight="bold" fontFamily="JetBrains Mono">L3</text>

          <line x1="48" y1="144" x2="352" y2="144" stroke="#2563EB" strokeWidth="3.5" />
          <text x="30" y="148" fill="#60A5FA" fontSize="11" fontWeight="bold" fontFamily="JetBrains Mono">N</text>

          <line x1="48" y1="172" x2="352" y2="172" stroke="#10B981" strokeWidth="3" strokeDasharray="7 4" />
          <text x="30" y="176" fill="#34D399" fontSize="11" fontWeight="bold" fontFamily="JetBrains Mono">E</text>

          {/* Measurement & MCCB Box */}
          <rect x="220" y="38" width="122" height="88" rx="6" fill="#1E293B" stroke="#38BDF8" strokeWidth="1.5" />
          <text x="281" y="64" textAnchor="middle" fill="#F8FAFC" fontSize="11" fontWeight="bold" fontFamily="JetBrains Mono">
            VL (L–L): 415V
          </text>
          <text x="281" y="84" textAnchor="middle" fill="#7DD3FC" fontSize="11" fontWeight="bold" fontFamily="JetBrains Mono">
            VP (L–N): 240V
          </text>
          <text x="281" y="106" textAnchor="middle" fill="#FDE68A" fontSize="10" fontFamily="JetBrains Mono">
            VL = √3 × VP
          </text>

          <text x="200" y="204" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="JetBrains Mono">
            {highlight === 'PHASE_SEQ'
              ? 'URUTAN FASA PIAWAI: L1 → L2 → L3 (ARAH JAM)'
              : highlight === 'SWA_CABLE'
              ? 'PENAMATAN KABEL PVC/SWA/PVC + GLAND & EARTH TAG'
              : 'PALANG BAS 3-FASA 4-DAWAI · SSB / MCCB / CT'}
          </text>
        </svg>
      );

    case 'star_delta_starter':
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full" aria-label="Pemula Bintang-Delta (Star-Delta)">
          <rect x="18" y="18" width="364" height="204" rx="8" fill="#0B1120" stroke="#334155" />
          {/* Three Contactors */}
          <rect x="40" y="42" width="84" height="58" rx="5" fill="#1E293B" stroke="#F59E0B" strokeWidth="2" />
          <text x="82" y="66" textAnchor="middle" fill="#FDE68A" fontSize="11" fontWeight="bold" fontFamily="JetBrains Mono">K1 MAIN</text>
          <text x="82" y="84" textAnchor="middle" fill="#94A3B8" fontSize="9.5" fontFamily="JetBrains Mono">U1 V1 W1</text>

          <rect x="158" y="42" width="84" height="58" rx="5" fill="#1E293B" stroke="#38BDF8" strokeWidth="2" />
          <text x="200" y="66" textAnchor="middle" fill="#7DD3FC" fontSize="11" fontWeight="bold" fontFamily="JetBrains Mono">K2 DELTA</text>
          <text x="200" y="84" textAnchor="middle" fill="#94A3B8" fontSize="9.5" fontFamily="JetBrains Mono">Larian (Δ)</text>

          <rect x="276" y="42" width="84" height="58" rx="5" fill="#1E293B" stroke="#10B981" strokeWidth="2" />
          <text x="318" y="66" textAnchor="middle" fill="#6EE7B7" fontSize="11" fontWeight="bold" fontFamily="JetBrains Mono">K3 STAR</text>
          <text x="318" y="84" textAnchor="middle" fill="#94A3B8" fontSize="9.5" fontFamily="JetBrains Mono">Mula (Y)</text>

          {/* Interlock line */}
          <line x1="242" y1="71" x2="276" y2="71" stroke="#EF4444" strokeWidth="2" strokeDasharray="4 2" />
          <text x="259" y="34" textAnchor="middle" fill="#FCA5A5" fontSize="9" fontWeight="bold" fontFamily="JetBrains Mono">
            INTERLOCK K2 ↔ K3
          </text>

          {/* Motor Block */}
          <rect x="60" y="130" width="280" height="46" rx="6" fill="#0F172A" stroke="#475569" />
          <text x="200" y="150" textAnchor="middle" fill="#F8FAFC" fontSize="11" fontWeight="bold" fontFamily="JetBrains Mono">
            MOTOR 6-TERMINAL: U1·V1·W1 | W2·U2·V2
          </text>
          <text x="200" y="166" textAnchor="middle" fill="#F59E0B" fontSize="9.5" fontFamily="JetBrains Mono">
            ARUS MULA = 1/3 DOL · PELARASAN OLR = 0.58 × FLC
          </text>
          <text x="200" y="202" textAnchor="middle" fill="#94A3B8" fontSize="9.5" fontFamily="JetBrains Mono">
            K1 + K3 (MULA) → PEMASA TAMAT → K1 + K2 (LARIAN PENUH)
          </text>
        </svg>
      );

    case 'forward_reverse':
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full" aria-label="Pemula Mara Songsang 3-Fasa">
          <rect x="20" y="18" width="360" height="204" rx="8" fill="#0B1120" stroke="#334155" />
          <rect x="44" y="46" width="122" height="72" rx="6" fill="#1E293B" stroke="#10B981" strokeWidth="2" />
          <text x="105" y="72" textAnchor="middle" fill="#6EE7B7" fontSize="12" fontWeight="bold" fontFamily="JetBrains Mono">
            K1 MARA (FWD)
          </text>
          <text x="105" y="92" textAnchor="middle" fill="#CBD5E1" fontSize="10" fontFamily="JetBrains Mono">
            L1 → L2 → L3
          </text>

          <rect x="234" y="46" width="122" height="72" rx="6" fill="#1E293B" stroke="#F59E0B" strokeWidth="2" />
          <text x="295" y="72" textAnchor="middle" fill="#FDE68A" fontSize="12" fontWeight="bold" fontFamily="JetBrains Mono">
            K2 SONGSANG (REV)
          </text>
          <text x="295" y="92" textAnchor="middle" fill="#CBD5E1" fontSize="10" fontFamily="JetBrains Mono">
            L3 → L2 → L1
          </text>

          <line x1="166" y1="82" x2="234" y2="82" stroke="#EF4444" strokeWidth="2.5" strokeDasharray="5 3" />
          <text x="200" y="70" textAnchor="middle" fill="#FCA5A5" fontSize="9.5" fontWeight="bold" fontFamily="JetBrains Mono">
            SALING KUNCI
          </text>
          <text x="200" y="102" textAnchor="middle" fill="#FCA5A5" fontSize="9" fontFamily="JetBrains Mono">
            NC + MEKANIKAL
          </text>

          <rect x="44" y="144" width="312" height="52" rx="6" fill="#0F172A" stroke="#334155" />
          <text x="200" y="167" textAnchor="middle" fill="#38BDF8" fontSize="11" fontWeight="bold" fontFamily="JetBrains Mono">
            TUKAR MANA-MANA 2 FASA SAHAJA (L1 ↔ L3)
          </text>
          <text x="200" y="184" textAnchor="middle" fill="#94A3B8" fontSize="9.5" fontFamily="JetBrains Mono">
            ELAK LITAR PINTAS FASA KE FASA 415V
          </text>
        </svg>
      );

    case 'power_factor':
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full" aria-label="Segitiga Kuasa & Faktor Kuasa APFC">
          <rect x="20" y="18" width="360" height="204" rx="8" fill="#0B1120" stroke="#334155" />
          {/* Power Triangle */}
          <polygon points="56,162 230,162 230,62" fill="#1E293B" fillOpacity="0.6" stroke="#38BDF8" strokeWidth="2" />
          <line x1="56" y1="162" x2="230" y2="162" stroke="#10B981" strokeWidth="3.5" />
          <line x1="230" y1="162" x2="230" y2="62" stroke="#F59E0B" strokeWidth="3.5" />
          <text x="143" y="178" textAnchor="middle" fill="#6EE7B7" fontSize="10.5" fontWeight="bold" fontFamily="JetBrains Mono">
            kW (Kuasa Aktif, P)
          </text>
          <text x="240" y="114" fill="#FDE68A" fontSize="10.5" fontWeight="bold" fontFamily="JetBrains Mono">
            kVAR (Q)
          </text>
          <text x="122" y="102" fill="#7DD3FC" fontSize="10.5" fontWeight="bold" fontFamily="JetBrains Mono">
            kVA (S)
          </text>
          <text x="86" y="152" fill="#CBD5E1" fontSize="10" fontFamily="JetBrains Mono">
            φ
          </text>

          <rect x="242" y="138" width="124" height="58" rx="5" fill="#0F172A" stroke="#334155" />
          <text x="304" y="158" textAnchor="middle" fill="#F59E0B" fontSize="10" fontWeight="bold" fontFamily="JetBrains Mono">
            SASARAN: ≥ 0.85
          </text>
          <text x="304" y="174" textAnchor="middle" fill="#CBD5E1" fontSize="9" fontFamily="JetBrains Mono">
            Qc = P(tan φ1 − tan φ2)
          </text>
          <text x="304" y="188" textAnchor="middle" fill="#94A3B8" fontSize="8.5" fontFamily="JetBrains Mono">
            APFC + DETUNED 7%
          </text>
        </svg>
      );

    case 'hv_substation':
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full" aria-label="Pencawang Pengubah 11kV/415V & ACB">
          <rect x="18" y="18" width="364" height="204" rx="8" fill="#0B1120" stroke="#334155" />
          {/* Transformer 11kV / 415V */}
          <text x="64" y="54" textAnchor="middle" fill="#FCA5A5" fontSize="11" fontWeight="bold" fontFamily="JetBrains Mono">
            11 kV (HV)
          </text>
          <circle cx="64" cy="96" r="24" fill="none" stroke="#EF4444" strokeWidth="2.5" />
          <circle cx="64" cy="128" r="24" fill="none" stroke="#F59E0B" strokeWidth="2.5" />
          <text x="64" y="172" textAnchor="middle" fill="#FDE68A" fontSize="10.5" fontWeight="bold" fontFamily="JetBrains Mono">
            Dyn11 · BUCHHOLZ
          </text>

          <line x1="88" y1="128" x2="155" y2="128" stroke="#F59E0B" strokeWidth="3" />

          {/* CT + OC/EF Relay */}
          <circle cx="174" cy="128" r="14" fill="none" stroke="#38BDF8" strokeWidth="2.5" />
          <text x="174" y="104" textAnchor="middle" fill="#7DD3FC" fontSize="9.5" fontWeight="bold" fontFamily="JetBrains Mono">
            CT (SHORT LINK)
          </text>

          <line x1="188" y1="128" x2="232" y2="128" stroke="#F59E0B" strokeWidth="3" />

          {/* ACB Box */}
          <rect x="232" y="76" width="128" height="92" rx="6" fill="#1E293B" stroke="#10B981" strokeWidth="2" />
          <text x="296" y="102" textAnchor="middle" fill="#F8FAFC" fontSize="12" fontWeight="bold" fontFamily="JetBrains Mono">
            ACB · MSB 415V
          </text>
          <text x="296" y="122" textAnchor="middle" fill="#6EE7B7" fontSize="10" fontFamily="JetBrains Mono">
            GEGANTI OC + EF (IDMT)
          </text>
          <text x="296" y="142" textAnchor="middle" fill="#CBD5E1" fontSize="9.5" fontFamily="JetBrains Mono">
            SERVICE · TEST · ISOLATED
          </text>
          <text x="296" y="158" textAnchor="middle" fill="#F59E0B" fontSize="9" fontFamily="JetBrains Mono">
            SHUNT TRIP + UVR
          </text>

          <text x="200" y="204" textAnchor="middle" fill="#94A3B8" fontSize="9.5" fontFamily="JetBrains Mono">
            PENCAWANG 11kV/415V · DISKRIMINASI PERLINDUNGAN & PTW
          </text>
        </svg>
      );

    case 'plc_vfd_solar':
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full" aria-label="Automasi PLC, VFD dan Solar PV">
          <rect x="18" y="18" width="364" height="204" rx="8" fill="#0B1120" stroke="#334155" />
          {/* PLC Ladder Box */}
          <rect x="34" y="40" width="154" height="84" rx="6" fill="#1E293B" stroke="#38BDF8" strokeWidth="1.8" />
          <text x="111" y="60" textAnchor="middle" fill="#7DD3FC" fontSize="10.5" fontWeight="bold" fontFamily="JetBrains Mono">
            PLC LADDER LOGIC
          </text>
          <text x="111" y="82" textAnchor="middle" fill="#E2E8F0" fontSize="10" fontFamily="JetBrains Mono">
            ─| |─ X1 ─|/|─ X2 ─(Y0)
          </text>
          <text x="111" y="104" textAnchor="middle" fill="#94A3B8" fontSize="9" fontFamily="JetBrains Mono">
            E-STOP NC FAIL-SAFE · TON
          </text>

          {/* VFD Box */}
          <rect x="210" y="40" width="154" height="84" rx="6" fill="#1E293B" stroke="#F59E0B" strokeWidth="1.8" />
          <text x="287" y="60" textAnchor="middle" fill="#FDE68A" fontSize="10.5" fontWeight="bold" fontFamily="JetBrains Mono">
            VFD / INVERTER
          </text>
          <text x="287" y="82" textAnchor="middle" fill="#E2E8F0" fontSize="10" fontFamily="JetBrains Mono">
            ns = 120f / p · V/f MALAR
          </text>
          <text x="287" y="104" textAnchor="middle" fill="#94A3B8" fontSize="9" fontFamily="JetBrains Mono">
            DC BUS ~587V · P ∝ N³
          </text>

          {/* Solar + ATS Bar */}
          <rect x="34" y="142" width="330" height="58" rx="6" fill="#0F172A" stroke="#10B981" strokeWidth="1.8" />
          <text x="199" y="166" textAnchor="middle" fill="#6EE7B7" fontSize="11" fontWeight="bold" fontFamily="JetBrains Mono">
            SOLAR PV (ANTI-ISLANDING + DC ISOLATOR)
          </text>
          <text x="199" y="184" textAnchor="middle" fill="#CBD5E1" fontSize="9.5" fontFamily="JetBrains Mono">
            ATS INTERLOCK: TNB ↔ GENSET (TIADA REVERSE POWER)
          </text>
        </svg>
      );

    case 'overhead_line':
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full" aria-label="Sistem Talian Atas Voltan Rendah">
          <rect x="18" y="18" width="364" height="204" rx="8" fill="#0B1120" stroke="#334155" />
          {/* Two poles */}
          <rect x="64" y="54" width="12" height="140" fill="#64748B" />
          <rect x="314" y="54" width="12" height="140" fill="#64748B" />
          {/* Stay wire */}
          <line x1="64" y1="68" x2="28" y2="194" stroke="#94A3B8" strokeWidth="2" strokeDasharray="5 3" />
          <text x="44" y="138" textAnchor="middle" fill="#FDE68A" fontSize="9" fontFamily="JetBrains Mono">STAY</text>
          {/* ABC Insulated Twisted Cable */}
          <path d="M 76 74 Q 195 102 314 74" fill="none" stroke="#F59E0B" strokeWidth="4" />
          <path d="M 76 80 Q 195 108 314 80" fill="none" stroke="#38BDF8" strokeWidth="2.5" />
          {/* Clearance arrow */}
          <line x1="195" y1="96" x2="195" y2="188" stroke="#10B981" strokeWidth="1.5" strokeDasharray="4 3" />
          <rect x="122" y="128" width="146" height="36" rx="4" fill="#1E293B" stroke="#10B981" />
          <text x="195" y="144" textAnchor="middle" fill="#6EE7B7" fontSize="9.5" fontWeight="bold" fontFamily="JetBrains Mono">
            KELEGAAN JALAN: ≥ 5.5m
          </text>
          <text x="195" y="158" textAnchor="middle" fill="#CBD5E1" fontSize="8.5" fontFamily="JetBrains Mono">
            KABEL ABC XLPE + PENGGANTUNG
          </text>
          <line x1="22" y1="194" x2="378" y2="194" stroke="#475569" strokeWidth="2" />
        </svg>
      );

    case 'acmv_control':
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full" aria-label="Kawalan Sistem ACMV">
          <rect x="18" y="18" width="364" height="204" rx="8" fill="#0B1120" stroke="#334155" />
          <rect x="34" y="42" width="102" height="68" rx="6" fill="#1E293B" stroke="#38BDF8" strokeWidth="2" />
          <text x="85" y="68" textAnchor="middle" fill="#7DD3FC" fontSize="11" fontWeight="bold" fontFamily="JetBrains Mono">AHU BLOWER</text>
          <text x="85" y="88" textAnchor="middle" fill="#CBD5E1" fontSize="9" fontFamily="JetBrains Mono">Airflow Switch</text>

          <line x1="136" y1="76" x2="162" y2="76" stroke="#F59E0B" strokeWidth="2.5" />
          <rect x="162" y="42" width="104" height="68" rx="6" fill="#1E293B" stroke="#F59E0B" strokeWidth="2" />
          <text x="214" y="68" textAnchor="middle" fill="#FDE68A" fontSize="11" fontWeight="bold" fontFamily="JetBrains Mono">PEMAMPAT</text>
          <text x="214" y="88" textAnchor="middle" fill="#CBD5E1" fontSize="9" fontFamily="JetBrains Mono">HP / LP Cut-out</text>

          <line x1="266" y1="76" x2="290" y2="76" stroke="#10B981" strokeWidth="2.5" />
          <rect x="290" y="42" width="76" height="68" rx="6" fill="#1E293B" stroke="#10B981" strokeWidth="2" />
          <text x="328" y="68" textAnchor="middle" fill="#6EE7B7" fontSize="10.5" fontWeight="bold" fontFamily="JetBrains Mono">CONDENSER</text>
          <text x="328" y="88" textAnchor="middle" fill="#CBD5E1" fontSize="9" fontFamily="JetBrains Mono">Thermostat</text>

          <rect x="34" y="136" width="332" height="60" rx="6" fill="#0F172A" stroke="#334155" />
          <text x="200" y="160" textAnchor="middle" fill="#F8FAFC" fontSize="10.5" fontWeight="bold" fontFamily="JetBrains Mono">
            DIAGNOSA ACMV: INTERLOCK AHU · HP/LP SWITCH · MOTOR BLOWER
          </text>
          <text x="200" y="178" textAnchor="middle" fill="#94A3B8" fontSize="9.5" fontFamily="JetBrains Mono">
            MOTOR KIPAS KONDENSER MATI → TEKANAN TINGGI (HP TRIP)
          </text>
        </svg>
      );

    case 'soft_starter':
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full" aria-label="Pemula Lembut (Soft Starter)">
          <rect x="18" y="18" width="364" height="204" rx="8" fill="#0B1120" stroke="#334155" />
          <rect x="44" y="42" width="144" height="74" rx="6" fill="#1E293B" stroke="#F59E0B" strokeWidth="2" />
          <text x="116" y="66" textAnchor="middle" fill="#FDE68A" fontSize="11" fontWeight="bold" fontFamily="JetBrains Mono">SCR / THYRISTOR</text>
          <text x="116" y="86" textAnchor="middle" fill="#CBD5E1" fontSize="9.5" fontFamily="JetBrains Mono">Kawalan Sudut Nyala</text>
          <text x="116" y="102" textAnchor="middle" fill="#38BDF8" fontSize="9" fontFamily="JetBrains Mono">Ramp Up → Ramp Down</text>

          <rect x="212" y="42" width="144" height="74" rx="6" fill="#1E293B" stroke="#10B981" strokeWidth="2" />
          <text x="284" y="66" textAnchor="middle" fill="#6EE7B7" fontSize="11" fontWeight="bold" fontFamily="JetBrains Mono">BYPASS CONTACTOR</text>
          <text x="284" y="86" textAnchor="middle" fill="#CBD5E1" fontSize="9.5" fontFamily="JetBrains Mono">Tutup Selepas Kelajuan</text>
          <text x="284" y="102" textAnchor="middle" fill="#10B981" fontSize="9" fontFamily="JetBrains Mono">Kurang Haba SCR</text>

          <polyline points="48,186 112,186 196,138 352,138" fill="none" stroke="#38BDF8" strokeWidth="3" />
          <text x="200" y="204" textAnchor="middle" fill="#94A3B8" fontSize="9.5" fontFamily="JetBrains Mono">
            VOLTAN NAIK BERANSUR (30%→100%) · ELAK WATER HAMMER PAM
          </text>
        </svg>
      );

    case 'dc_motor':
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full" aria-label="Sistem Motor Arus Terus (DC)">
          <rect x="18" y="18" width="364" height="204" rx="8" fill="#0B1120" stroke="#334155" />
          <circle cx="115" cy="108" r="38" fill="#1E293B" stroke="#F59E0B" strokeWidth="2.5" />
          <text x="115" y="104" textAnchor="middle" fill="#FDE68A" fontSize="12" fontWeight="bold" fontFamily="JetBrains Mono">ARMATUR</text>
          <text x="115" y="122" textAnchor="middle" fill="#CBD5E1" fontSize="10" fontFamily="JetBrains Mono">A1 – A2</text>
          <rect x="70" y="98" width="12" height="20" fill="#94A3B8" />
          <rect x="148" y="98" width="12" height="20" fill="#94A3B8" />

          <rect x="206" y="64" width="144" height="84" rx="6" fill="#1E293B" stroke="#38BDF8" strokeWidth="2" />
          <text x="278" y="88" textAnchor="middle" fill="#7DD3FC" fontSize="11" fontWeight="bold" fontFamily="JetBrains Mono">MEDAN (F1 – F2)</text>
          <text x="278" y="108" textAnchor="middle" fill="#CBD5E1" fontSize="9.5" fontFamily="JetBrains Mono">Shunt / Series / Compound</text>
          <text x="278" y="128" textAnchor="middle" fill="#EF4444" fontSize="9" fontWeight="bold" fontFamily="JetBrains Mono">ELAK MEDAN TERBUKA!</text>

          <text x="200" y="200" textAnchor="middle" fill="#94A3B8" fontSize="9.5" fontFamily="JetBrains Mono">
            KOMUTATOR + BERUS KARBON · N ∝ (V − IaRa) / Φ
          </text>
        </svg>
      );

    case 'diesel_genset_sync':
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full" aria-label="Penjana Diesel & Penyegerakan">
          <rect x="18" y="18" width="364" height="204" rx="8" fill="#0B1120" stroke="#334155" />
          <rect x="34" y="42" width="140" height="72" rx="6" fill="#1E293B" stroke="#F59E0B" strokeWidth="2" />
          <text x="104" y="66" textAnchor="middle" fill="#FDE68A" fontSize="11" fontWeight="bold" fontFamily="JetBrains Mono">GENSET 1 (AVR/GOV)</text>
          <text x="104" y="88" textAnchor="middle" fill="#CBD5E1" fontSize="9.5" fontFamily="JetBrains Mono">415V · 50.0 Hz · L1-L2-L3</text>

          <rect x="226" y="42" width="140" height="72" rx="6" fill="#1E293B" stroke="#10B981" strokeWidth="2" />
          <text x="296" y="66" textAnchor="middle" fill="#6EE7B7" fontSize="11" fontWeight="bold" fontFamily="JetBrains Mono">BAS / GENSET 2</text>
          <text x="296" y="88" textAnchor="middle" fill="#CBD5E1" fontSize="9.5" fontFamily="JetBrains Mono">415V · 50.0 Hz · L1-L2-L3</text>

          <circle cx="200" cy="78" r="18" fill="#0F172A" stroke="#38BDF8" strokeWidth="2" />
          <text x="200" y="82" textAnchor="middle" fill="#7DD3FC" fontSize="9.5" fontWeight="bold" fontFamily="JetBrains Mono">SYNC</text>

          <rect x="34" y="138" width="332" height="58" rx="6" fill="#0F172A" stroke="#334155" />
          <text x="200" y="160" textAnchor="middle" fill="#F8FAFC" fontSize="10.5" fontWeight="bold" fontFamily="JetBrains Mono">
            4 SYARAT PENYEGERAKAN (SYNCHRONISING):
          </text>
          <text x="200" y="178" textAnchor="middle" fill="#FDE68A" fontSize="9.5" fontFamily="JetBrains Mono">
            VOLTAN SAMA · FREKUENSI SAMA · URUTAN FASA · SUDUT FASA 0°
          </text>
        </svg>
      );

    case 'ups_battery':
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full" aria-label="Sistem UPS & Pengecas Bateri">
          <rect x="18" y="18" width="364" height="204" rx="8" fill="#0B1120" stroke="#334155" />
          <rect x="34" y="54" width="90" height="56" rx="5" fill="#1E293B" stroke="#F59E0B" strokeWidth="2" />
          <text x="79" y="78" textAnchor="middle" fill="#FDE68A" fontSize="10.5" fontWeight="bold" fontFamily="JetBrains Mono">RECTIFIER</text>
          <text x="79" y="96" textAnchor="middle" fill="#CBD5E1" fontSize="9" fontFamily="JetBrains Mono">AC → DC</text>

          <line x1="124" y1="82" x2="154" y2="82" stroke="#38BDF8" strokeWidth="2.5" />
          <rect x="154" y="54" width="92" height="56" rx="5" fill="#1E293B" stroke="#10B981" strokeWidth="2" />
          <text x="200" y="78" textAnchor="middle" fill="#6EE7B7" fontSize="10.5" fontWeight="bold" fontFamily="JetBrains Mono">INVERTER</text>
          <text x="200" y="96" textAnchor="middle" fill="#CBD5E1" fontSize="9" fontFamily="JetBrains Mono">DC → AC Tulen</text>

          <line x1="246" y1="82" x2="276" y2="82" stroke="#10B981" strokeWidth="2.5" />
          <rect x="276" y="54" width="90" height="56" rx="5" fill="#1E293B" stroke="#38BDF8" strokeWidth="2" />
          <text x="321" y="78" textAnchor="middle" fill="#7DD3FC" fontSize="10" fontWeight="bold" fontFamily="JetBrains Mono">STATIC SWITCH</text>
          <text x="321" y="96" textAnchor="middle" fill="#CBD5E1" fontSize="9" fontFamily="JetBrains Mono">Beban Kritikal</text>

          <line x1="139" y1="82" x2="139" y2="146" stroke="#F59E0B" strokeWidth="2" />
          <rect x="86" y="146" width="228" height="48" rx="6" fill="#0F172A" stroke="#F59E0B" strokeWidth="1.5" />
          <text x="200" y="168" textAnchor="middle" fill="#FDE68A" fontSize="10.5" fontWeight="bold" fontFamily="JetBrains Mono">
            BANK BATERI (FLOAT / BOOST CHARGE)
          </text>
          <text x="200" y="184" textAnchor="middle" fill="#94A3B8" fontSize="9" fontFamily="JetBrains Mono">
            ONLINE DOUBLE-CONVERSION · ZERO TRANSFER TIME (0 ms)
          </text>
        </svg>
      );

    case 'layout_plan':
    default:
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full" aria-label="Pelan Susun Atur Pendawaian">
          <rect x="26" y="20" width="348" height="200" rx="6" fill="#0B162C" stroke="#38BDF8" strokeWidth="1.5" />
          {/* Architectural room walls */}
          <rect x="52" y="40" width="220" height="135" fill="none" stroke="#94A3B8" strokeWidth="2.5" />
          <line x1="160" y1="40" x2="160" y2="175" stroke="#94A3B8" strokeWidth="2" />
          {/* Lamp point */}
          <circle cx="106" cy="106" r="12" fill="none" stroke="#F59E0B" strokeWidth="2" />
          <line x1="97" y1="97" x2="115" y2="115" stroke="#F59E0B" strokeWidth="2" />
          <line x1="115" y1="97" x2="97" y2="115" stroke="#F59E0B" strokeWidth="2" />
          {/* Ring circuit visual */}
          <rect x="180" y="64" width="72" height="86" fill="none" stroke="#10B981" strokeWidth="1.8" strokeDasharray="5 3" />
          {/* Title Block */}
          <rect x="282" y="148" width="84" height="64" fill="#1E293B" stroke="#F59E0B" strokeWidth="1.5" />
          <text x="324" y="172" textAnchor="middle" fill="#FDE68A" fontSize="9.5" fontWeight="bold" fontFamily="JetBrains Mono">
            BLOK TAJUK
          </text>
          <text x="324" y="190" textAnchor="middle" fill="#CBD5E1" fontSize="9" fontFamily="JetBrains Mono">
            SKALA 1:50
          </text>
          <text x="324" y="204" textAnchor="middle" fill="#94A3B8" fontSize="8" fontFamily="JetBrains Mono">
            MS IEC / ST
          </text>
        </svg>
      );
  }
}
