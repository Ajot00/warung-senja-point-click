// Warung Senja — hotspots: hit-testing, hover labels and the shimmer rings
// that mark usable things in a still frame.

import { HOTSPOTS, COVER_SHIMMER, PALETTE as P } from './config.js';

export function hotspotAt(x, y) {
  for (const h of HOTSPOTS) {
    const [rx, ry, rw, rh] = h.rect;
    if (x >= rx && x <= rx + rw && y >= ry && y <= ry + rh) return h;
  }
  return null;
}

export function hoverText(state) {
  if (state.selected) {
    const hs = state.hover;
    if (hs) return `Use ${itemName(state.selected)} on ${hs.label}`;
    return `Use ${itemName(state.selected)} on…`;
  }
  if (state.hover) return state.hover.verb;
  return 'Walk here';
}

function itemName(id) {
  return { ticket: 'bus ticket', fish: 'dried fish', bellows: 'bellows', meatball: 'meatball', bowl: 'steaming bowl' }[id] ?? id;
}

export function drawShimmer(ctx, state, t) {
  for (const h of HOTSPOTS) {
    const [rx, ry, rw, rh] = h.rect;
    const cx = rx + rw / 2, cy = ry + rh / 2;
    const strong = COVER_SHIMMER.includes(h.id);
    // Subtle ring on every hotspot; the cover trio glows brighter.
    const pulse = 0.35 + 0.25 * Math.sin(t * 2.4 + cx * 0.01);
    const alpha = strong ? Math.min(0.95, pulse + 0.35) : pulse * 0.7;
    // Cap the ring so a wide hotspot (the bench) does not draw a giant circle.
    const rrx = Math.min(rw / 2 + 8, 64);
    const rry = Math.min(rh / 2 + 8, 64);
    ctx.strokeStyle = `rgba(255, 200, 110, ${alpha})`;
    ctx.lineWidth = strong ? 3 : 2;
    ctx.setLineDash([8, 6]);
    ctx.beginPath();
    ctx.ellipse(cx, cy, rrx, rry, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    // A small sparkle dot orbiting the ring, so the ring reads as alive.
    const a = t * 1.2 + cx;
    ctx.fillStyle = `rgba(255, 220, 140, ${alpha})`;
    ctx.beginPath();
    ctx.arc(cx + Math.cos(a) * rrx, cy + Math.sin(a) * rry, 3, 0, Math.PI * 2);
    ctx.fill();
  }
  void P;
}
