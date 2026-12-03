import { MONSTER_SCALE, type MonsterKind } from '../game/world';

const BEAR_UPPER_TEETH = Array.from({ length: 9 }, (_, i) => -64 + i * 16);
const BEAR_LOWER_TEETH = Array.from({ length: 8 }, (_, i) => -56 + i * 16);

export function MonsterDefs() {
  return (
    <defs>
      <filter id="eyeGlow" x="-100%" y="-100%" width="300%" height="300%">
        <feGaussianBlur stdDeviation="3" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      <filter id="softGlow" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="12" />
      </filter>
      <filter id="rough" x="-20%" y="-20%" width="140%" height="140%">
        <feTurbulence type="fractalNoise" baseFrequency="0.09" numOctaves="2" seed="4" result="noise" />
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="9" xChannelSelector="R" yChannelSelector="G" />
      </filter>
      <radialGradient id="eyeRed" cx="50%" cy="50%" r="50%">
        <stop offset="0" stopColor="#fff3c4" />
        <stop offset="0.35" stopColor="#ffb020" />
        <stop offset="0.75" stopColor="#c01010" />
        <stop offset="1" stopColor="#2a0000" />
      </radialGradient>
      <linearGradient id="fur" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#4c2a3a" />
        <stop offset="1" stopColor="#1a0c13" />
      </linearGradient>
      <linearGradient id="porcelain" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#e8dfd6" />
        <stop offset="1" stopColor="#7d6c78" />
      </linearGradient>
      <linearGradient id="shadowBody" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#0e0914" />
        <stop offset="1" stopColor="#010102" />
      </linearGradient>
    </defs>
  );
}

function Bear() {
  return (
    <g className="mon">
      <g className="sway">
        <path d="M-72 58 C-128 76 -146 140 -136 214" fill="none" stroke="#2a1620" strokeWidth={22} strokeLinecap="round" />
        <path d="M-136 214 l-10 26 M-136 214 l-3 28 M-136 214 l5 26" stroke="#cfc2a4" strokeWidth={4} strokeLinecap="round" />
        <path d="M72 58 C126 84 140 150 124 206" fill="none" stroke="#2a1620" strokeWidth={22} strokeLinecap="round" />
        <path d="M124 206 l10 26 M124 206 l3 28 M124 206 l-5 26" stroke="#cfc2a4" strokeWidth={4} strokeLinecap="round" />

        <path
          d="M-70 40 L-96 122 L-80 186 L-30 176 L0 192 L38 178 L86 188 L98 118 L72 40 Z"
          fill="url(#fur)"
          filter="url(#rough)"
        />
        <path d="M-20 64 L-6 116 L-24 150 L6 124 L14 170 L28 74 Z" fill="#cdbd9a" />
        <path d="M-12 84 L-4 110 M4 96 L-2 140 M-16 118 L-6 136" stroke="#8b7a58" strokeWidth={2} />

        <g className="head">
          <path
            d="M-92 -30 C-98 -112 -40 -134 0 -132 C40 -134 98 -112 92 -30 C90 32 60 74 0 76 C-60 74 -90 32 -92 -30 Z"
            fill="url(#fur)"
            filter="url(#rough)"
          />
          <circle cx={-80} cy={-116} r={24} fill="#2a1520" />
          <circle cx={-80} cy={-116} r={12} fill="#0b0408" />
          <circle cx={80} cy={-116} r={24} fill="#2a1520" />
          <circle cx={80} cy={-116} r={12} fill="#0b0408" />

          <path d="M-70 -78 Q-40 -98 -12 -76" fill="none" stroke="#120609" strokeWidth={12} strokeLinecap="round" />
          <path d="M70 -78 Q40 -98 12 -76" fill="none" stroke="#120609" strokeWidth={12} strokeLinecap="round" />

          <ellipse cx={-38} cy={-46} rx={27} ry={23} fill="#050203" stroke="#120609" strokeWidth={4} />
          <g className="eye">
            <ellipse cx={38} cy={-46} rx={25} ry={21} fill="url(#eyeRed)" filter="url(#eyeGlow)" />
            <ellipse cx={38} cy={-46} rx={4} ry={15} fill="#0a0000" />
          </g>

          <path d="M-12 -12 Q0 -20 12 -12 L6 2 L-6 2 Z" fill="#080304" />
          <path d="M-78 -2 L-46 26 M-74 6 L-44 40 M78 -2 L46 26 M74 6 L44 40" stroke="#1a0c12" strokeWidth={3} strokeDasharray="5 4" />

          <g className="mouth">
            <path d="M-70 8 Q0 -2 70 8 Q60 84 0 88 Q-60 84 -70 8 Z" fill="#050103" />
            {BEAR_UPPER_TEETH.map((x) => (
              <path key={`u${x}`} d={`M${x} 8 L${x + 8} 42 L${x + 16} 8 Z`} fill="#ece2cc" />
            ))}
            {BEAR_LOWER_TEETH.map((x) => (
              <path key={`l${x}`} d={`M${x} 82 L${x + 8} 50 L${x + 16} 82 Z`} fill="#ddd1b5" />
            ))}
          </g>
          <path d="M-58 82 q-4 20 -2 34 M58 82 q4 20 2 34" stroke="#4a0c14" strokeWidth={4} fill="none" strokeLinecap="round" />
        </g>
      </g>
    </g>
  );
}

function Bunny() {
  return (
    <g className="mon">
      <g className="sway">
        <path d="M-44 52 L-78 110 L-70 150" fill="none" stroke="#cfc3b6" strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-70 150 l-8 22 M-70 150 l-1 24 M-70 150 l7 20" stroke="#8c7d88" strokeWidth={3} strokeLinecap="round" />
        <path d="M44 56 L70 100" fill="none" stroke="#cfc3b6" strokeWidth={15} strokeLinecap="round" />
        <path d="M80 110 L92 150 L84 172" fill="none" stroke="#cfc3b6" strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" />

        <path d="M-46 44 L-54 150 L-34 178 L34 178 L54 150 L46 44 Z" fill="url(#porcelain)" filter="url(#rough)" />
        <path d="M-30 110 L-16 116 L-4 106 L10 118 L28 110" fill="none" stroke="#4b3a44" strokeWidth={2} />
        <ellipse cx={-10} cy={80} rx={10} ry={14} fill="#4a1622" opacity={0.6} />

        <g className="ear ear-l">
          <path
            d="M-40 -74 C-66 -150 -62 -204 -36 -200 C-20 -196 -18 -124 -26 -74 Z"
            fill="url(#porcelain)"
            filter="url(#rough)"
          />
          <path d="M-40 -110 C-50 -150 -46 -180 -36 -190" fill="none" stroke="#5a2c3c" strokeWidth={3} />
        </g>
        <g className="ear ear-r">
          <path
            d="M30 -74 C36 -120 42 -142 56 -154 L48 -140 L62 -128 L56 -74 Z"
            fill="url(#porcelain)"
            filter="url(#rough)"
          />
        </g>

        <g className="head">
          <ellipse cx={0} cy={-22} rx={64} ry={72} fill="url(#porcelain)" filter="url(#rough)" />
          <path d="M-24 -78 L-10 -44 L-22 -16 L-4 10 M30 -60 L20 -30 L36 -4" fill="none" stroke="#4d3a48" strokeWidth={2} />
          <ellipse cx={-26} cy={-30} rx={22} ry={18} fill="#2a1420" opacity={0.7} />
          <ellipse cx={28} cy={-30} rx={20} ry={16} fill="#2a1420" opacity={0.7} />
          <ellipse cx={-26} cy={-28} rx={12} ry={12} fill="#020102" />
          <ellipse cx={28} cy={-28} rx={11} ry={11} fill="#020102" />
          <circle cx={-22} cy={-33} r={1.8} fill="#fff" opacity={0.7} />
          <circle cx={-27} cy={-22} r={1.8} fill="#ff2a2a" filter="url(#eyeGlow)" className="eye-spark" />
          <ellipse cx={-44} cy={6} rx={12} ry={9} fill="#2e0f1a" opacity={0.7} />
          <ellipse cx={44} cy={6} rx={12} ry={9} fill="#2e0f1a" opacity={0.7} />
          <path d="M-4 0 L4 0 L0 8 Z" fill="#8a6470" />
          <path d="M-36 18 Q0 56 36 18 Q0 34 -36 18 Z" fill="#0a0307" />
          <path d="M-36 18 Q0 56 36 18" fill="none" stroke="#2a1420" strokeWidth={2} strokeDasharray="4 4" />
        </g>
      </g>
    </g>
  );
}

function Shadow() {
  return (
    <g className="mon">
      <g className="sway">
        <path d="M-22 -94 C-64 -60 -84 -10 -74 60 C-68 96 -92 120 -106 170" fill="none" stroke="#050208" strokeWidth={10} strokeLinecap="round" />
        <path d="M-106 170 l-12 26 M-106 170 l-3 28 M-106 170 l8 24" stroke="#050208" strokeWidth={3} strokeLinecap="round" />
        <path d="M22 -94 C70 -150 96 -170 120 -184 C132 -140 110 -90 84 -40 C74 -10 86 40 100 100" fill="none" stroke="#050208" strokeWidth={10} strokeLinecap="round" />
        <path d="M100 100 l10 22 M100 100 l4 26 M100 100 l-4 24" stroke="#050208" strokeWidth={3} strokeLinecap="round" />

        <path
          d="M-22 -110 L-40 40 L-46 92 L-26 84 L-14 134 L2 98 L16 130 L28 86 L46 96 L40 40 L22 -110 Z"
          fill="url(#shadowBody)"
          filter="url(#rough)"
        />
        <path d="M-10 -110 L-10 -128 L10 -128 L10 -110 Z" fill="#050208" />
        <path
          d="M0 -236 C-30 -236 -40 -196 -36 -160 C-32 -128 -18 -124 0 -124 C18 -124 32 -128 36 -160 C40 -196 30 -236 0 -236 Z"
          fill="url(#shadowBody)"
          filter="url(#rough)"
        />
        <g className="eyes" filter="url(#eyeGlow)">
          <path d="M-18 -176 Q-12 -190 -6 -176 Q-12 -168 -18 -176 Z" fill="url(#eyeRed)" />
          <path d="M6 -176 Q12 -190 18 -176 Q12 -168 6 -176 Z" fill="url(#eyeRed)" />
        </g>
        <path d="M-30 -120 C-60 -140 -70 -170 -50 -200" fill="none" stroke="#1a0820" strokeWidth={2} opacity={0.6} />
      </g>
    </g>
  );
}

export function MonsterArt({ kind }: { kind: MonsterKind }) {
  if (kind === 'bear') return <Bear />;
  if (kind === 'bunny') return <Bunny />;
  return <Shadow />;
}

export function MonsterSlot({
  kind,
  anchor,
  visible,
}: {
  kind: MonsterKind;
  anchor: { x: number; y: number };
  visible: boolean;
}) {
  const scale = MONSTER_SCALE[kind] * (visible ? 1 : 0.4);
  return (
    <g
      className="mon-slot"
      style={{ transform: `translate(${anchor.x}px, ${anchor.y}px) scale(${scale})`, opacity: visible ? 1 : 0 }}
    >
      <MonsterArt kind={kind} />
    </g>
  );
}

export function Jumpscare({ kind }: { kind: MonsterKind }) {
  return (
    <div className="jumpscare">
      <svg className="jumpscare-art" viewBox="-200 -250 400 480" preserveAspectRatio="xMidYMid meet">
        <MonsterDefs />
        <g className="scare-mon">
          <MonsterArt kind={kind} />
        </g>
      </svg>
    </div>
  );
}
