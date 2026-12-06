// Warung Senja — the puzzle chain: a small state machine over five flags.
// Every click resolves to a line, an item change, or the win — never silence.

import { LINES } from './dialogue.js';
import { addItem, removeItem } from './inventory.js';

export function newGameState() {
  return {
    flags: { stoveLit: false, catFed: false, hasMeatball: false, bowlServed: false, won: false },
    inv: ['ticket', 'fish'],
    selected: null,
    raka: { x: 170, tx: 170, walking: false, phase: 0, facing: 1 },
    hover: null,
    mouse: { x: -1, y: -1 },
    hint: false,
    muted: false,
    time: 0,
  };
}

// The "?" hint names the next step of the chain, plainly.
export function nextHint(state) {
  const f = state.flags;
  if (f.won) return 'Served! Play again, or enjoy the night.';
  if (f.bowlServed) return 'The bowl is served. The night can begin.';
  if (state.inv.includes('bowl')) return 'Take the steaming bowl to Pak Darto on the bench.';
  if (f.stoveLit && f.catFed) return 'Ladle a bowl at the broth pot — the meatball is yours.';
  if (f.stoveLit) return 'The cat has the meatball. Offer him the dried fish.';
  if (state.inv.includes('bellows')) return 'Use the bellows on the charcoal stove.';
  return 'Talk to Mak Sari, then look in the crate by the cart.';
}

function wrongUse(state, item, dlg) {
  const line =
    item === 'ticket' ? LINES.ticketUse :
    item === 'fish' ? LINES.fishWrong :
    item === 'bellows' ? LINES.bellowsWrong :
    item === 'meatball' ? LINES.meatballWrong :
    LINES.bowlWrong;
  dlg.say(line);
}

// Use `item` on hotspot `id`. Returns the sound to play.
export function useItemOn(state, item, id, dlg) {
  const f = state.flags;
  state.selected = null;
  if (item === 'bellows' && id === 'stove' && !f.stoveLit) {
    f.stoveLit = true;
    removeItem(state, 'bellows');
    dlg.say(LINES.stoveLitRaka);
    return 'whoosh';
  }
  if (item === 'fish' && id === 'cat' && !f.catFed) {
    f.catFed = true;
    f.hasMeatball = true;
    removeItem(state, 'fish');
    addItem(state, 'meatball');
    dlg.say(LINES.catFed);
    return 'purr';
  }
  if (item === 'bowl' && id === 'darto' && !f.won) {
    f.bowlServed = true;
    f.won = true;
    removeItem(state, 'bowl');
    dlg.say(LINES.win);
    return 'jingle';
  }
  wrongUse(state, item, dlg);
  return 'blip';
}

// Click a hotspot with nothing selected. Returns the sound to play.
export function useHotspot(state, id, dlg) {
  const f = state.flags;
  switch (id) {
    case 'makSari':
      if (!f.stoveLit) dlg.say(LINES.debt);
      else if (!f.catFed) dlg.say(LINES.sariStove);
      else if (!f.bowlServed) dlg.say(LINES.sariCat);
      else dlg.say(LINES.bowlReady);
      return 'blip';
    case 'stove':
      if (!f.stoveLit) { dlg.say(LINES.stoveCold); return 'blip'; }
      dlg.say(LINES.stoveLit);
      return 'whoosh';
    case 'crate':
      if (!state.inv.includes('bellows') && !f.stoveLit) {
        addItem(state, 'bellows');
        dlg.say(LINES.crateBellows);
        return 'blip';
      }
      dlg.say(LINES.crateEmpty);
      return 'blip';
    case 'cat':
      if (f.catFed) { dlg.say(LINES.catAsleep); return 'purr'; }
      dlg.say(LINES.catGuard);
      return 'blip';
    case 'pot':
      if (!f.stoveLit) { dlg.say(LINES.potCold); return 'blip'; }
      if (!f.hasMeatball) { dlg.say(LINES.potNoMeatball); return 'blip'; }
      if (!state.inv.includes('bowl')) {
        removeItem(state, 'meatball');
        addItem(state, 'bowl');
        dlg.say(LINES.bowlReady);
        return 'blip';
      }
      dlg.say(LINES.bowlReady);
      return 'blip';
    case 'darto':
      if (f.won) { dlg.say(LINES.win); return 'jingle'; }
      if (state.inv.includes('bowl')) {
        f.bowlServed = true;
        f.won = true;
        removeItem(state, 'bowl');
        dlg.say(LINES.win);
        return 'jingle';
      }
      dlg.say(LINES.dartoWaiting);
      return 'blip';
    case 'lantern':
      dlg.say(f.won ? LINES.lanternWon : LINES.lanternLook);
      return 'blip';
    default:
      return 'blip';
  }
}
