let context: AudioContext | null = null;
let output: GainNode | null = null;
let drone: { ctx: AudioContext; oscillators: OscillatorNode[]; gain: GainNode } | null = null;

export function initAudio() {
  if (!context) {
    context = new AudioContext();
    output = context.createGain();
    output.gain.value = 0.8;
    output.connect(context.destination);
  }
  if (context.state === 'suspended') void context.resume();
}

function ready(): { ctx: AudioContext; out: GainNode } | null {
  if (!context || !output) return null;
  return { ctx: context, out: output };
}

function noiseBuffer(ctx: AudioContext, duration: number): AudioBuffer {
  const buffer = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * duration), ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  return buffer;
}

function thump(freq: number, delay: number, volume: number, length: number) {
  const a = ready();
  if (!a) return;
  const start = a.ctx.currentTime + delay;
  const osc = a.ctx.createOscillator();
  const gain = a.ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, start);
  osc.frequency.exponentialRampToValueAtTime(freq * 0.45, start + length);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
  osc.connect(gain).connect(a.out);
  osc.start(start);
  osc.stop(start + length + 0.05);
}

function burst(duration: number, volume: number, type: BiquadFilterType, from: number, to: number) {
  const a = ready();
  if (!a) return;
  const now = a.ctx.currentTime;
  const source = a.ctx.createBufferSource();
  source.buffer = noiseBuffer(a.ctx, duration);
  const filter = a.ctx.createBiquadFilter();
  filter.type = type;
  filter.frequency.setValueAtTime(from, now);
  filter.frequency.exponentialRampToValueAtTime(to, now + duration);
  const gain = a.ctx.createGain();
  gain.gain.setValueAtTime(volume, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  source.connect(filter).connect(gain).connect(a.out);
  source.start(now);
}

export function knock() {
  thump(120, 0, 0.9, 0.3);
  thump(110, 0.2, 0.6, 0.25);
}

export function heartbeat() {
  thump(60, 0, 0.9, 0.22);
  thump(55, 0.18, 0.55, 0.2);
}

export function footstep() {
  thump(80, 0, 0.35, 0.18);
}

export function scare() {
  burst(1.4, 1, 'lowpass', 3000, 120);
  thump(50, 0, 1, 0.9);
}

export function creak() {
  burst(1.1, 0.35, 'bandpass', 250, 1100);
}

export function click() {
  burst(0.04, 0.5, 'highpass', 3000, 3000);
}

export function startDrone() {
  const a = ready();
  if (!a || drone) return;
  const now = a.ctx.currentTime;
  const gain = a.ctx.createGain();
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.setTargetAtTime(0.07, now, 1.5);
  const filter = a.ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 180;
  filter.connect(gain).connect(a.out);
  const oscillators = [46, 47.4].map((freq) => {
    const osc = a.ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.value = freq;
    osc.connect(filter);
    osc.start(now);
    return osc;
  });
  drone = { ctx: a.ctx, oscillators, gain };
}

export function stopDrone() {
  if (!drone) return;
  const { ctx, oscillators, gain } = drone;
  const now = ctx.currentTime;
  gain.gain.setTargetAtTime(0.0001, now, 0.4);
  oscillators.forEach((osc) => osc.stop(now + 2));
  drone = null;
}
