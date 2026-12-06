// Warung Senja — inventory: the strip at the bottom, item icons drawn in code,
// click-to-select then click-a-hotspot to use.

export const ITEMS = {
  ticket: { name: 'Bus ticket', desc: 'Yesterday’s bus, long gone.' },
  fish: { name: 'Dried fish', desc: 'Salty, stiff, cat-approved.' },
  bellows: { name: 'Bellows', desc: 'Old, dusty, full of wind.' },
  meatball: { name: 'Meatball', desc: 'The last one. Still warm.' },
  bowl: { name: 'Steaming bowl', desc: 'Noodles, broth, one meatball.' },
};

export function addItem(state, id) {
  if (!state.inv.includes(id)) state.inv.push(id);
}

export function removeItem(state, id) {
  state.inv = state.inv.filter((i) => i !== id);
  if (state.selected === id) state.selected = null;
}

// Draw one item's icon inside a 40x40 box at (x, y).
export function drawItemIcon(ctx, id, x, y) {
  ctx.save();
  ctx.translate(x, y);
  if (id === 'ticket') {
    ctx.fillStyle = '#f2d8a0';
    ctx.beginPath(); ctx.roundRect(2, 12, 36, 18, 3); ctx.fill();
    ctx.fillStyle = '#b83a2e';
    ctx.fillRect(2, 12, 8, 18);
    ctx.strokeStyle = '#5d3620';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([3, 3]);
    ctx.beginPath(); ctx.moveTo(12, 12); ctx.lineTo(12, 30); ctx.stroke();
    ctx.setLineDash([]);
  } else if (id === 'fish') {
    ctx.fillStyle = '#c98a4a';
    ctx.beginPath(); ctx.ellipse(18, 20, 13, 6, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(30, 20); ctx.lineTo(38, 13); ctx.lineTo(38, 27); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#1d1226';
    ctx.beginPath(); ctx.arc(9, 18, 1.6, 0, Math.PI * 2); ctx.fill();
  } else if (id === 'bellows') {
    ctx.fillStyle = '#8a5a34';
    ctx.beginPath(); ctx.moveTo(8, 10); ctx.lineTo(32, 16); ctx.lineTo(32, 26); ctx.lineTo(8, 32); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#5d3620';
    ctx.fillRect(30, 12, 6, 18);
    ctx.strokeStyle = '#d8b98a';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(8, 14); ctx.lineTo(2, 8); ctx.moveTo(8, 28); ctx.lineTo(2, 34); ctx.stroke();
  } else if (id === 'meatball') {
    ctx.fillStyle = '#a86a3a';
    ctx.beginPath(); ctx.arc(20, 22, 11, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#c98a4a';
    ctx.beginPath(); ctx.arc(16, 18, 4, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#8a8a96';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(28, 12); ctx.lineTo(12, 32); ctx.stroke();
  } else if (id === 'bowl') {
    ctx.fillStyle = '#f2e3c6';
    ctx.beginPath(); ctx.ellipse(20, 26, 14, 7, 0, 0, Math.PI); ctx.fill();
    ctx.fillStyle = '#c96f4a';
    ctx.beginPath(); ctx.ellipse(20, 24, 11, 4, 0, Math.PI, 0); ctx.fill();
    ctx.strokeStyle = 'rgba(235,235,245,0.8)';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(15, 16); ctx.quadraticCurveTo(13, 10, 16, 6); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(24, 16); ctx.quadraticCurveTo(26, 10, 23, 6); ctx.stroke();
  }
  ctx.restore();
}

export function drawInventory(ctx, state) {
  const y = 668, h = 46;
  ctx.fillStyle = 'rgba(20, 12, 32, 0.88)';
  ctx.fillRect(0, y, 1280, h);
  ctx.fillStyle = '#ffb347';
  ctx.fillRect(0, y, 1280, 2);
  ctx.fillStyle = '#d8b98a';
  ctx.font = 'bold 13px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('POCKET', 18, y + 28);
  let x = 100;
  for (const id of state.inv) {
    const sel = state.selected === id;
    ctx.fillStyle = sel ? 'rgba(255, 179, 71, 0.35)' : 'rgba(255, 255, 255, 0.08)';
    ctx.beginPath();
    ctx.roundRect(x, y + 5, 150, 36, 8);
    ctx.fill();
    if (sel) {
      ctx.strokeStyle = '#ffb347';
      ctx.lineWidth = 2;
      ctx.stroke();
    }
    drawItemIcon(ctx, id, x + 4, y + 3);
    ctx.fillStyle = '#f7ead0';
    ctx.font = '14px Georgia, serif';
    ctx.fillText(ITEMS[id].name, x + 48, y + 28);
    x += 158;
  }
  if (state.inv.length === 0) {
    ctx.fillStyle = '#d8b98a';
    ctx.font = 'italic 14px Georgia, serif';
    ctx.fillText('Nothing in your pockets but lint.', x, y + 28);
  }
}

// Which inventory slot (if any) sits under a click.
export function slotAt(state, x, y) {
  if (y < 673 || y > 709) return null;
  let sx = 100;
  for (const id of state.inv) {
    if (x >= sx && x <= sx + 150) return id;
    sx += 158;
  }
  return null;
}
