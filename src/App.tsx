import { useEffect, useReducer, useRef } from 'react';
import type { CSSProperties, PointerEvent as ReactPointerEvent } from 'react';
import './App.css';
import { Scene } from './components/Scene';
import { Jumpscare } from './components/Monsters';
import { initAudio } from './game/audio';
import {
  CLOCK,
  LIGHT_RADIUS,
  NIGHT_LENGTH,
  createWorld,
  isRushing,
  startNight,
  toggleEntrance,
  turn,
  updateWorld,
} from './game/world';
import type { Entrance, EntranceId, World } from './game/world';

const LABELS: Record<EntranceId, string> = {
  left: 'Левая дверь',
  closet: 'Шкаф',
  right: 'Правая дверь',
};

const VIEW_ENTRANCE: EntranceId[] = ['left', 'closet', 'right'];
const ENTRANCE_ORDER: EntranceId[] = ['left', 'closet', 'right'];

function statusOf(e: Entrance): { text: string; cls: string } {
  if (isRushing(e)) return { text: 'ОПАСНО', cls: 'danger' };
  if (e.monster?.stage === 'door') return { text: 'стук', cls: 'knock' };
  return { text: 'тихо', cls: 'calm' };
}

function darkness(w: World, radius: number): CSSProperties {
  const base = 'rgba(3, 1, 8, 0.9)';
  if (!w.lit) return { backgroundColor: base };
  const x = (w.pointer.x / 1000) * 100;
  const y = (w.pointer.y / 600) * 100;
  const rx = (radius / 1000) * 100;
  const ry = (radius / 600) * 100;
  return {
    backgroundColor: 'transparent',
    backgroundImage: [
      `radial-gradient(ellipse ${rx}% ${ry}% at ${x}% ${y}%, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 45%, rgba(3,1,8,0.6) 75%, ${base} 100%)`,
      `radial-gradient(ellipse ${rx}% ${ry}% at ${x}% ${y}%, rgba(255,205,130,0.16), rgba(255,205,130,0) 100%)`,
    ].join(', '),
  };
}

function formatRemaining(time: number): string {
  const left = Math.max(0, Math.ceil(NIGHT_LENGTH - time));
  const m = Math.floor(left / 60);
  const s = left % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export default function App() {
  const worldRef = useRef<World>(createWorld());
  const stageRef = useRef<HTMLDivElement>(null);
  const [, redraw] = useReducer((n: number) => n + 1, 0);

  useEffect(() => {
    let frame = 0;
    let last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const w = worldRef.current;
      if (w.phase !== 'menu') {
        updateWorld(w, dt);
        redraw();
      }
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const w = worldRef.current;
      if (w.phase !== 'playing') return;
      switch (e.code) {
        case 'ArrowLeft':
        case 'KeyA':
          turn(w, -1);
          break;
        case 'ArrowRight':
        case 'KeyD':
          turn(w, 1);
          break;
        case 'KeyQ':
          if (w.view === 0) toggleEntrance(w, 'left');
          break;
        case 'KeyE':
          if (w.view === 2) toggleEntrance(w, 'right');
          break;
        case 'Space':
          if (w.view === 1) toggleEntrance(w, 'closet');
          break;
        default:
          return;
      }
      e.preventDefault();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const toStage = (clientX: number, clientY: number) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return null;
    return {
      x: ((clientX - rect.left) / rect.width) * 1000,
      y: ((clientY - rect.top) / rect.height) * 600,
    };
  };

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    const w = worldRef.current;
    if (w.phase !== 'playing') return;
    const p = toStage(e.clientX, e.clientY);
    if (!p) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    w.pointer = { x: p.x, y: p.y, down: true };
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const p = toStage(e.clientX, e.clientY);
    if (!p) return;
    const w = worldRef.current;
    w.pointer.x = p.x;
    w.pointer.y = p.y;
  };

  const onPointerUp = () => {
    worldRef.current.pointer.down = false;
  };

  const start = () => {
    initAudio();
    startNight(worldRef.current);
    redraw();
  };

  const w = worldRef.current;

  if (w.phase === 'menu') {
    return (
      <div className="app">
        <div className="card">
          <h1>Ночь в детской</h1>
          <p>Ты в кровати. Из коридора и из шкафа что-то приходит. Продержись до шести утра.</p>
          <ul className="howto">
            <li>
              <kbd>A</kbd>/<kbd>D</kbd> или <kbd>←</kbd>/<kbd>→</kbd> — смотреть по сторонам
            </li>
            <li>
              <kbd>Q</kbd> / <kbd>E</kbd> — закрыть левую / правую дверь, <kbd>Пробел</kbd> — шкаф
            </li>
            <li>Зажми кнопку мыши или палец на экране — фонарик. Води им, чтобы светить</li>
            <li>Монстр в проёме отступает, если посветить на него около секунды</li>
            <li>Не дай ему добраться до кровати. Закрытая дверь его задержит</li>
          </ul>
          <button className="big-btn" onClick={start}>
            Начать ночь
          </button>
        </div>
      </div>
    );
  }

  if (w.phase === 'jumpscare') {
    return <Jumpscare kind={w.scareKind} />;
  }

  if (w.phase === 'gameover') {
    return (
      <div className="app">
        <div className="card lose">
          <h1>Тебя нашли</h1>
          <p>Ты продержался до {CLOCK[w.hour]}.</p>
          <button className="big-btn" onClick={start}>
            Попробовать снова
          </button>
        </div>
      </div>
    );
  }

  if (w.phase === 'win') {
    return (
      <div className="app">
        <div className="card win">
          <h1>Шесть утра</h1>
          <p>Ты пережил эту ночь. Солнце встаёт над городом.</p>
          <button className="big-btn" onClick={start}>
            Ещё одна ночь
          </button>
        </div>
      </div>
    );
  }

  const radius = LIGHT_RADIUS * (w.battery < 20 ? 0.75 + Math.random() * 0.25 : 1);
  const viewEntrance = VIEW_ENTRANCE[w.view];
  const actionEntrance = w.entrances[viewEntrance];
  const leftRush = isRushing(w.entrances.left);
  const rightRush = isRushing(w.entrances.right);

  return (
    <div className="app">
      <div className="stage" ref={stageRef} onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={onPointerUp} onContextMenu={(e) => e.preventDefault()}>
        <Scene world={w} />
        <div className="darkness" style={darkness(w, radius)} />
        <div className="vignette" />

        <div className="hud-top">
          <div className="clock">{CLOCK[w.hour]}</div>
          <div className={`battery${w.battery < 20 ? ' low' : ''}`}>
            <span style={{ width: `${w.battery}%` }} />
          </div>
          <div className="timer">{formatRemaining(w.time)}</div>
        </div>

        {w.message && (
          <div key={w.message.id} className="phone">
            {w.message.text}
          </div>
        )}

        {leftRush && w.view !== 0 && <div className="edge left" />}
        {rightRush && w.view !== 2 && <div className="edge right" />}
      </div>

      <div className="status">
        {ENTRANCE_ORDER.map((id) => {
          const e = w.entrances[id];
          const s = statusOf(e);
          return (
            <span key={id} className={`chip ${s.cls}`}>
              {LABELS[id]}: {e.open ? 'открыта' : 'закрыта'} · {s.text}
            </span>
          );
        })}
      </div>

      <div className="controls">
        <button className="ctrl" tabIndex={-1} disabled={w.view === 0} onClick={() => turn(w, -1)}>
          ◀ Влево
        </button>
        <button className="ctrl accent" tabIndex={-1} onClick={() => toggleEntrance(w, viewEntrance)}>
          {LABELS[viewEntrance]}: {actionEntrance.open ? 'закрыть' : 'открыть'}
        </button>
        <button className="ctrl" tabIndex={-1} disabled={w.view === 2} onClick={() => turn(w, 1)}>
          Вправо ▶
        </button>
      </div>

      <p className="hint">Зажми мышь или палец на сцене, чтобы светить фонариком. Батарея: {Math.round(w.battery)}%</p>
    </div>
  );
}
