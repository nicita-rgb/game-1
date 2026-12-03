import { MONSTER_SCALE, type MonsterKind } from '../game/world';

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
    </defs>
  );
}

function Bear() {
  return (
    <g className="mon">
      <g className="sway">
        <path d="M-74 70 Q-128 110 -116 176" fill="none" stroke="#3f2336" strokeWidth={26} strokeLinecap="round" />
        <path d="M74 70 Q128 110 116 176" fill="none" stroke="#3f2336" strokeWidth={26} strokeLinecap="round" />
        <path d="M-74 36 Q-84 150 0 160 Q84 150 74 36 Z" fill="#4a2839" />
        <ellipse cx={0} cy={110} rx={38} ry={42} fill="#6d3e54" opacity={0.7} />
        <path d="M-34 122 Q0 136 34 122" fill="none" stroke="#1c0e18" strokeWidth={3} strokeDasharray="7 6" />
        <circle cx={-58} cy={-112} r={28} fill="#4a2839" />
        <circle cx={58} cy={-112} r={28} fill="#4a2839" />
        <circle cx={-58} cy={-112} r={15} fill="#2a1420" />
        <circle cx={58} cy={-112} r={15} fill="#2a1420" />
        <g className="head">
          <circle cx={0} cy={-40} r={88} fill="#5a3348" />
          <ellipse cx={0} cy={-8} rx={50} ry={38} fill="#7a4a5e" />
          <ellipse cx={0} cy={-22} rx={13} ry={9} fill="#140a10" />
          <g className="eye">
            <ellipse cx={-34} cy={-62} rx={21} ry={25} fill="#fff1d0" />
            <circle cx={-34} cy={-58} r={9} fill="#ff2b2b" filter="url(#eyeGlow)" />
          </g>
          <g className="eye">
            <ellipse cx={34} cy={-62} rx={21} ry={25} fill="#fff1d0" />
            <circle cx={34} cy={-58} r={9} fill="#ff2b2b" filter="url(#eyeGlow)" />
          </g>
          <g className="mouth">
            <path d="M-44 4 Q0 -6 44 4 Q40 56 0 60 Q-40 56 -44 4 Z" fill="#120609" />
            <path d="M-40 6 L-32 18 L-24 6 L-16 18 L-8 6 L0 18 L8 6 L16 18 L24 6 L32 18 L40 6 Z" fill="#f4efe6" />
          </g>
        </g>
      </g>
    </g>
  );
}

function Bunny() {
  return (
    <g className="mon">
      <g className="sway">
        <rect x={-96} y={22} width={26} height={110} rx={13} fill="#d6c6d2" />
        <rect x={70} y={22} width={26} height={110} rx={13} fill="#d6c6d2" />
        <path d="M-60 40 Q-70 140 0 150 Q70 140 60 40 Z" fill="#d6c6d2" />
        <ellipse cx={-30} cy={158} rx={24} ry={13} fill="#bba8b8" />
        <ellipse cx={30} cy={158} rx={24} ry={13} fill="#bba8b8" />
        <ellipse cx={-14} cy={92} rx={9} ry={14} fill="#9c7b92" opacity={0.6} />
        <g className="ear ear-l">
          <rect x={-54} y={-168} width={34} height={140} rx={17} fill="#e4d6e0" />
          <rect x={-47} y={-158} width={20} height={124} rx={10} fill="#e89bb6" />
        </g>
        <g className="ear ear-r">
          <rect x={20} y={-168} width={34} height={140} rx={17} fill="#e4d6e0" />
          <rect x={27} y={-158} width={20} height={124} rx={10} fill="#e89bb6" />
        </g>
        <g className="head">
          <ellipse cx={0} cy={-22} rx={72} ry={66} fill="#efe4ea" />
          <circle cx={-42} cy={4} r={11} fill="#f2a3bd" opacity={0.7} />
          <circle cx={42} cy={4} r={11} fill="#f2a3bd" opacity={0.7} />
          <g className="eye">
            <ellipse cx={-26} cy={-30} rx={12} ry={18} fill="#15090f" />
            <circle cx={-22} cy={-36} r={4} fill="#fff" />
          </g>
          <g className="eye">
            <ellipse cx={26} cy={-30} rx={12} ry={18} fill="#15090f" />
            <circle cx={30} cy={-36} r={4} fill="#fff" />
          </g>
          <path d="M-18 14 Q0 26 18 14" fill="none" stroke="#2a1420" strokeWidth={3} />
          <path d="M-10 18 l6 6 M0 20 l6 6 M10 18 l6 6" stroke="#2a1420" strokeWidth={2} />
        </g>
      </g>
    </g>
  );
}

function Shadow() {
  return (
    <g className="mon">
      <g className="sway">
        <path d="M-46 -112 Q-112 -40 -102 40 Q-98 84 -124 122" fill="none" stroke="#06040a" strokeWidth={14} strokeLinecap="round" />
        <path d="M46 -112 Q112 -40 102 40 Q98 84 124 122" fill="none" stroke="#06040a" strokeWidth={14} strokeLinecap="round" />
        <path d="M-124 122 l-10 18 M-124 122 l-2 20 M-124 122 l8 16" stroke="#06040a" strokeWidth={4} strokeLinecap="round" />
        <path d="M124 122 l-8 16 M124 122 l2 20 M124 122 l10 18" stroke="#06040a" strokeWidth={4} strokeLinecap="round" />
        <path d="M-58 -120 Q0 -132 58 -120 L74 150 Q0 170 -74 150 Z" fill="#06040a" />
        <ellipse cx={0} cy={-170} rx={38} ry={48} fill="#06040a" />
        <g className="eyes" filter="url(#eyeGlow)">
          <ellipse cx={-14} cy={-172} rx={6} ry={13} fill="#f5f5ff" />
          <ellipse cx={14} cy={-172} rx={6} ry={13} fill="#f5f5ff" />
        </g>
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
      <svg className="jumpscare-art" viewBox="-200 -230 400 460" preserveAspectRatio="xMidYMid meet">
        <MonsterDefs />
        <g className="scare-mon">
          <MonsterArt kind={kind} />
        </g>
      </svg>
    </div>
  );
}
