import { click, creak, footstep, heartbeat, knock, scare, startDrone, stopDrone } from './audio';

export type MonsterKind = 'bear' | 'bunny' | 'shadow';
export type EntranceId = 'left' | 'closet' | 'right';
export type Phase = 'menu' | 'playing' | 'jumpscare' | 'gameover' | 'win';

export interface Monster {
  kind: MonsterKind;
  stage: 'far' | 'door';
  cooldown: number;
  rush: number;
  lightTime: number;
  closedFor: number;
}

export interface Entrance {
  id: EntranceId;
  open: boolean;
  monster: Monster | null;
  tick: number;
  knock: number;
  shake: number;
  closedTimer: number;
}

export interface World {
  phase: Phase;
  time: number;
  hour: number;
  battery: number;
  view: number;
  pointer: { x: number; y: number; down: boolean };
  lit: boolean;
  entrances: Record<EntranceId, Entrance>;
  message: { id: number; text: string; ttl: number } | null;
  messageCount: number;
  scareKind: MonsterKind;
  scareTimer: number;
  heartTimer: number;
}

export const NIGHT_LENGTH = 300;
export const CLOCK = ['12 AM', '1 AM', '2 AM', '3 AM', '4 AM', '5 AM', '6 AM'];
export const LIGHT_RADIUS = 120;

export const MONSTER_SCALE: Record<MonsterKind, number> = {
  bear: 0.85,
  bunny: 0.8,
  shadow: 0.95,
};

export const ENTRANCES: Record<EntranceId, { view: number; anchor: { x: number; y: number }; kind: MonsterKind }> = {
  left: { view: 0, anchor: { x: 425, y: 330 }, kind: 'bear' },
  closet: { view: 1, anchor: { x: 878, y: 330 }, kind: 'shadow' },
  right: { view: 2, anchor: { x: 575, y: 330 }, kind: 'bunny' },
};

export const ENTRANCE_IDS: EntranceId[] = ['left', 'closet', 'right'];

const HOUR_LENGTH = NIGHT_LENGTH / 6;
const BATTERY_DRAIN = 1.25;
const SCARE_TIME = 0.9;
const SCARE_DURATION = 1.6;

const PHONE = [
  'Это ночная охрана. Ты в детской, в кровати. Фонарик — единственное, что тебя защитит.',
  'Час ночи. Если в проёме кто-то стоит — посвети на него секунду. Он отступит.',
  'Два часа. Шкаф. Не открывай его без причины. Иногда оттуда ничего не выходит.',
  'Три часа. Закрытая дверь задерживает их, но не навсегда. Они стучат — и возвращаются.',
  'Четыре часа. Батарея садится. Гаси фонарик, когда он не нужен.',
  'Пять часов. Почти утро. Держись.',
];
const PHONE_WIN = 'Шесть утра. Ты пережил эту ночь.';

export function createWorld(): World {
  return {
    phase: 'menu',
    time: 0,
    hour: 0,
    battery: 100,
    view: 1,
    pointer: { x: 500, y: 300, down: false },
    lit: false,
    entrances: {
      left: createEntrance('left'),
      closet: createEntrance('closet'),
      right: createEntrance('right'),
    },
    message: null,
    messageCount: 0,
    scareKind: 'bear',
    scareTimer: 0,
    heartTimer: 0,
  };
}

function createEntrance(id: EntranceId): Entrance {
  return {
    id,
    open: id !== 'closet',
    monster: null,
    tick: 2 + Math.random() * 2,
    knock: 0,
    shake: 0,
    closedTimer: 0,
  };
}

function newMonster(kind: MonsterKind): Monster {
  return { kind, stage: 'far', cooldown: 0, rush: 0, lightTime: 0, closedFor: 0 };
}

export function isAtDoor(e: Entrance): boolean {
  return e.monster?.stage === 'door';
}

export function isRushing(e: Entrance): boolean {
  return e.open && e.monster?.stage === 'door';
}

function say(w: World, text: string) {
  w.messageCount += 1;
  w.message = { id: w.messageCount, text, ttl: 7 };
}

function tickDelay(hour: number): number {
  return Math.max(2.4, 6 - hour * 0.6) * (0.7 + Math.random() * 0.6);
}

function spawnChance(id: EntranceId, hour: number): number {
  return id === 'closet' ? 0.28 + 0.05 * hour : 0.45 + 0.07 * hour;
}

function advanceChance(hour: number): number {
  return 0.4 + 0.08 * hour;
}

function rushDuration(hour: number): number {
  return Math.max(3, 6 - hour * 0.55);
}

export function autoOpenDelay(hour: number): number {
  return Math.max(3, 6 - hour * 0.5);
}

function distance(a: { x: number; y: number }, b: { x: number; y: number }): number {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

export function startNight(w: World) {
  const fresh = createWorld();
  fresh.phase = 'playing';
  Object.assign(w, fresh);
  startDrone();
  say(w, PHONE[0]);
}

export function turn(w: World, direction: number) {
  if (w.phase !== 'playing') return;
  w.view = Math.min(2, Math.max(0, w.view + direction));
}

export function toggleEntrance(w: World, id: EntranceId) {
  if (w.phase !== 'playing') return;
  const e = w.entrances[id];
  e.open = !e.open;
  if (e.open) creak();
  else click();
}

function jumpscare(w: World, kind: MonsterKind) {
  w.phase = 'jumpscare';
  w.scareKind = kind;
  w.scareTimer = SCARE_DURATION;
  w.lit = false;
  w.pointer.down = false;
  stopDrone();
  scare();
}

function win(w: World) {
  w.phase = 'win';
  w.hour = 6;
  w.lit = false;
  w.pointer.down = false;
  stopDrone();
  say(w, PHONE_WIN);
}

export function updateWorld(w: World, dt: number) {
  if (w.phase === 'jumpscare') {
    w.scareTimer -= dt;
    if (w.scareTimer <= 0) w.phase = 'gameover';
    return;
  }
  if (w.phase !== 'playing') return;

  w.time += dt;
  if (w.message) {
    w.message.ttl -= dt;
    if (w.message.ttl <= 0) w.message = null;
  }

  const hour = Math.min(5, Math.floor(w.time / HOUR_LENGTH));
  if (hour !== w.hour) {
    w.hour = hour;
    say(w, PHONE[hour]);
  }
  if (w.time >= NIGHT_LENGTH) {
    win(w);
    return;
  }

  w.lit = w.pointer.down && w.battery > 0;
  if (w.lit) w.battery = Math.max(0, w.battery - BATTERY_DRAIN * dt);

  for (const id of ENTRANCE_IDS) {
    if (w.phase !== 'playing') break;
    updateEntrance(w, w.entrances[id], dt);
  }

  if (w.phase !== 'playing') return;
  if (ENTRANCE_IDS.some((id) => isRushing(w.entrances[id]))) {
    w.heartTimer -= dt;
    if (w.heartTimer <= 0) {
      heartbeat();
      w.heartTimer = 0.9;
    }
  } else {
    w.heartTimer = 0;
  }
}

function updateEntrance(w: World, e: Entrance, dt: number) {
  const hour = w.hour;
  const spot = ENTRANCES[e.id];
  e.shake = Math.max(0, e.shake - dt);

  if (e.id !== 'closet') {
    if (e.open) {
      e.closedTimer = 0;
    } else {
      e.closedTimer += dt;
      if (e.closedTimer >= autoOpenDelay(hour)) {
        e.open = true;
        e.closedTimer = 0;
        creak();
      }
    }
  }

  const m = e.monster;
  if (!m) {
    e.tick -= dt;
    if (e.tick <= 0) {
      e.tick = tickDelay(hour);
      if (Math.random() < spawnChance(e.id, hour)) e.monster = newMonster(spot.kind);
    }
    return;
  }

  const seen =
    w.lit &&
    e.open &&
    m.stage === 'door' &&
    w.view === spot.view &&
    distance(w.pointer, spot.anchor) < LIGHT_RADIUS;
  m.lightTime = seen ? m.lightTime + dt : Math.max(0, m.lightTime - dt);
  if (m.lightTime >= SCARE_TIME) {
    m.stage = 'far';
    m.cooldown = 3;
    m.rush = 0;
    m.lightTime = 0;
    m.closedFor = 0;
    e.tick = tickDelay(hour);
    creak();
    return;
  }

  m.cooldown = Math.max(0, m.cooldown - dt);

  if (m.stage === 'far') {
    if (m.cooldown > 0) return;
    e.tick -= dt;
    if (e.tick > 0) return;
    e.tick = tickDelay(hour);
    if (Math.random() < advanceChance(hour)) {
      m.stage = 'door';
      m.rush = rushDuration(hour);
      m.closedFor = 0;
      footstep();
    } else if (Math.random() < 0.3) {
      e.monster = null;
    }
    return;
  }

  if (!e.open) {
    m.closedFor += dt;
    e.knock -= dt;
    if (e.knock <= 0) {
      e.knock = 1.8;
      e.shake = 0.35;
      knock();
    }
    if (m.closedFor > 7) {
      m.stage = 'far';
      m.cooldown = 4;
      m.closedFor = 0;
      e.tick = tickDelay(hour);
    }
    return;
  }

  m.closedFor = 0;
  m.rush -= dt;
  if (m.rush <= 0) jumpscare(w, m.kind);
}
