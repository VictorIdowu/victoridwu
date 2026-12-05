// Procedural ambience, no audio files: running water (filtered noise) and a slow, warm chord pad.
// Off until the visitor turns it on (browsers only allow audio after a click anyway).

let ctx = null;
let water = null;
let music = null;
let timer = null;

// Lo-fi-ish progression: Fmaj7 · Em7 · Dm7 · Cmaj7 (as frequencies)
const CHORDS = [
  [174.61, 220.0, 261.63, 329.63],
  [164.81, 196.0, 246.94, 293.66],
  [146.83, 174.61, 220.0, 261.63],
  [130.81, 164.81, 196.0, 246.94],
];

function noiseBuffer(c, seconds = 3) {
  const buf = c.createBuffer(1, c.sampleRate * seconds, c.sampleRate);
  const d = buf.getChannelData(0);
  let last = 0;
  for (let i = 0; i < d.length; i++) {
    // brown-ish noise: integrate white noise
    last = (last + 0.04 * (Math.random() * 2 - 1)) / 1.04;
    d[i] = last * 3.2;
  }
  return buf;
}

function playChord(i) {
  if (!ctx) return;
  const now = ctx.currentTime;
  const chord = CHORDS[i % CHORDS.length];
  chord.forEach((f, j) => {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = j === 0 ? "sine" : "triangle";
    o.frequency.value = f;
    o.detune.value = (Math.random() - 0.5) * 10;
    g.gain.setValueAtTime(0, now);
    g.gain.linearRampToValueAtTime(0.06 / (j + 1.5), now + 0.8);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 4.6);
    o.connect(g).connect(music.filter);
    o.start(now);
    o.stop(now + 4.8);
  });
  // one soft pluck an octave up, somewhere in the bar
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = "sine";
  o.frequency.value = chord[1 + Math.floor(Math.random() * 3)] * 2;
  const at = now + 1 + Math.random() * 2;
  g.gain.setValueAtTime(0, at);
  g.gain.linearRampToValueAtTime(0.05, at + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, at + 1.4);
  o.connect(g).connect(music.filter);
  o.start(at);
  o.stop(at + 1.5);
}

export function startAmbience() {
  if (ctx) return;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  ctx = new AC();

  const src = ctx.createBufferSource();
  src.buffer = noiseBuffer(ctx);
  src.loop = true;
  const lp = ctx.createBiquadFilter();
  lp.type = "lowpass";
  lp.frequency.value = 1400;
  const hp = ctx.createBiquadFilter();
  hp.type = "highpass";
  hp.frequency.value = 160;
  const wg = ctx.createGain();
  wg.gain.value = 0;
  src.connect(lp).connect(hp).connect(wg).connect(ctx.destination);
  src.start();
  water = { gain: wg };

  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 1800;
  const mg = ctx.createGain();
  mg.gain.value = 0;
  filter.connect(mg).connect(ctx.destination);
  music = { filter, gain: mg };

  let bar = 0;
  playChord(bar++);
  timer = setInterval(() => playChord(bar++), 4000);
}

export function stopAmbience() {
  clearInterval(timer);
  timer = null;
  ctx?.close();
  ctx = water = music = null;
}

// Called a few times a second from the 3D loop with 0..1 levels.
export function setAmbience(waterLevel, musicLevel) {
  if (!ctx) return;
  const t = ctx.currentTime;
  water.gain.gain.setTargetAtTime(waterLevel * 0.55, t, 0.25);
  music.gain.gain.setTargetAtTime(musicLevel * 1.4, t, 0.4);
}
