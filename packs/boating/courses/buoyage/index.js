// Course 1: Aids to navigation (buoys and daymarks), the U.S. lateral
// buoyage system (IALA Region B). It imports nothing, so it can be copied
// as-is into another pack. Read docs/COURSE-API.md for every field.
//
// Facts: 33 CFR Part 62 (Aids to Navigation System) and the U.S. Coast
// Guard's public-domain booklet "What You Need to Know About the Markers on
// the Water" (uscgboating.org). See docs/SOURCES.md.

// ---- items: one thing to learn each, in teaching order --------------------
export const ITEMS = [
  { id: 'green-can', label: 'Green can buoy', short: 'GC', key: 'G', kind: 'lateral',
    color: 'green', shape: 'can', light: null, parity: 'odd', side: 'port',
    text: 'A green can buoy (flat-topped) marks the port-hand side of a channel when you are returning from open water: keep it on your left. It carries an odd number, increasing as you head in. Press G when you see it.' },
  { id: 'red-nun', label: 'Red nun buoy', short: 'RN', key: 'R', kind: 'lateral',
    color: 'red', shape: 'nun', light: null, parity: 'even', side: 'starboard',
    text: '"Red, right, returning": a red nun buoy (its top comes to a cone) marks the starboard-hand side of a channel when you are returning from open water, keep it on your right. It carries an even number. Press R when you see it.' },
  { id: 'green-light', label: 'Green lighted buoy', short: 'GL', key: 'G', kind: 'lateral',
    color: 'green', shape: 'pillar', light: 'green', parity: 'odd', side: 'port',
    text: 'A lighted buoy with a green light is still a port-hand mark: keep it on your left returning, same odd numbering as a green can. Press G.' },
  { id: 'red-light', label: 'Red lighted buoy', short: 'RL', key: 'R', kind: 'lateral',
    color: 'red', shape: 'pillar', light: 'red', parity: 'even', side: 'starboard',
    text: 'A lighted buoy with a red light is still a starboard-hand mark: keep it on your right returning, same even numbering as a red nun. Press R.' },
  { id: 'preferred-channel', label: 'Preferred channel mark', kind: 'other', color: null, bands: ['green', 'red'],
    text: 'A preferred channel mark shows red and green horizontal bands. It marks a junction or fork in the channel; the color of the TOP band is the side to treat as the preferred (main) channel.' },
  { id: 'safe-water', label: 'Safe water mark', kind: 'other', color: null, stripes: 'redwhite', topmark: 'sphere',
    text: 'A safe water mark has red and white vertical stripes, and a single red sphere on top if it has a topmark at all. It marks a fairway or mid-channel: there is good, navigable water all around it.' },
  { id: 'isolated-danger', label: 'Isolated danger mark', kind: 'other', color: 'black', bands: ['red'], topmark: 'two-spheres',
    text: 'An isolated danger mark is black with one or more red horizontal bands and two black spheres stacked on top. It sits on or very near a small danger with navigable water around it: pass on any side, but not too close.' },
  { id: 'special-mark', label: 'Special mark', kind: 'other', color: 'yellow',
    text: 'A special mark is solid yellow. It gives no sailing direction by itself: it flags an area or feature, such as an anchorage, a cable area, or a data-collection buoy, so check the chart for what it means.' }
];
const BY_ID = new Map(ITEMS.map((i) => [i.id, i]));
const LATERAL = ITEMS.filter((i) => i.kind === 'lateral');
const OTHER = ITEMS.filter((i) => i.kind === 'other');
const KEYS = [...new Set(LATERAL.map((i) => i.key))].join(', ');

// Meaning phrases for the "other" marks: facts, never the formal name
// (the name only shows after the answer, via the prompt's `label`).
const MEANING = {
  'preferred-channel': 'Marks a channel junction or fork: the top band\u2019s color shows the preferred (main) side.',
  'safe-water': 'Marks a fairway or mid-channel: good, navigable water all around it.',
  'isolated-danger': 'Marks a small danger with navigable water all around it: pass on any side, not too close.',
  'special-mark': 'Marks an area or feature, such as an anchorage or a cable area: check the chart.'
};

function shuffle(list, rng) {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
const sceneOf = (item) => ({ shape: item.shape || 'other', color: item.color, light: item.light, bands: item.bands, stripes: item.stripes, topmark: item.topmark });

// ---- prompts ----------------------------------------------------------------
// Every prompt: { items, label, question, hint, scene, answer, text, solution, check }.
// The question and hint must never contain the answer (`text`), and option
// captions never carry the item's formal name: only short, factual meanings.

function colorPrompt(item) {
  return {
    items: [item.id], label: item.label, topic: 'Color of the mark',
    question: 'What color is this mark?', hint: `Press its first letter: ${KEYS}.`,
    scene: sceneOf(item), answer: { type: 'key' },
    text: `${item.color === 'red' ? 'Red' : 'Green'} (${item.key})`, solution: item.key,
    check: (key) => ({ correct: String(key).toUpperCase() === item.key, expected: item.key,
      detail: item.color === 'red' ? 'Red marks: keep them on your right (starboard) returning from the sea.' : 'Green marks: keep them on your left (port) returning from the sea.' })
  };
}

function sidePrompt(item, rng) {
  const labels = ['Port (left)', 'Starboard (right)'];
  const options = shuffle(labels, rng);
  const right = item.side === 'port' ? 'Port (left)' : 'Starboard (right)';
  return {
    items: [item.id], label: item.label, topic: 'Red, right, returning',
    question: 'Entering from open water, which side do you keep this mark on?', hint: 'Press 1 or 2.',
    scene: sceneOf(item), answer: { type: 'choose', options: options.map((label) => ({ label })) },
    text: right, solution: options.indexOf(right),
    check: (i) => ({ correct: options[i] === right, expected: right,
      detail: `"Red, right, returning": ${item.side === 'port' ? 'green marks stay to port (left)' : 'red marks stay to starboard (right)'} heading in from the sea.` })
  };
}

function numberPrompt(item, rng) {
  const labels = ['Odd numbers', 'Even numbers', 'No number'];
  const options = shuffle(labels, rng);
  const right = item.parity === 'odd' ? 'Odd numbers' : 'Even numbers';
  return {
    items: [item.id], label: item.label, topic: 'Numbering',
    question: 'What kind of number does this mark carry?', hint: 'Press 1, 2 or 3.',
    scene: sceneOf(item), answer: { type: 'choose', options: options.map((label) => ({ label })) },
    text: right, solution: options.indexOf(right),
    check: (i) => ({ correct: options[i] === right, expected: right,
      detail: `Solid ${item.color} marks are numbered ${item.parity}, increasing as you head in.` })
  };
}

function identifyPrompt(item, rng) {
  const options = shuffle(OTHER.map((o) => MEANING[o.id]), rng);
  const right = MEANING[item.id];
  return {
    items: [item.id], label: item.label, topic: 'Reading the mark',
    question: 'What does this mark tell you?', hint: 'Press 1-4.',
    scene: sceneOf(item), answer: { type: 'choose', options: options.map((label) => ({ label })) },
    text: right, solution: options.indexOf(right),
    check: (i) => ({ correct: options[i] === right, expected: right, detail: item.text.split('. ').slice(0, 2).join('. ') + '.' })
  };
}

function makePrompt(item, rng) {
  if (item.kind === 'lateral') {
    const roll = rng();
    if (roll < 0.4) return colorPrompt(item);
    if (roll < 0.7) return sidePrompt(item, rng);
    return numberPrompt(item, rng);
  }
  const roll = rng();
  if (roll < 0.6) return identifyPrompt(item, rng);
  // The "other" marks have no side/number question of their own; fall back
  // to identify so every prompt stays on a real skill.
  return identifyPrompt(item, rng);
}

// ---- drawing ----------------------------------------------------------------
// renderScene draws a buoy/daymark into an empty container. Inline SVG, no
// text on the drawing (never name-labeled; questions carry the words).
const SVG = 'http://www.w3.org/2000/svg';
function el(name, attrs = {}) {
  const n = document.createElementNS(SVG, name);
  for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
  return n;
}

function renderScene(container, scene, { size = 240, thumb = false } = {}) {
  container.innerHTML = '';
  if (!scene) return;
  const s = thumb ? Math.min(size, 110) : size;
  const svg = el('svg', { viewBox: '0 0 100 160', width: s * 0.72, height: s, role: 'img', 'aria-label': 'A navigation mark on open water' });
  svg.append(el('rect', { x: 0, y: 140, width: 100, height: 20, fill: '#0d3a52' })); // water
  const cx = 50;
  const fill = (c) => ({ red: '#d7263d', green: '#1f9e4e', yellow: '#f1c40f', black: '#1b1b1f' }[c] || '#cfd8dc');

  if (scene.bands) {
    // horizontal bands, bottom-up stack
    const bh = 60 / Math.max(scene.bands.length, 1);
    scene.bands.slice().reverse().forEach((c, i) => {
      svg.append(el('rect', { x: cx - 10, y: 140 - 60 + i * bh, width: 20, height: bh + 0.5, fill: fill(c) }));
    });
    svg.append(el('rect', { x: cx - 10, y: 80, width: 20, height: 60, fill: 'none', stroke: '#0a2330', 'stroke-width': 1 }));
  } else if (scene.stripes === 'redwhite') {
    for (let i = 0; i < 5; i++) svg.append(el('rect', { x: cx - 10 + i * 4, y: 80, width: 4, height: 60, fill: i % 2 === 0 ? fill('red') : '#f4f4f4' }));
  } else if (scene.shape === 'nun') {
    svg.append(el('rect', { x: cx - 10, y: 100, width: 20, height: 40, fill: fill(scene.color) }));
    svg.append(el('polygon', { points: `${cx - 10},100 ${cx + 10},100 ${cx},78`, fill: fill(scene.color) }));
  } else if (scene.shape === 'pillar') {
    svg.append(el('rect', { x: cx - 4, y: 70, width: 8, height: 70, fill: fill(scene.color) }));
    svg.append(el('rect', { x: cx - 10, y: 134, width: 20, height: 8, fill: fill(scene.color) }));
  } else {
    // can (flat top) or a plain yellow special mark
    svg.append(el('rect', { x: cx - 10, y: 80, width: 20, height: 60, fill: fill(scene.color) }));
  }

  if (scene.topmark === 'sphere') svg.append(el('circle', { cx, cy: 74, r: 7, fill: fill('red') }));
  if (scene.topmark === 'two-spheres') {
    svg.append(el('circle', { cx, cy: 76, r: 6, fill: fill('black') }));
    svg.append(el('circle', { cx, cy: 64, r: 6, fill: fill('black') }));
  }
  if (scene.light) svg.append(el('circle', { cx, cy: scene.shape === 'pillar' ? 66 : 76, r: 4, fill: scene.light === 'red' ? '#ff6b81' : '#7cf0a0' }));
  container.append(svg);
}

// ---- the course -----------------------------------------------------------
export default {
  id: 'buoyage',
  kind: 'visual',
  title: 'Aids to navigation: buoys and daymarks',
  summary: 'Read the U.S. lateral buoyage system: color, shape, number and light tell you which side to keep a mark on.',
  items: ITEMS,
  pools: { all: ITEMS.map((i) => i.id) },
  startSet: { all: 3 },
  levels: [{ id: 'all', title: 'Aids to navigation', pool: 'all', single: true, make: (ctx) => makePrompt(ctx.pick('all'), ctx.rng) }],
  autoLevel() { return this.levels[0]; },
  itemById: (id) => BY_ID.get(id) || null,
  gridLabel: (item) => ({ big: item.short || (item.kind === 'other' ? item.label.slice(0, 2).toUpperCase() : '?'), small: item.label }),
  intro(itemId) {
    const item = BY_ID.get(itemId);
    return { title: item.label, text: item.text, scene: sceneOf(item), answer: item.kind === 'lateral' ? item.key : item.label };
  },
  renderScene,
  keysLine: `Keys: ${KEYS} name the color of a lateral mark \u00b7 1-3 pick an answer \u00b7 ?: show the answer \u00b7 Esc: pause`,
  sources: [
    { title: '33 CFR Part 62 \u2014 Aids to Navigation System', url: 'https://www.ecfr.gov/current/title-33/section-62.25' },
    { title: 'USCG: What You Need to Know About the Markers on the Water', url: 'https://uscgboating.org/images/486.PDF' }
  ]
};
