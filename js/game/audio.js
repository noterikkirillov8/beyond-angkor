// Guardians of Angkor — sound. Everything is synthesised in the browser with
// the Web Audio API (no audio files, works offline): gongs, drums, small
// cymbals, stone crunches, rain, and a looping battle tune on a five-note scale.
import * as G from './engine.js';

let ctx = null; let out = null; let fxBus = null; let musicBus = null; let noiseBuf = null;

function init() {
  if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return true; }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return false;
  ctx = new AC();
  const comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -16; comp.ratio.value = 4;
  out = ctx.createGain(); out.gain.value = 0.9;
  out.connect(comp).connect(ctx.destination);
  fxBus = ctx.createGain(); fxBus.connect(out);
  musicBus = ctx.createGain(); musicBus.gain.value = 0.55; musicBus.connect(out);
  noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
  const d = noiseBuf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  return true;
}

// ---------------------------------------------------------------- voices
function env(g, t, peak, a, dur) {
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(peak, t + a);
  g.gain.exponentialRampToValueAtTime(0.0001, t + a + dur);
}
function osc(t, freq, dur, { type = 'sine', vol = 0.15, a = 0.005, to = null, dest = fxBus, detune = 0 } = {}) {
  const o = ctx.createOscillator(); const g = ctx.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t); o.detune.value = detune;
  if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
  env(g, t, vol, a, dur);
  o.connect(g).connect(dest); o.start(t); o.stop(t + a + dur + 0.05);
}
function noise(t, dur, { vol = 0.2, type = 'bandpass', freq = 1000, q = 1, to = null, a = 0.005, dest = fxBus } = {}) {
  const s = ctx.createBufferSource(); s.buffer = noiseBuf; s.loop = true;
  const f = ctx.createBiquadFilter(); f.type = type; f.frequency.setValueAtTime(freq, t); f.Q.value = q;
  if (to) f.frequency.exponentialRampToValueAtTime(to, t + dur);
  const g = ctx.createGain(); env(g, t, vol, a, dur);
  s.connect(f).connect(g).connect(dest); s.start(t, Math.random() * 0.5); s.stop(t + a + dur + 0.05);
}
const V = {
  drum: (t, f = 90, vol = 0.5, dest) => { osc(t, f * 2.2, 0.32, { vol, to: f, dest }); noise(t, 0.04, { vol: vol * 0.3, freq: 2500, dest }); },
  tom: (t, f = 180, vol = 0.25, dest) => { osc(t, f * 1.6, 0.16, { vol, to: f, type: 'triangle', dest }); },
  gong: (t, f = 98, vol = 0.22, dur = 2.6, dest) => {
    [[1, 1], [2.32, 0.5], [2.76, 0.35], [4.07, 0.2], [5.4, 0.12]].forEach(([k, v], i) => osc(t, f * k, dur * (1 - i * 0.12), { vol: vol * v, a: 0.01, detune: i * 3, dest }));
    noise(t, 0.08, { vol: vol * 0.5, freq: 600, dest });
  },
  chhing: (t, vol = 0.08, open = true, dest) => {
    [3150, 4720, 6300].forEach((f, i) => osc(t, f, open ? 0.6 - i * 0.12 : 0.07, { vol: vol / (i + 1), dest }));
    noise(t, open ? 0.15 : 0.04, { vol: vol * 0.7, type: 'highpass', freq: 7000, dest });
  },
  pluck: (t, f, vol = 0.12, dest) => { osc(t, f, 0.45, { type: 'triangle', vol, dest }); osc(t, f * 2, 0.18, { vol: vol * 0.35, dest }); osc(t, f * 4.01, 0.05, { vol: vol * 0.25, dest }); },
  swoosh: (t, vol = 0.18) => noise(t, 0.28, { vol, freq: 350, to: 2600, q: 2.5, a: 0.06 }),
  crunch: (t, vol = 0.35) => { noise(t, 0.22, { vol, type: 'lowpass', freq: 1400, to: 300 }); osc(t, 95, 0.25, { vol: vol * 0.8, to: 45 }); },
  boom: (t, vol = 0.45) => { osc(t, 70, 1.1, { vol, to: 30 }); noise(t, 1.2, { vol: vol * 0.6, type: 'lowpass', freq: 500, to: 80, a: 0.02 }); },
  growl: (t, vol = 0.12) => { noise(t, 0.45, { vol: vol * 1.4, type: 'lowpass', freq: 380, q: 6, a: 0.05 }); osc(t, 62, 0.45, { type: 'sawtooth', vol: vol * 0.5, to: 48, a: 0.05 }); },
  thunder: (t, vol = 0.4) => { noise(t, 2.4, { vol, type: 'lowpass', freq: 700, to: 90, a: 0.03 }); noise(t + 0.25, 1.4, { vol: vol * 0.7, type: 'lowpass', freq: 300, a: 0.1 }); },
  zap: (t, vol = 0.1) => { osc(t, 300, 0.35, { type: 'sawtooth', vol, to: 2400 }); osc(t + 0.05, 1800, 0.25, { type: 'square', vol: vol * 0.4, to: 900 }); },
};

// pentatonic steps (C D E G A) as frequencies around middle C
const PENTA = [261.6, 293.7, 329.6, 392.0, 440.0, 523.3, 587.3, 659.3, 784.0, 880.0];

const SFX = {
  ok: (t) => { V.pluck(t, PENTA[4]); V.pluck(t + 0.09, PENTA[7]); V.chhing(t + 0.1, 0.05); },
  wrong: (t) => { osc(t, 220, 0.2, { type: 'sawtooth', vol: 0.06, to: 170 }); osc(t + 0.14, 175, 0.26, { type: 'sawtooth', vol: 0.05, to: 120 }); },
  coin: (t) => { V.chhing(t, 0.07, false); V.pluck(t, PENTA[7], 0.08); V.pluck(t + 0.07, PENTA[9], 0.08); },
  chest: (t) => { [0, 0.07, 0.14, 0.21, 0.28].forEach((d, i) => V.tom(t + d, 160 + i * 12, 0.2)); [0, 2, 4, 7].forEach((k, i) => V.pluck(t + 0.35 + i * 0.09, PENTA[k + 2], 0.1)); },
  reveal: (t) => { V.pluck(t, PENTA[5], 0.1); V.pluck(t + 0.08, PENTA[8], 0.1); V.chhing(t + 0.08, 0.04); },
  legendary: (t) => { V.gong(t, 131, 0.16, 2.2); [0, 2, 4, 5, 7, 9].forEach((k, i) => V.pluck(t + 0.15 + i * 0.08, PENTA[k], 0.09)); V.chhing(t + 0.6, 0.07); },
  hit: (t) => { V.crunch(t, 0.32); },
  play: (t) => { V.swoosh(t, 0.12); V.tom(t + 0.02, 220, 0.12); },
  deploy: (t) => { V.swoosh(t, 0.16); V.drum(t + 0.03, 120, 0.25); },
  impact: (t) => { V.crunch(t, 0.32); V.tom(t, 140, 0.15); },
  crumble: (t) => { V.boom(t, 0.4); [0.05, 0.16, 0.3, 0.42].forEach((d) => V.crunch(t + d, 0.22)); },
  growl: (t) => { V.growl(t); },
  gong: (t) => { V.gong(t, 110, 0.22); },
  tick: (t) => { osc(t, 1250, 0.03, { type: 'square', vol: 0.04 }); },
  thunder: (t) => { V.thunder(t); },
  beam: (t) => { V.zap(t); },
  heal: (t) => { [4, 5, 7, 9].forEach((k, i) => V.pluck(t + i * 0.07, PENTA[k], 0.07)); },
  shield: (t) => { V.chhing(t, 0.09, true); V.pluck(t, PENTA[2], 0.08); V.pluck(t, PENTA[4], 0.08); },
  block: (t) => { V.chhing(t, 0.1, false); osc(t, 900, 0.2, { type: 'square', vol: 0.05, to: 600 }); },
  energy: (t) => { [7, 8, 9].forEach((k, i) => V.pluck(t + i * 0.05, PENTA[k], 0.06)); },
  start: (t) => { V.drum(t, 80, 0.4); V.drum(t + 0.6, 80, 0.4); V.drum(t + 1.2, 80, 0.45); V.gong(t + 1.8, 98, 0.26, 3); V.chhing(t + 1.8, 0.08); },
  win: (t) => { V.gong(t, 131, 0.22, 2.8); [0, 2, 4, 7, 9, 7].forEach((k, i) => { V.pluck(t + 0.2 + i * 0.13, PENTA[k], 0.12); V.tom(t + 0.2 + i * 0.13, 200, 0.08); }); V.chhing(t + 0.95, 0.09); },
  lose: (t) => { [7, 4, 2, 0].forEach((k, i) => V.pluck(t + i * 0.22, PENTA[k] / 2, 0.11)); V.gong(t + 0.9, 73, 0.18, 2.4); },
};

export function sfx(name) {
  const s = G.get();
  if (s.sound && init()) {
    try { SFX[name]?.(ctx.currentTime + 0.01); } catch { /* audio not available */ }
  }
  if (navigator.vibrate && ['ok', 'chest', 'legendary', 'win', 'hit', 'impact', 'crumble'].includes(name)) {
    try { navigator.vibrate(name === 'crumble' ? [30, 40, 30] : name === 'hit' || name === 'impact' ? 25 : 15); } catch { /* not allowed */ }
  }
}

// ---------------------------------------------------------------- battle music
// 16 steps per bar at 104 bpm: low drum and small cymbals keep time, a
// xylophone-like pluck plays a phrase on the five-note scale that varies as it repeats.
const STEP = 60 / 104 / 4;
let timer = null; let nextT = 0; let step = 0; let phrase = []; let bars = 0; let level = 0; let rain = null;

function newPhrase(old = null) {
  const p = []; let k = old ? old.find((x) => x != null) ?? 4 : 4;
  for (let i = 0; i < 32; i++) {
    if (old && Math.random() > 0.3) { p.push(old[i]); continue; }
    if (i % 2 === 1 && Math.random() < 0.7) { p.push(null); continue; }
    if (Math.random() < 0.18) { p.push(null); continue; }
    k = Math.max(0, Math.min(PENTA.length - 1, k + [-2, -1, -1, 0, 1, 1, 2][Math.floor(Math.random() * 7)]));
    p.push(k);
  }
  return p;
}

function schedule() {
  while (nextT < ctx.currentTime + 0.18) {
    const s = step % 16; const t = nextT; const m = musicBus;
    if (s === 0 || s === 6 || s === 10) V.drum(t, 78, 0.32, m);
    if (s === 4 || s === 12) V.tom(t, 190, 0.12, m);
    if (level && (s === 14 || s === 15)) V.tom(t, 230, 0.09, m);
    if (s === 0 || s === 8) V.chhing(t, 0.045, true, m);
    else if (s % 4 === 2 || (level && s % 2 === 1)) V.chhing(t, 0.03, false, m);
    const n = phrase[step % 32];
    if (n != null) V.pluck(t, PENTA[n] * (level ? 1 : 0.5), 0.075, m);
    if (s === 0) osc(t, 65.4, STEP * 15, { vol: 0.07, a: 0.05, dest: m });
    if (s === 8) osc(t, 98, STEP * 7, { vol: 0.05, a: 0.05, dest: m });
    step++; nextT += STEP;
    if (step % 32 === 0) { bars++; if (bars % 2 === 0) phrase = newPhrase(phrase); }
  }
}

export function musicStart() {
  const s = G.get();
  if (!s.sound || s.music === false || timer || !init()) return;
  phrase = newPhrase(); step = 0; bars = 0; level = 0;
  nextT = ctx.currentTime + 0.1;
  musicBus.gain.cancelScheduledValues(ctx.currentTime);
  musicBus.gain.setValueAtTime(0.55, ctx.currentTime);
  timer = setInterval(schedule, 50);
}
export function musicStop() {
  if (timer) { clearInterval(timer); timer = null; }
  rainStop();
}
export function musicLevel(n) {
  level = n;
  if (n) rainStart(); else rainStop();
}
export function musicPause(on) { if (!ctx) return; if (on) { if (timer) { clearInterval(timer); timer = -1; } if (rain) rain.g.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.1); } else if (timer === -1) { nextT = ctx.currentTime + 0.05; timer = setInterval(schedule, 50); if (rain) rain.g.gain.setTargetAtTime(0.05, ctx.currentTime, 0.3); } }

function rainStart() {
  const s = G.get();
  if (rain || !s.sound || !ctx) return;
  const src = ctx.createBufferSource(); src.buffer = noiseBuf; src.loop = true;
  const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1800; f.Q.value = 0.6;
  const g = ctx.createGain(); g.gain.value = 0.0001; g.gain.setTargetAtTime(0.05, ctx.currentTime, 0.6);
  src.connect(f).connect(g).connect(out); src.start();
  rain = { src, g };
}
function rainStop() {
  if (!rain || !ctx) return;
  const r = rain; rain = null;
  r.g.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.2);
  setTimeout(() => { try { r.src.stop(); } catch { /* already stopped */ } }, 900);
}
