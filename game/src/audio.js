// Warung Senja — sound: WebAudio synth only, no audio files, no network.
// Every sound is a few oscillators; the mute button silences them all.

let ctx = null;

function ac(state) {
  if (state.muted) return null;
  try {
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') void ctx.resume();
    return ctx;
  } catch {
    return null;
  }
}

function tone(c, freq, dur, type, gain, when = 0, slideTo = null) {
  const t0 = c.currentTime + when;
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t0);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  g.gain.setValueAtTime(gain, t0);
  g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
  o.connect(g).connect(c.destination);
  o.start(t0);
  o.stop(t0 + dur + 0.05);
}

export function playSound(state, name) {
  const c = ac(state);
  if (!c) return;
  try {
    if (name === 'blip') {
      tone(c, 660, 0.08, 'sine', 0.12);
    } else if (name === 'whoosh') {
      tone(c, 220, 0.5, 'sawtooth', 0.05, 0, 60);
      tone(c, 440, 0.4, 'sine', 0.08, 0.05, 880);
    } else if (name === 'purr') {
      tone(c, 520, 0.12, 'sine', 0.12);
      tone(c, 660, 0.12, 'sine', 0.12, 0.12);
      tone(c, 880, 0.22, 'sine', 0.12, 0.24);
      tone(c, 90, 0.5, 'triangle', 0.08, 0, 70);
    } else if (name === 'jingle') {
      [523, 659, 784, 1047].forEach((f, i) => tone(c, f, 0.35, 'triangle', 0.14, i * 0.13));
      tone(c, 262, 0.9, 'sine', 0.06, 0);
    } else if (name === 'step') {
      tone(c, 180, 0.05, 'triangle', 0.04);
    }
  } catch {
    // Sound is garnish; a failed blip never stops the game.
  }
}
