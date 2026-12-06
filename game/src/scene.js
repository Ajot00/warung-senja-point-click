// Warung Senja — the painted scene: dusk sky, jacaranda, cart, stove, crates,
// bench and string lights. Everything is drawn in canvas code; no images.
// `state` carries the puzzle flags so the scene reacts (flames, steam, flare).

import { W, H, PALETTE as P } from './config.js';

function sky(ctx) {
  const g = ctx.createLinearGradient(0, 0, 0, 560);
  g.addColorStop(0, P.skyTop);
  g.addColorStop(0.55, P.skyMid);
  g.addColorStop(0.85, P.skyLow);
  g.addColorStop(1, P.horizon);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, 560);
  // Low sun sinking behind the rooftops.
  ctx.fillStyle = '#ffd98a';
  ctx.beginPath();
  ctx.arc(150, 470, 46, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255, 190, 110, 0.35)';
  ctx.beginPath();
  ctx.arc(150, 470, 70, 0, Math.PI * 2);
  ctx.fill();
  // A few early stars up high.
  ctx.fillStyle = 'rgba(240, 230, 255, 0.8)';
  for (const [x, y, r] of [[320, 70, 1.6], [520, 45, 1.2], [760, 90, 1.6], [900, 50, 1.2], [1100, 110, 1.4], [60, 140, 1.3]]) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  // Rooftop silhouettes along the horizon.
  ctx.fillStyle = '#241634';
  ctx.fillRect(0, 500, 240, 60);
  ctx.beginPath();
  ctx.moveTo(0, 500); ctx.lineTo(60, 468); ctx.lineTo(120, 500); ctx.closePath(); ctx.fill();
  ctx.fillRect(240, 516, 90, 44);
  ctx.fillRect(1180, 512, 100, 48);
}

function jacaranda(ctx, t) {
  // Trunk, right edge.
  ctx.strokeStyle = '#3d2436';
  ctx.lineWidth = 22;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(1245, 560);
  ctx.quadraticCurveTo(1215, 380, 1175, 250);
  ctx.stroke();
  ctx.lineWidth = 12;
  ctx.beginPath();
  ctx.moveTo(1215, 380);
  ctx.quadraticCurveTo(1140, 320, 1080, 260);
  ctx.stroke();
  // Canopy blobs.
  for (const [x, y, r, c] of [
    [1150, 150, 120, P.jacaranda], [1030, 210, 90, P.jacarandaDark],
    [1230, 90, 100, P.jacaranda], [980, 130, 70, P.jacaranda],
  ]) {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  // Falling petals: positions are a pure function of time, so shots are stable.
  ctx.fillStyle = P.petal;
  for (let i = 0; i < 26; i++) {
    const seed = i * 137.5;
    const fall = ((t * 14 + seed) % 560);
    const x = 1020 + ((seed * 7) % 240) + Math.sin((t + i) * 0.8) * 14;
    const y = 120 + fall;
    if (y > 560) continue;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(Math.sin(t + i) * 0.6);
    ctx.beginPath();
    ctx.ellipse(0, 0, 5, 3, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

function stringLights(ctx, t) {
  // From the cart awning pole to the jacaranda, sagging in the middle.
  const ax = 700, ay = 352, bx = 1060, by = 210;
  ctx.strokeStyle = '#1d1226';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(ax, ay);
  ctx.quadraticCurveTo((ax + bx) / 2, Math.max(ay, by) + 70, bx, by);
  ctx.stroke();
  for (let i = 1; i <= 9; i++) {
    const u = i / 10;
    const x = ax + (bx - ax) * u;
    const y = (1 - u) * (1 - u) * ay + 2 * (1 - u) * u * (Math.max(ay, by) + 70) + u * u * by;
    const glow = 0.55 + 0.45 * Math.sin(t * 2 + i * 1.3);
    ctx.fillStyle = `rgba(255, 190, 90, ${glow})`;
    ctx.beginPath();
    ctx.arc(x, y + 8, 5, 0, Math.PI * 2);
    ctx.fill();
  }
}

function cart(ctx, state, t) {
  // Counter body.
  ctx.fillStyle = P.cartWood;
  ctx.fillRect(380, 470, 320, 92);
  ctx.fillStyle = P.cartWoodDark;
  ctx.fillRect(380, 470, 320, 10);
  ctx.fillRect(380, 548, 320, 14);
  // Planks.
  ctx.strokeStyle = 'rgba(0,0,0,0.25)';
  ctx.lineWidth = 2;
  for (const x of [440, 500, 560, 620, 680]) {
    ctx.beginPath(); ctx.moveTo(x, 480); ctx.lineTo(x, 548); ctx.stroke();
  }
  // Wheels.
  for (const x of [420, 660]) {
    ctx.fillStyle = '#2c1c12';
    ctx.beginPath(); ctx.arc(x, 580, 30, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#8a5a34';
    ctx.beginPath(); ctx.arc(x, 580, 14, 0, Math.PI * 2); ctx.fill();
  }
  // Awning poles + striped canopy.
  ctx.fillStyle = '#4a2c18';
  ctx.fillRect(372, 352, 10, 120);
  ctx.fillRect(698, 352, 10, 120);
  for (let i = 0; i < 8; i++) {
    ctx.fillStyle = i % 2 === 0 ? P.awningRed : P.awningCream;
    ctx.beginPath();
    ctx.moveTo(360 + i * 45, 352);
    ctx.lineTo(405 + i * 45, 352);
    ctx.lineTo(398 + i * 45, 388);
    ctx.lineTo(367 + i * 45, 388);
    ctx.closePath();
    ctx.fill();
  }
  // Hanging sign: WARUNG SENJA, left of Mak Sari so her headscarf never covers it.
  ctx.fillStyle = '#f2d8a0';
  ctx.fillRect(382, 392, 128, 34);
  ctx.fillStyle = '#5d3620';
  ctx.font = 'bold 16px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('WARUNG SENJA', 446, 415);
  // Broth pot on the counter, steaming when the stove is lit.
  ctx.fillStyle = '#3f3a44';
  ctx.beginPath();
  ctx.ellipse(592, 452, 48, 16, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#565064';
  ctx.fillRect(544, 420, 96, 34);
  ctx.fillStyle = '#2c2833';
  ctx.fillRect(544, 420, 96, 6);
  ctx.fillStyle = '#c98a4a';
  ctx.fillRect(540, 428, 8, 18);
  ctx.fillRect(636, 428, 8, 18);
  if (state.flags.stoveLit) {
    ctx.fillStyle = P.steam;
    for (let i = 0; i < 3; i++) {
      const w = Math.sin(t * 1.6 + i * 2.1) * 8;
      ctx.beginPath();
      ctx.ellipse(570 + i * 22 + w, 400 - i * 6, 9, 16, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  lantern(ctx, state, t);
}

function lantern(ctx, state, t) {
  const x = 666, y = 428;
  const flare = state.flags.won ? 2.0 : 1;
  // Glow halo.
  const r = (58 + Math.sin(t * 3) * 5) * flare;
  const g = ctx.createRadialGradient(x, y, 4, x, y, r);
  g.addColorStop(0, 'rgba(255, 190, 90, 0.75)');
  g.addColorStop(1, 'rgba(255, 150, 50, 0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  // Cord + paper lantern body.
  ctx.strokeStyle = '#1d1226';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(x, 388); ctx.lineTo(x, 404); ctx.stroke();
  ctx.fillStyle = P.lanternCore;
  ctx.beginPath();
  ctx.ellipse(x, y, 26, 30, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#c96f2e';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(x, y - 8, 20, 8, 0, 0, Math.PI); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(x, y + 8, 20, 8, 0, Math.PI, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = '#8a4a1a';
  ctx.fillRect(x - 8, y - 36, 16, 8);
}

function stove(ctx, state, t) {
  // Charcoal stove left of the cart.
  ctx.fillStyle = '#2f2b33';
  ctx.fillRect(392, 528, 110, 74);
  ctx.fillStyle = '#453f4a';
  ctx.fillRect(392, 528, 110, 10);
  // Charcoal lumps.
  ctx.fillStyle = '#17141a';
  for (const [x, y] of [[410, 522], [432, 518], [455, 522], [478, 519]]) {
    ctx.beginPath(); ctx.arc(x, y, 9, 0, Math.PI * 2); ctx.fill();
  }
  if (state.flags.stoveLit) {
    // Flames licking up from the coals.
    for (let i = 0; i < 4; i++) {
      const fx = 412 + i * 24;
      const fh = 26 + Math.sin(t * 6 + i * 1.7) * 7;
      ctx.fillStyle = P.flame;
      ctx.beginPath();
      ctx.moveTo(fx - 10, 524);
      ctx.quadraticCurveTo(fx, 524 - fh, fx + 10, 524);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = P.flameCore;
      ctx.beginPath();
      ctx.moveTo(fx - 5, 524);
      ctx.quadraticCurveTo(fx, 524 - fh * 0.55, fx + 5, 524);
      ctx.closePath();
      ctx.fill();
    }
    // Warm light pooling on the street.
    const g = ctx.createRadialGradient(447, 600, 6, 447, 600, 90);
    g.addColorStop(0, 'rgba(255, 150, 50, 0.30)');
    g.addColorStop(1, 'rgba(255, 150, 50, 0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(447, 600, 90, 0, Math.PI * 2); ctx.fill();
  }
}

function cratesAndBench(ctx) {
  // Crate the cat sits on, bellows tucked beside it.
  ctx.fillStyle = '#8a5a34';
  ctx.fillRect(736, 556, 96, 84);
  ctx.fillStyle = '#6d4426';
  ctx.fillRect(736, 556, 96, 10);
  ctx.strokeStyle = 'rgba(0,0,0,0.3)';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(736, 598); ctx.lineTo(832, 598); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(784, 556); ctx.lineTo(784, 640); ctx.stroke();
  // Bench where Pak Darto waits.
  ctx.fillStyle = '#5d3620';
  ctx.fillRect(950, 566, 200, 14);
  ctx.fillRect(962, 580, 12, 60);
  ctx.fillRect(1126, 580, 12, 60);
  ctx.fillStyle = '#7a4a2b';
  ctx.fillRect(950, 540, 200, 12);
}

export function drawScene(ctx, state, t) {
  sky(ctx);
  // Street.
  ctx.fillStyle = P.ground;
  ctx.fillRect(0, 560, W, 160);
  ctx.fillStyle = P.groundLine;
  ctx.fillRect(0, 560, W, 4);
  // Cobble hints.
  ctx.strokeStyle = 'rgba(255, 220, 170, 0.08)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 12; i++) {
    const y = 590 + i * 10;
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y - 14); ctx.stroke();
  }
  jacaranda(ctx, t);
  stringLights(ctx, t);
  cratesAndBench(ctx);
  cart(ctx, state, t);
  stove(ctx, state, t);
}
