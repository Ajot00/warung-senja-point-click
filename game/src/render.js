// Warung Senja — HUD: title, objective, mute + hint buttons, and the win banner.
// The hint line appears under the objective when the "?" button is pressed.

import { PALETTE as P } from './config.js';
import { nextHint } from './puzzles.js';

// Button rects, shared with main.js hit-testing.
export const BUTTONS = {
  mute: { x: 1150, y: 14, w: 52, h: 30 },
  hint: { x: 1210, y: 14, w: 52, h: 30 },
  again: { x: 450, y: 430, w: 200, h: 52 },
};

function pill(ctx, b, label) {
  ctx.fillStyle = 'rgba(20, 12, 32, 0.82)';
  ctx.beginPath();
  ctx.roundRect(b.x, b.y, b.w, b.h, 8);
  ctx.fill();
  ctx.strokeStyle = P.hudBorder;
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = P.text;
  ctx.font = 'bold 14px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(label, b.x + b.w / 2, b.y + b.h / 2 + 5);
}

export function drawHUD(ctx, state) {
  ctx.textAlign = 'left';
  // Title, top-left.
  ctx.fillStyle = P.hudBg;
  ctx.beginPath();
  ctx.roundRect(14, 14, 210, 52, 10);
  ctx.fill();
  ctx.strokeStyle = P.hudBorder;
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = P.lanternGlow;
  ctx.font = 'bold 22px Georgia, serif';
  ctx.fillText('WARUNG SENJA', 26, 38);
  ctx.fillStyle = P.textDim;
  ctx.font = 'italic 12px Georgia, serif';
  ctx.fillText('a dusk noodle cart', 26, 56);
  // Objective, top-right (left of the buttons).
  ctx.fillStyle = P.hudBg;
  ctx.beginPath();
  ctx.roundRect(560, 14, 576, 30, 8);
  ctx.fill();
  ctx.strokeStyle = P.hudBorder;
  ctx.stroke();
  ctx.fillStyle = P.text;
  ctx.font = '14px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.fillText('Serve the last bowl before the lantern burns out', 1126, 34);
  ctx.textAlign = 'left';
  pill(ctx, BUTTONS.mute, state.muted ? 'Muted' : 'Sound');
  pill(ctx, BUTTONS.hint, 'Hint ?');
  // Hint line, when asked for.
  if (state.hint) {
    const hint = nextHint(state);
    ctx.font = 'italic 15px Georgia, serif';
    const w = ctx.measureText(hint).width + 28;
    const x = 1280 - w - 18;
    ctx.fillStyle = P.hudBg;
    ctx.beginPath();
    ctx.roundRect(x, 52, w, 30, 8);
    ctx.fill();
    ctx.strokeStyle = P.hudBorder;
    ctx.stroke();
    ctx.fillStyle = P.text;
    ctx.fillText(hint, x + 14, 72);
  }
}

export function drawWinBanner(ctx, state) {
  if (!state.flags.won) return;
  // Dim the scene a touch, then the banner.
  ctx.fillStyle = 'rgba(20, 10, 30, 0.45)';
  ctx.fillRect(0, 0, 1280, 720);
  ctx.fillStyle = 'rgba(20, 12, 32, 0.94)';
  ctx.beginPath();
  ctx.roundRect(240, 190, 620, 200, 16);
  ctx.fill();
  ctx.strokeStyle = P.lanternGlow;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.textAlign = 'center';
  ctx.fillStyle = P.lanternGlow;
  ctx.font = 'bold 34px Georgia, serif';
  ctx.fillText('WARUNG SENJA', 550, 250);
  ctx.fillStyle = P.text;
  ctx.font = '22px Georgia, serif';
  ctx.fillText('Last bowl served. The night can begin.', 550, 292);
  ctx.fillStyle = P.textDim;
  ctx.font = 'italic 16px Georgia, serif';
  ctx.fillText('Mak Sari smiles. Si Kuning snores. Pak Darto eats.', 550, 324);
  ctx.fillStyle = '#ffb347';
  ctx.beginPath();
  ctx.roundRect(BUTTONS.again.x, BUTTONS.again.y, BUTTONS.again.w, BUTTONS.again.h, 10);
  ctx.fill();
  ctx.fillStyle = '#1d1226';
  ctx.font = 'bold 18px Georgia, serif';
  ctx.fillText('Play again', 550, BUTTONS.again.y + 33);
  ctx.textAlign = 'left';
}
