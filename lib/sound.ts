/**
 * A very soft synth "ping" when a signal reaches a node. Off by default; the header toggle turns it on.
 * Pings are throttled so a busy network never becomes noisy.
 */

let ctx: AudioContext | null = null;
let enabled = false;
let last = 0;

export function setSound(on: boolean) {
  enabled = on;
  if (on && !ctx && typeof window !== 'undefined') ctx = new AudioContext();
  if (on) void ctx?.resume();
}

export function ping() {
  if (!enabled || !ctx) return;
  const now = ctx.currentTime;
  if (now - last < 0.14) return;
  last = now;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  // A pentatonic note, so overlapping pings stay in tune.
  const notes = [523.25, 587.33, 659.25, 783.99, 880];
  osc.type = 'sine';
  osc.frequency.value = notes[(Math.random() * notes.length) | 0];
  gain.gain.setValueAtTime(0, now);
  gain.gain.linearRampToValueAtTime(0.025, now + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
  osc.connect(gain).connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.5);
}
