import type { Entrance, World } from '../game/world';
import { ENTRANCES, NIGHT_LENGTH, isAtDoor, isRushing } from '../game/world';
import { MonsterDefs, MonsterSlot } from './Monsters';

export function Scene({ world }: { world: World }) {
  return (
    <div className="track" style={{ transform: `translateX(${(-world.view * 100) / 3}%)` }}>
      <LeftView entrance={world.entrances.left} />
      <CenterView world={world} />
      <RightView time={world.time} entrance={world.entrances.right} />
    </div>
  );
}

function Room({ id }: { id: string }) {
  return (
    <>
      <defs>
        <pattern id={`wall-${id}`} width="46" height="46" patternUnits="userSpaceOnUse">
          <path d="M23 2 L44 23 L23 44 L2 23 Z" fill="none" stroke="#33263f" strokeWidth={2} />
        </pattern>
        <linearGradient id={`wallfade-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0c0712" stopOpacity={0.2} />
          <stop offset="0.75" stopColor="#0c0712" stopOpacity={0.85} />
        </linearGradient>
        <linearGradient id={`floor-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a1d33" />
          <stop offset="1" stopColor="#09050d" />
        </linearGradient>
        <linearGradient id={`hall-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3a2a48" />
          <stop offset="0.5" stopColor="#1a1126" />
          <stop offset="1" stopColor="#050308" />
        </linearGradient>
      </defs>
      <rect width={1000} height={600} fill="#1b1224" />
      <rect width={1000} height={600} fill={`url(#wall-${id})`} opacity={0.55} />
      <rect width={1000} height={600} fill={`url(#wallfade-${id})`} />
      <rect y={462} width={1000} height={138} fill={`url(#floor-${id})`} />
      {[492, 520, 552].map((y) => (
        <line key={y} x1={0} x2={1000} y1={y} y2={y} stroke="#3a2a45" strokeWidth={2} opacity={0.5} />
      ))}
      <rect y={456} width={1000} height={10} fill="#2e2338" />
    </>
  );
}

interface DoorProps {
  x: number;
  hallId: string;
  hinge: 'left' | 'right';
  entrance: Entrance;
}

function Door({ x, hallId, hinge, entrance }: DoorProps) {
  const w = 194;
  const panelX = x + 8;
  const panelW = w - 16;
  const hingeX = hinge === 'left' ? panelX : panelX + panelW;
  const handleX = hinge === 'left' ? panelX + panelW - 18 : panelX + 18;
  const spot = ENTRANCES[entrance.id];
  return (
    <g>
      <rect
        className={`frame${isRushing(entrance) ? ' danger' : ''}`}
        x={x - 8}
        y={108}
        width={w + 16}
        height={370}
        rx={8}
        fill="#3b2a40"
      />
      <rect x={x} y={116} width={w} height={354} fill={`url(#${hallId})`} />
      <rect className="lamp-flicker" x={x + w / 2 - 22} y={116} width={44} height={6} fill="#ffe2b0" />
      <ellipse
        className="lamp-glow"
        cx={x + w / 2}
        cy={150}
        rx={90}
        ry={60}
        fill="#ffd9a0"
        opacity={0.18}
        filter="url(#softGlow)"
      />
      <MonsterSlot kind={spot.kind} anchor={spot.anchor} visible={isAtDoor(entrance)} />
      <g className={`door-shake${entrance.shake > 0 ? ' shake' : ''}`}>
        <g className={`door-panel${entrance.open ? ' open' : ''}`} style={{ transformOrigin: `${hingeX}px 300px` }}>
          <rect x={panelX} y={122} width={panelW} height={344} fill="#5b3f2e" stroke="#21150f" strokeWidth={4} />
          <rect x={panelX + 16} y={144} width={panelW - 32} height={124} fill="none" stroke="#3e2a1e" strokeWidth={5} />
          <rect x={panelX + 16} y={292} width={panelW - 32} height={144} fill="none" stroke="#3e2a1e" strokeWidth={5} />
          <circle cx={handleX} cy={312} r={8} fill="#d6b35e" stroke="#4a3412" strokeWidth={2} />
        </g>
      </g>
    </g>
  );
}

function Closet({ entrance }: { entrance: Entrance }) {
  const x = 804;
  const y = 116;
  const w = 148;
  const h = 348;
  const hingeX = x + w;
  const spot = ENTRANCES.closet;
  return (
    <g>
      <rect
        className={`frame${isRushing(entrance) ? ' danger' : ''}`}
        x={796}
        y={108}
        width={164}
        height={364}
        rx={6}
        fill="#2a1c14"
      />
      <rect x={x} y={y} width={w} height={h} fill="#040207" />
      <MonsterSlot kind={spot.kind} anchor={spot.anchor} visible={isAtDoor(entrance)} />
      <g className={`door-shake${entrance.shake > 0 ? ' shake' : ''}`}>
        <g className={`door-panel${entrance.open ? ' open' : ''}`} style={{ transformOrigin: `${hingeX}px ${y + 170}px` }}>
          <rect x={x} y={y} width={w} height={h} fill="#5a3b27" stroke="#21150f" strokeWidth={4} />
          <rect x={x + 14} y={y + 16} width={w - 28} height={130} fill="none" stroke="#3e2a1e" strokeWidth={5} />
          <rect x={x + 14} y={y + 164} width={w - 28} height={170} fill="none" stroke="#3e2a1e" strokeWidth={5} />
          <circle cx={x + 20} cy={y + 180} r={8} fill="#d6b35e" stroke="#4a3412" strokeWidth={2} />
        </g>
      </g>
    </g>
  );
}

function Picture({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill="#1c1428" stroke="#7a5f8c" strokeWidth={8} />
      <circle cx={x + w * 0.62} cy={y + h * 0.4} r={h * 0.18} fill="#f1e9c8" />
      <path
        d={`M${x + 8} ${y + h - 8} L${x + w * 0.35} ${y + h * 0.55} L${x + w * 0.6} ${y + h - 8} Z`}
        fill="#2f2440"
      />
      <path
        d={`M${x + w * 0.3} ${y + h - 8} L${x + w * 0.75} ${y + h * 0.42} L${x + w - 8} ${y + h - 8} Z`}
        fill="#241b35"
      />
    </g>
  );
}

const SPINE_WIDTHS = [14, 22, 17, 26, 12, 20, 16, 24];
const SPINE_COLORS = ['#7a3b5a', '#3b5a7a', '#8a7a3b', '#4a7a5a', '#6a3b7a', '#a04a3a', '#3a6a6a', '#5a4a8a'];

function spineRow(x: number, width: number, seed: number) {
  const spines: { x: number; w: number; color: string }[] = [];
  let cursor = x;
  let i = seed * 3;
  let w = SPINE_WIDTHS[i % SPINE_WIDTHS.length];
  while (cursor + w <= x + width) {
    spines.push({ x: cursor, w, color: SPINE_COLORS[(i * 5) % SPINE_COLORS.length] });
    cursor += w + 3;
    i += 1;
    w = SPINE_WIDTHS[i % SPINE_WIDTHS.length];
  }
  return spines;
}

function Bookshelf({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  const rows = 3;
  const rowH = (h - 12) / rows;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={4} fill="#22171f" stroke="#4a3442" strokeWidth={6} />
      {Array.from({ length: rows }, (_, row) => {
        const top = y + 6 + row * rowH;
        return (
          <g key={row}>
            {spineRow(x + 10, w - 20, row).map((s, i) => (
              <rect key={i} x={s.x} y={top + 8} width={s.w} height={rowH - 16} rx={2} fill={s.color} />
            ))}
            <rect x={x + 4} y={top + rowH - 4} width={w - 8} height={6} fill="#4a3442" />
          </g>
        );
      })}
    </g>
  );
}

function Clock({ cx, cy, r, time }: { cx: number; cy: number; r: number; time: number }) {
  const deg = (time / NIGHT_LENGTH) * 180;
  return (
    <g>
      <circle cx={cx} cy={cy} r={r + 10} fill="#3a2a22" />
      <circle cx={cx} cy={cy} r={r} fill="#17112a" stroke="#c9a46a" strokeWidth={5} />
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return (
          <line
            key={i}
            x1={cx + Math.sin(a) * (r - 10)}
            y1={cy - Math.cos(a) * (r - 10)}
            x2={cx + Math.sin(a) * (r - 2)}
            y2={cy - Math.cos(a) * (r - 2)}
            stroke="#c9a46a"
            strokeWidth={3}
          />
        );
      })}
      <line
        x1={cx}
        y1={cy}
        x2={cx}
        y2={cy - r + 30}
        stroke="#f0e2c0"
        strokeWidth={7}
        strokeLinecap="round"
        style={{ transformOrigin: `${cx}px ${cy}px`, transform: `rotate(${deg}deg)` }}
      />
      <circle cx={cx} cy={cy} r={6} fill="#c9a46a" />
    </g>
  );
}

function ToyChest() {
  return (
    <g>
      <rect x={80} y={396} width={250} height={66} rx={6} fill="#5b2f2a" stroke="#2a1412" strokeWidth={4} />
      <rect x={74} y={378} width={262} height={24} rx={8} fill="#6b3832" stroke="#2a1412" strokeWidth={4} />
      <circle cx={140} cy={430} r={12} fill="#ff6b9d" />
      <circle cx={190} cy={430} r={12} fill="#4facfe" />
      <circle cx={240} cy={430} r={12} fill="#ffd166" />
    </g>
  );
}

function Poster() {
  return (
    <g>
      <rect x={700} y={130} width={180} height={200} fill="#241a32" stroke="#7a5f8c" strokeWidth={8} />
      <polygon
        points="790,170 802,206 840,206 810,228 822,264 790,242 758,264 770,228 740,206 778,206"
        fill="#ffd166"
        opacity={0.85}
      />
    </g>
  );
}

function LeftView({ entrance }: { entrance: Entrance }) {
  return (
    <svg className="view" viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid meet">
      <Room id="left" />
      <MonsterDefs />
      <Picture x={60} y={140} w={190} h={140} />
      <Bookshelf x={690} y={200} w={210} h={260} />
      <Door x={328} hallId="hall-left" hinge="left" entrance={entrance} />
    </svg>
  );
}

function RightView({ entrance, time }: { entrance: Entrance; time: number }) {
  return (
    <svg className="view" viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid meet">
      <Room id="right" />
      <MonsterDefs />
      <Clock cx={230} cy={190} r={62} time={time} />
      <Poster />
      <ToyChest />
      <Door x={478} hallId="hall-right" hinge="right" entrance={entrance} />
    </svg>
  );
}

function CenterView({ world }: { world: World }) {
  return (
    <svg className="view" viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid meet">
      <defs>
        <linearGradient id="sky-center" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0b0f2a" />
          <stop offset="1" stopColor="#2a2352" />
        </linearGradient>
      </defs>
      <Room id="center" />
      <MonsterDefs />

      <polygon points="210,320 440,320 560,470 130,470" fill="#cfd8ff" opacity={0.07} />

      <rect x={196} y={62} width={274} height={8} rx={4} fill="#3a2a24" />
      <rect x={196} y={70} width={274} height={256} rx={8} fill="#2b1f38" />
      <rect x={210} y={84} width={230} height={228} fill="url(#sky-center)" />
      {[
        [240, 110],
        [380, 120],
        [260, 150],
        [420, 240],
        [230, 270],
        [360, 262],
        [330, 104],
      ].map(([sx, sy], i) => (
        <circle key={i} className="star" cx={sx} cy={sy} r={1.8} fill="#f4f1ff" style={{ animationDelay: `${i * 0.4}s` }} />
      ))}
      <circle cx={296} cy={170} r={56} fill="#cfd8ff" opacity={0.25} filter="url(#softGlow)" />
      <circle cx={296} cy={170} r={30} fill="#efe9c9" />
      <rect x={321} y={84} width={8} height={228} fill="#2b1f38" />
      <rect x={210} y={196} width={230} height={8} fill="#2b1f38" />
      <path d="M196 70 Q236 200 206 340 L176 340 Q170 200 196 70 Z" fill="#5a2d6b" />
      <path d="M470 70 Q430 200 460 340 L490 340 Q496 200 470 70 Z" fill="#5a2d6b" />

      <circle cx={107} cy={330} r={70} fill="#ffd9a0" opacity={0.18} filter="url(#softGlow)" className="lamp-glow" />
      <rect x={52} y={392} width={110} height={78} rx={4} fill="#3d2a22" stroke="#241812" strokeWidth={4} />
      <line x1={62} y1={420} x2={152} y2={420} stroke="#2a1b14" strokeWidth={3} />
      <ellipse cx={107} cy={392} rx={22} ry={6} fill="#7a5a3a" />
      <rect x={104} y={346} width={6} height={48} fill="#7a5a3a" />
      <path d="M76 346 L138 346 L126 302 L88 302 Z" fill="#ffd9a0" />

      <rect x={168} y={290} width={24} height={186} rx={6} fill="#2b1f35" />
      <rect x={192} y={392} width={580} height={54} rx={6} fill="#3a2a48" />
      <rect x={192} y={364} width={580} height={32} rx={10} fill="#e0d7ee" />
      <rect x={206} y={330} width={110} height={44} rx={20} fill="#f3eefa" />
      <path
        d="M300 360 Q360 322 430 352 Q500 322 560 356 Q640 326 706 360 L712 404 L300 404 Z"
        fill="#6e4f96"
      />
      <path d="M300 372 Q360 340 430 366 Q500 338 560 368 Q640 340 706 372" fill="none" stroke="#8e72b8" strokeWidth={3} opacity={0.6} />
      <rect x={196} y={446} width={14} height={30} fill="#241a2c" />
      <rect x={748} y={446} width={14} height={30} fill="#241a2c" />
      <ellipse cx={480} cy={478} rx={330} ry={14} fill="#000" opacity={0.4} />

      <Closet entrance={world.entrances.closet} />
    </svg>
  );
}
