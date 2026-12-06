// Warung Senja — screenshot staging: deterministic states for ?shot=.
// Each stage sets flags, inventory, Raka's pose and the dialogue line, then
// paints twice at a fixed time so petals and flames are frozen mid-frame.

import { LINES } from './dialogue.js';
import { WALK_Y } from './config.js';

export const SHOT_TIME = 12.5;

function reset(state, dlg) {
  state.flags.stoveLit = false;
  state.flags.catFed = false;
  state.flags.hasMeatball = false;
  state.flags.bowlServed = false;
  state.flags.won = false;
  state.inv = ['ticket', 'fish'];
  state.selected = null;
  state.hint = false;
  state.raka.walking = false;
  state.raka.phase = 0;
  state.raka.facing = 1;
  state.time = SHOT_TIME;
  dlg.active = false;
}

export function stageShot(name, state, dlg) {
  state.shotMode = true;
  reset(state, dlg);
  if (name === 'cover') {
    // Raka mid-walk toward the cart, Mak Sari's debt line on screen.
    state.raka.x = 330;
    state.raka.phase = 1.2;
    state.raka.facing = 1;
    dlg.sayFull(LINES.debt);
  } else if (name === 'stove') {
    state.inv = ['ticket', 'fish', 'meatball'];
    state.flags.stoveLit = true;
    state.flags.hasMeatball = true;
    state.raka.x = 470;
    dlg.sayFull(LINES.stoveLitRaka);
  } else if (name === 'cat') {
    state.flags.stoveLit = true;
    state.flags.catFed = true;
    state.flags.hasMeatball = true;
    state.inv = ['ticket', 'meatball'];
    state.raka.x = 880;
    dlg.sayFull(LINES.catFed);
  } else if (name === 'win') {
    state.flags.stoveLit = true;
    state.flags.catFed = true;
    state.flags.hasMeatball = true;
    state.flags.bowlServed = true;
    state.flags.won = true;
    state.inv = ['ticket'];
    state.raka.x = 900;
    dlg.sayFull(LINES.win);
  } else {
    return false;
  }
  state.raka.y = WALK_Y;
  return true;
}
