// Warung Senja — shared constants: canvas size, palette, layout geometry.
// One job: numbers every other module agrees on, nothing else.

export const W = 1280;
export const H = 720;

// Walk lane: characters' feet rest on this y while they cross the street.
export const WALK_Y = 628;

// Dusk palette: deep purple sky, teal horizon band, warm amber cart light.
export const PALETTE = {
  skyTop: '#2b1d4e',
  skyMid: '#5b2a63',
  skyLow: '#c96f4a',
  horizon: '#e8a35c',
  ground: '#3a2b33',
  groundLine: '#57404a',
  cartWood: '#7a4a2b',
  cartWoodDark: '#5d3620',
  awningRed: '#b83a2e',
  awningCream: '#f2d8a0',
  lanternGlow: '#ffb347',
  lanternCore: '#ffd98a',
  flame: '#ff9a2e',
  flameCore: '#ffe066',
  steam: 'rgba(235, 235, 245, 0.55)',
  jacaranda: '#8a5fb0',
  jacarandaDark: '#6d448f',
  petal: '#b98ad4',
  rakaJacket: '#2e7f7a',
  rakaCap: '#274b63',
  sariScarf: '#c94f6d',
  sariApron: '#f2e3c6',
  catOrange: '#e08a3c',
  catStripe: '#b96a24',
  dartoUniform: '#4a5d7a',
  dartoCap: '#2f3d55',
  hudBg: 'rgba(20, 12, 32, 0.82)',
  hudBorder: '#ffb347',
  text: '#f7ead0',
  textDim: '#d8b98a',
};

// Hotspot hit rects in canvas space. `stand` is where Raka stops to use it.
export const HOTSPOTS = [
  { id: 'lantern', label: 'Lantern', verb: 'Look at the lantern', rect: [628, 372, 76, 92], stand: 640 },
  { id: 'stove', label: 'Charcoal stove', verb: 'Fan the stove', rect: [384, 516, 126, 100], stand: 470 },
  { id: 'pot', label: 'Broth pot', verb: 'Ladle a bowl', rect: [542, 408, 100, 72], stand: 590 },
  { id: 'crate', label: 'Crate', verb: 'Look in the crate', rect: [732, 552, 102, 92], stand: 782 },
  { id: 'cat', label: 'Si Kuning the cat', verb: 'Talk to the cat', rect: [740, 484, 100, 76], stand: 782 },
  { id: 'makSari', label: 'Mak Sari', verb: 'Talk to Mak Sari', rect: [492, 352, 116, 136], stand: 548 },
  { id: 'darto', label: 'Pak Darto', verb: 'Talk to Pak Darto', rect: [946, 470, 180, 180], stand: 950 },
];

// Which hotspots shimmer in the cover shot so they read as usable at a glance.
export const COVER_SHIMMER = ['lantern', 'stove', 'cat'];
