// Warung Senja — boot and loop: input, walking, and one render pass per frame.
// Click = walk + use in one answer: Raka walks to the hotspot, then the
// queued action fires the moment he arrives. No waiting anywhere.

import { W, H, WALK_Y } from './config.js';
import { drawScene } from './scene.js';
import { drawRaka, drawMakSari, drawCat, drawDarto } from './characters.js';
import { hotspotAt, drawShimmer } from './hotspots.js';
import { Dialogue } from './dialogue.js';
import { drawInventory, slotAt } from './inventory.js';
import { newGameState, useHotspot, useItemOn } from './puzzles.js';
import { playSound } from './audio.js';
import { drawCursor } from './cursor.js';
import { drawHUD, drawWinBanner, BUTTONS } from './render.js';
import { stageShot, SHOT_TIME } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const dlg = new Dialogue();
const state = newGameState();
// Exposed for local play-testing only; the game itself never reads it back.
window.__game = { state, dlg };

const params = new URLSearchParams(location.search);
const shotName = params.get('shot');
if (shotName) stageShot(shotName, state, dlg);

// The action Raka owes once he reaches his target: { kind, id, item }.
let pending = null;
let lastStepAt = 0;

function inRect(x, y, r) {
  return x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
}

function canvasPos(e) {
  const r = canvas.getBoundingClientRect();
  return {
    x: (e.clientX - r.left) * (W / r.width),
    y: (e.clientY - r.top) * (H / r.height),
  };
}

function walkTo(x, then) {
  const raka = state.raka;
  raka.tx = Math.max(60, Math.min(1220, x));
  raka.facing = raka.tx >= raka.x ? 1 : -1;
  raka.walking = true;
  pending = then;
}

function firePending() {
  if (!pending) return;
  const p = pending;
  pending = null;
  let sound = 'blip';
  if (p.kind === 'use') sound = useItemOn(state, p.item, p.id, dlg);
  else if (p.kind === 'hotspot') sound = useHotspot(state, p.id, dlg);
  playSound(state, sound);
  updateStatus();
}

function updateStatus() {
  const el = document.getElementById('status');
  if (!el) return;
  const f = state.flags;
  el.textContent = f.won
    ? 'Last bowl served. The night can begin.'
    : f.stoveLit && f.catFed
      ? 'Fire lit, cat fed. Ladle a bowl at the pot.'
      : f.stoveLit
        ? 'The broth sings. Now, the meatball.'
        : 'The stove is cold. Mak Sari is waiting.';
}

canvas.addEventListener('mousemove', (e) => {
  const p = canvasPos(e);
  state.mouse = p;
  state.hover = hotspotAt(p.x, p.y);
});

canvas.addEventListener('click', (e) => {
  const p = canvasPos(e);
  if (state.flags.won && inRect(p.x, p.y, BUTTONS.again)) {
    location.reload();
    return;
  }
  if (inRect(p.x, p.y, BUTTONS.mute)) {
    state.muted = !state.muted;
    return;
  }
  if (inRect(p.x, p.y, BUTTONS.hint)) {
    state.hint = !state.hint;
    return;
  }
  const slot = slotAt(state, p.x, p.y);
  if (slot) {
    state.selected = state.selected === slot ? null : slot;
    playSound(state, 'blip');
    return;
  }
  const hs = hotspotAt(p.x, p.y);
  if (hs) {
    const target = state.selected
      ? { kind: 'use', item: state.selected, id: hs.id }
      : { kind: 'hotspot', id: hs.id };
    walkTo(hs.stand, target);
  } else {
    // Empty street: just walk there.
    walkTo(p.x, null);
  }
  playSound(state, 'blip');
});

function step(dt) {
  state.time += dt;
  dlg.update(dt);
  const raka = state.raka;
  if (raka.walking) {
    const dx = raka.tx - raka.x;
    const speed = 260; // px/s: a short walk, never a wait.
    if (Math.abs(dx) <= speed * dt) {
      raka.x = raka.tx;
      raka.walking = false;
      firePending();
    } else {
      raka.x += Math.sign(dx) * speed * dt;
      raka.phase += dt * 9;
      if (state.time - lastStepAt > 0.28) {
        lastStepAt = state.time;
        playSound(state, 'step');
      }
    }
  }
}

function render() {
  ctx.clearRect(0, 0, W, H);
  drawScene(ctx, state, state.time);
  drawShimmer(ctx, state, state.time);
  drawDarto(ctx, state, state.time);
  drawCat(ctx, state, state.time);
  drawMakSari(ctx, state, state.time);
  drawRaka(ctx, state.raka.x, state.raka.phase, state.raka.facing);
  drawHUD(ctx, state);
  dlg.draw(ctx);
  drawInventory(ctx, state);
  drawWinBanner(ctx, state);
  drawCursor(ctx, state);
}

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (!shotName) step(dt);
  render();
  if (!shotName) requestAnimationFrame(frame);
}

// Shot mode: paint twice at the frozen time, then signal readiness.
if (shotName) {
  state.time = SHOT_TIME;
  render();
  render();
  window.__shotReady = true;
} else {
  dlg.say({ who: 'Mak Sari', text: "Raka! Yesterday's bowl — two thousand. You still owe me." });
  updateStatus();
  requestAnimationFrame(frame);
}
