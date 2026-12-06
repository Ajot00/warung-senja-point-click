// Warung Senja — the four characters, drawn as silhouette-readable shapes.
// Raka walks to a target x on the walk lane; the others are posed in place.

import { WALK_Y, PALETTE as P } from './config.js';

// Small helper: a soft ground shadow under a standing figure.
function shadow(ctx, x, y, w) {
  ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
  ctx.beginPath();
  ctx.ellipse(x, y, w, 7, 0, 0, Math.PI * 2);
  ctx.fill();
}

export function drawRaka(ctx, x, phase, facing) {
  const y = WALK_Y;
  shadow(ctx, x, y + 2, 26);
  const bob = Math.abs(Math.sin(phase)) * 3;
  const legSwing = Math.sin(phase) * 9;
  // Legs (walking swing).
  ctx.strokeStyle = '#2b3a4a';
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x, y - 52); ctx.lineTo(x - 6 + legSwing, y); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x, y - 52); ctx.lineTo(x + 6 - legSwing, y); ctx.stroke();
  // Teal courier jacket.
  ctx.fillStyle = P.rakaJacket;
  ctx.beginPath();
  ctx.roundRect(x - 17, y - 96 + bob, 34, 48, 8);
  ctx.fill();
  // Satchel strap + bag.
  ctx.strokeStyle = '#c98a4a';
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(x - 14, y - 92 + bob); ctx.lineTo(x + 14, y - 56 + bob); ctx.stroke();
  ctx.fillStyle = '#8a5a34';
  ctx.beginPath();
  ctx.roundRect(x + (facing >= 0 ? 8 : -26), y - 66 + bob, 18, 22, 4);
  ctx.fill();
  // Head + courier cap.
  ctx.fillStyle = '#e8b98a';
  ctx.beginPath(); ctx.arc(x, y - 108 + bob, 13, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = P.rakaCap;
  ctx.beginPath(); ctx.arc(x, y - 112 + bob, 13, Math.PI, 0); ctx.fill();
  ctx.fillRect(x - 13, y - 114 + bob, 26, 5);
  ctx.fillStyle = P.rakaCap;
  ctx.beginPath();
  ctx.ellipse(x + facing * 12, y - 112 + bob, 9, 3, 0, 0, Math.PI * 2);
  ctx.fill();
  // Arm swinging with the walk.
  ctx.strokeStyle = P.rakaJacket;
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(x, y - 88 + bob);
  ctx.lineTo(x - facing * 8 - legSwing * 0.5, y - 62 + bob);
  ctx.stroke();
}

export function drawMakSari(ctx, state, t) {
  const x = 548, y = 500;
  shadow(ctx, x, y + 2, 30);
  // Apron + dress behind the cart counter (only the top half shows).
  ctx.fillStyle = P.sariApron;
  ctx.beginPath();
  ctx.roundRect(x - 26, y - 78, 52, 80, 10);
  ctx.fill();
  ctx.fillStyle = '#7a4a5e';
  ctx.beginPath();
  ctx.roundRect(x - 30, y - 84, 60, 22, 8);
  ctx.fill();
  // Head + pink headscarf.
  ctx.fillStyle = '#e8b98a';
  ctx.beginPath(); ctx.arc(x, y - 100, 14, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = P.sariScarf;
  ctx.beginPath(); ctx.arc(x, y - 104, 15, Math.PI, 0); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x - 15, y - 104);
  ctx.quadraticCurveTo(x - 22, y - 76, x - 12, y - 70);
  ctx.lineTo(x - 4, y - 88);
  ctx.closePath();
  ctx.fill();
  // Ladle in hand, stirring when the stove is lit.
  const stir = state.flags.stoveLit ? Math.sin(t * 4) * 6 : 0;
  ctx.strokeStyle = '#8a8a96';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x + 26, y - 70);
  ctx.lineTo(x + 40 + stir, y - 30);
  ctx.stroke();
  ctx.fillStyle = '#8a8a96';
  ctx.beginPath(); ctx.ellipse(x + 40 + stir, y - 26, 7, 5, 0, 0, Math.PI * 2); ctx.fill();
}

export function drawCat(ctx, state, t) {
  const x = 784, y = 556;
  const asleep = state.flags.catFed;
  shadow(ctx, x, y + 2, 26);
  if (asleep) {
    // Curled up asleep: a round orange loaf, tail wrapped round.
    ctx.fillStyle = P.catOrange;
    ctx.beginPath();
    ctx.ellipse(x, y - 12, 26, 15, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = P.catStripe;
    for (const dx of [-14, -4, 6]) {
      ctx.fillRect(x + dx, y - 24, 4, 10);
    }
    ctx.fillStyle = P.catOrange;
    ctx.beginPath(); ctx.arc(x - 24, y - 18, 9, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = P.catStripe;
    ctx.beginPath(); ctx.arc(x - 24, y - 18, 5, 0, Math.PI * 2); ctx.fill();
    // Sleep puffs.
    ctx.fillStyle = 'rgba(240, 240, 255, 0.7)';
    const r = 4 + Math.sin(t * 2) * 1.5;
    ctx.beginPath(); ctx.arc(x - 34, y - 34 - Math.sin(t * 2) * 4, r, 0, Math.PI * 2); ctx.fill();
  } else {
    // Sitting up, tail flicking, guarding the meatball.
    const flick = Math.sin(t * 3) * 6;
    ctx.strokeStyle = P.catOrange;
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x + 16, y - 6);
    ctx.quadraticCurveTo(x + 34, y - 2, x + 30 + flick, y - 18);
    ctx.stroke();
    ctx.fillStyle = P.catOrange;
    ctx.beginPath();
    ctx.ellipse(x, y - 18, 20, 16, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath(); ctx.arc(x, y - 40, 13, 0, Math.PI * 2); ctx.fill();
    // Ears.
    ctx.beginPath(); ctx.moveTo(x - 11, y - 48); ctx.lineTo(x - 8, y - 60); ctx.lineTo(x - 2, y - 50); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(x + 2, y - 50); ctx.lineTo(x + 8, y - 60); ctx.lineTo(x + 11, y - 48); ctx.closePath(); ctx.fill();
    ctx.fillStyle = P.catStripe;
    for (const dx of [-10, 0, 10]) ctx.fillRect(x + dx - 2, y - 30, 4, 12);
    // Eyes watching you.
    ctx.fillStyle = '#1d1226';
    ctx.beginPath(); ctx.arc(x - 5, y - 42, 2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(x + 5, y - 42, 2, 0, Math.PI * 2); ctx.fill();
    // The stolen meatball, held under one paw.
    ctx.fillStyle = '#a86a3a';
    ctx.beginPath(); ctx.arc(x - 22, y - 4, 8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#c98a4a';
    ctx.beginPath(); ctx.arc(x - 24, y - 6, 3, 0, Math.PI * 2); ctx.fill();
  }
}

export function drawDarto(ctx, state, t) {
  const x = 1048, y = 566;
  const eating = state.flags.bowlServed;
  shadow(ctx, x, y + 2, 34);
  // Watchman uniform, seated on the bench.
  ctx.fillStyle = P.dartoUniform;
  ctx.beginPath();
  ctx.roundRect(x - 30, y - 86, 60, 88, 10);
  ctx.fill();
  // Baton across the lap.
  ctx.strokeStyle = '#2f3d55';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(x - 26, y - 22);
  ctx.lineTo(x + 26, y - 14);
  ctx.stroke();
  // Head + cap.
  ctx.fillStyle = '#d8a878';
  ctx.beginPath(); ctx.arc(x, y - 100, 14, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = P.dartoCap;
  ctx.beginPath(); ctx.arc(x, y - 104, 14, Math.PI, 0); ctx.fill();
  ctx.fillRect(x - 14, y - 106, 28, 5);
  // Moustache.
  ctx.strokeStyle = '#3a2a1a';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(x - 8, y - 94); ctx.quadraticCurveTo(x, y - 90, x + 8, y - 94); ctx.stroke();
  if (eating) {
    // Bowl in hand, spoon rising to the mouth.
    const lift = Math.sin(t * 2.5) * 5;
    ctx.fillStyle = '#f2e3c6';
    ctx.beginPath(); ctx.ellipse(x - 34, y - 40, 14, 8, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#c96f4a';
    ctx.beginPath(); ctx.ellipse(x - 34, y - 42, 11, 4, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#8a8a96';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x - 30, y - 44);
    ctx.lineTo(x - 8, y - 92 + lift);
    ctx.stroke();
    // Happy steam curls from the bowl.
    ctx.fillStyle = P.steam;
    ctx.beginPath();
    ctx.ellipse(x - 34 + Math.sin(t * 2) * 3, y - 62, 6, 10, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}
