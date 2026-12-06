// Warung Senja — dialogue: the typewriter box and every line the game speaks,
// including Mak Sari's memory lines, which change as the player helps her.

// All spoken lines live here, in one place, so the story reads as one voice.
export const LINES = {
  debt: { who: 'Mak Sari', text: "Raka! Yesterday's bowl — two thousand. You still owe me." },
  stoveCold: { who: 'Raka', text: 'The charcoal is cold. I need something to fan it with.' },
  crateBellows: { who: 'Raka', text: 'Bellows! Tucked behind the crate, right where I left them.' },
  stoveLit: { who: 'Mak Sari', text: 'There it is — the broth sings again. You may yet eat tonight.' },
  stoveLitRaka: { who: 'Raka', text: 'The charcoal catches. The broth sings again.' },
  catGuard: { who: 'Raka', text: 'Si Kuning guards the meatball. He wants something fishy.' },
  catFed: { who: 'Mak Sari', text: 'Ha! The thief trades his prize for a fish. Even cats pay their debts.' },
  catAsleep: { who: 'Raka', text: 'Si Kuning dreams of fish. He will steal no more.' },
  bowlReady: { who: 'Mak Sari', text: 'Debt worked off, Raka. Take it to Pak Darto while it is hot.' },
  win: { who: 'Pak Darto', text: 'Ah — the last bowl. The night watch can begin.' },
  lanternLook: { who: 'Raka', text: 'The lantern is unlit. It only flares when the last bowl is served.' },
  lanternWon: { who: 'Raka', text: 'Look at it burn. The whole street can see us now.' },
  potCold: { who: 'Raka', text: 'The pot is cold as a well. Light the stove first.' },
  potNoMeatball: { who: 'Raka', text: 'The broth needs its last meatball — and Si Kuning has it.' },
  dartoWaiting: { who: 'Pak Darto', text: 'One bowl, Raka. My round starts when my belly is full.' },
  dartoNoBowl: { who: 'Raka', text: 'No bowl yet. Mak Sari will ladle one when the stove is lit.' },
  crateEmpty: { who: 'Raka', text: 'Just old sacks and one very smug cat hair.' },
  ticketUse: { who: 'Raka', text: 'The bus left hours ago. Tonight, I serve noodles.' },
  fishWrong: { who: 'Raka', text: 'A dried fish on that? It would only make things worse.' },
  bellowsWrong: { who: 'Raka', text: 'Fanning that will not help anyone.' },
  meatballWrong: { who: 'Raka', text: 'The meatball belongs in the broth, not there.' },
  bowlWrong: { who: 'Raka', text: 'This bowl is for Pak Darto, hot and whole.' },
  sariIdle: { who: 'Mak Sari', text: 'The stove is cold, the cat is a thief, and you owe me two thousand.' },
  sariStove: { who: 'Mak Sari', text: 'The fire is back. Now get that meatball off the thief.' },
  sariCat: { who: 'Mak Sari', text: 'Cat fed, fire lit. Ladle time — bring me the meatball.' },
};

// The dialogue box: typewriter text, one line at a time.
export class Dialogue {
  constructor() {
    this.who = '';
    this.full = '';
    this.shown = 0;
    this.active = false;
  }

  say(line) {
    this.who = line.who;
    this.full = line.text;
    this.shown = 0;
    this.active = true;
  }

  // Instant full text (used by screenshot staging).
  sayFull(line) {
    this.say(line);
    this.shown = this.full.length;
  }

  update(dt) {
    if (!this.active) return;
    // ~45 characters per second: fast enough to never feel like waiting.
    this.shown = Math.min(this.full.length, this.shown + dt * 45);
  }

  get done() {
    return this.active && this.shown >= this.full.length;
  }

  get text() {
    return this.full.slice(0, Math.floor(this.shown));
  }

  draw(ctx) {
    if (!this.active) return;
    const x = 340, y = 592, w = 600, h = 68;
    ctx.fillStyle = 'rgba(20, 12, 32, 0.88)';
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 10);
    ctx.fill();
    ctx.strokeStyle = '#ffb347';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#ffb347';
    ctx.font = 'bold 14px Georgia, serif';
    ctx.textAlign = 'left';
    ctx.fillText(this.who, x + 16, y + 22);
    ctx.fillStyle = '#f7ead0';
    ctx.font = '17px Georgia, serif';
    wrapText(ctx, this.text, x + 16, y + 46, w - 32, 22);
    if (!this.done) {
      ctx.fillStyle = '#d8b98a';
      ctx.font = '12px Georgia, serif';
      ctx.textAlign = 'right';
      ctx.fillText('…', x + w - 12, y + h - 10);
      ctx.textAlign = 'left';
    }
  }
}

function wrapText(ctx, text, x, y, maxW, lh) {
  const words = text.split(' ');
  let line = '';
  let yy = y;
  for (const word of words) {
    const test = line ? line + ' ' + word : word;
    if (ctx.measureText(test).width > maxW && line) {
      ctx.fillText(line, x, yy);
      line = word;
      yy += lh;
    } else {
      line = test;
    }
  }
  ctx.fillText(line, x, yy);
}
