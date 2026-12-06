// Warung Senja — cursor: the pointer hides the system cursor and draws its own
// dot, plus the "what answers back" label naming what a click will do.

import { hoverText } from './hotspots.js';

export function drawCursor(ctx, state) {
  const { x, y } = state.mouse;
  if (x < 0 || state.shotMode) return;
  // Small amber dot with a dark rim.
  ctx.fillStyle = '#ffb347';
  ctx.beginPath(); ctx.arc(x, y, 6, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#1d1226';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#1d1226';
  ctx.beginPath(); ctx.arc(x, y, 2, 0, Math.PI * 2); ctx.fill();
  // The hover label, just below-right of the pointer.
  const label = hoverText(state);
  ctx.font = 'bold 14px Georgia, serif';
  const w = ctx.measureText(label).width + 18;
  const lx = Math.min(x + 14, 1280 - w - 6);
  const ly = y + 16;
  ctx.fillStyle = 'rgba(20, 12, 32, 0.9)';
  ctx.beginPath();
  ctx.roundRect(lx, ly, w, 24, 6);
  ctx.fill();
  ctx.strokeStyle = '#ffb347';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = '#f7ead0';
  ctx.textAlign = 'left';
  ctx.fillText(label, lx + 9, ly + 17);
}
