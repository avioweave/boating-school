// Course 5: Boat handling and knots -- practical knots (cleat hitch, bowline,
// clove hitch, round turn and two half hitches), docking and anchoring
// basics, the float plan, and basic weather/water-condition judgment. It
// imports nothing, so it can be copied as-is into another pack. Read
// docs/COURSE-API.md for every field.
//
// Facts: the U.S. Coast Guard Auxiliary's public boating-skills material on
// knots, the USCG's public-domain "A Boater's Guide to the Federal
// Requirements for Recreational Boats" (float plan, pre-departure weather
// check), and Scouting America's Small-Boat Sailing merit badge pamphlet
// (knot-tying descriptions, float plan). See docs/SOURCES.md.

// ---- items: one thing to learn each, in teaching order --------------------
export const ITEMS = [
  { id: 'cleat-hitch', label: 'Cleat hitch', short: 'CL', group: 'knots', icon: 'cleat',
    fact: 'A turn around the base of the cleat, then figure-eight crossings over the horns, finished with a locking half hitch',
    text: 'The cleat hitch secures a line to a dock or boat cleat: take a full turn around the base, cross back and forth over the two horns in a figure eight, then lock it off with a final half hitch so it won\u2019t shake loose. (USCG Auxiliary boating-skills material)' },
  { id: 'bowline', label: 'Bowline', short: 'BL', group: 'knots', icon: 'loop',
    fact: 'Makes a secure loop that will not slip, yet unties easily even after a hard pull',
    text: 'The bowline ties a fixed loop in the end of a line that holds under load but still unties by hand afterward \u2014 useful for a mooring loop, a rescue sling, or bending on a sheet. A common memory aid: the rabbit (the working end) comes up out of the hole, around the tree (the standing part), and back down into the hole. (USCG Auxiliary boating-skills material; Scouting America, Small-Boat Sailing)' },
  { id: 'clove-hitch', label: 'Clove hitch', short: 'CH', group: 'knots', icon: 'wraps',
    fact: 'A quick, temporary hitch around a post or rail that can work loose over time',
    text: 'The clove hitch attaches a line to a post, rail or piling quickly, but it can work itself loose as a boat bobs on waves, so it is for a short, attended tie-up, not for leaving a boat unattended. (USCG Auxiliary boating-skills material; Scouting America, Small-Boat Sailing)' },
  { id: 'round-turn-hitches', label: 'Round turn and two half hitches', short: 'RT', group: 'knots', icon: 'ring-hitch',
    fact: 'A strong way to tie a line to a post, ring or piling, such as an anchor rode to a sampson post',
    text: 'A round turn and two half hitches is a strong, secure way to make a line fast to a ring or post: a full turn to take the strain, then two half hitches to lock it. A common use is tying an anchor rode to the boat. (USCG Auxiliary boating-skills material)' },
  { id: 'fenders', label: 'Fenders', short: 'FN', group: 'docking', icon: 'fender',
    fact: 'Hung over the side at the height of the rub rail, at the point of contact with the dock or another boat',
    text: 'Fenders cushion the hull against a dock, piling or another boat. Hang them over the side where contact will actually happen, at the height of the rub rail \u2014 too high or too low and they do nothing.' },
  { id: 'dock-lines', label: 'Dock lines', short: 'DL', group: 'docking', icon: 'dock-lines',
    fact: 'Bow line, stern line, and fore-and-aft spring lines that keep the boat from surging along the dock',
    text: 'A boat alongside a dock is usually held by a bow line and a stern line (holding it in), plus a bow spring and a stern spring (running fore-and-aft) that stop it from surging forward or back with wakes and wind.' },
  { id: 'approach-slow', label: 'Approaching a dock', short: 'AP', group: 'docking', icon: 'approach',
    fact: 'Approach slowly, into the wind or current when possible, with a plan for which line goes ashore first',
    text: 'Dock slowly and under control, approaching into the wind or current when you can so it helps you stop rather than push you in. Decide which line (usually a spring line) goes ashore first before you get close, not after.' },
  { id: 'anchor-scope', label: 'Anchor rode scope', short: 'SC', group: 'anchoring', icon: 'scope',
    fact: 'About 5 to 7 times the depth of water (plus freeboard) for a normal overnight set',
    text: 'Scope is the ratio of anchor rode let out to the depth of water (plus the height of the bow above the water). About 5:1 to 7:1 gives the anchor a shallow enough pull angle to dig in and hold in normal conditions; more scope in rough weather, less in a crowded anchorage if everyone agrees.' },
  { id: 'anchor-set', label: 'Setting the anchor', short: 'AS', group: 'anchoring', icon: 'anchor',
    fact: 'Lower it under control (never just drop it), let out the scope, then back down gently to dig it in',
    text: 'Lower the anchor under control rather than dropping it in a pile, let out the full scope as the boat drifts back, then back down gently under power to set the flukes into the bottom before trusting it to hold.' },
  { id: 'float-plan', label: 'A float plan', short: 'FP', group: 'planning', icon: 'plan',
    fact: 'Tells a responsible person ashore your boat, route, who is aboard, and when to expect you back',
    text: 'A float plan is left with a responsible person who is not on the boat: a description of the boat, the planned route, who is aboard, and when to expect you back. If you\u2019re overdue, that person is who calls for help and tells searchers where to look. (USCG, A Boater\u2019s Guide to the Federal Requirements for Recreational Boats; Scouting America, Small-Boat Sailing)' },
  { id: 'weather-check', label: 'Checking the weather', short: 'WX', group: 'planning', icon: 'weather',
    fact: 'Check the forecast before you leave, keep watching the sky, and head in well before a storm arrives',
    text: 'Check the marine forecast before departing and keep an eye on the sky and water conditions while underway; darkening skies, a sudden wind shift or a dropping barometer mean head for shelter early, not at the last minute. Wait out any lightning before resuming activity. (USCG, A Boater\u2019s Guide to the Federal Requirements for Recreational Boats; Scouting America, Small-Boat Sailing)' },
  { id: 'line-not-rope', label: '\u201cLine,\u201d not \u201crope\u201d', short: 'LN', group: 'vocab', icon: 'spool',
    fact: 'Once it is rigged and doing a job aboard a boat, it is called a line, not a rope',
    text: 'On a boat, cordage is called by its job once it is put to work: a dock line, an anchor rode, a sheet, a halyard. \u201cRope\u201d is what it\u2019s called coiled on the shelf before it\u2019s rigged. (USCG Auxiliary boating-skills material)' }
];
const BY_ID = new Map(ITEMS.map((i) => [i.id, i]));

function shuffle(list, rng) {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function optionsFor(item, rng, n = 4) {
  const mates = shuffle(ITEMS.filter((i) => i.group === item.group && i.id !== item.id), rng);
  const rest = shuffle(ITEMS.filter((i) => i.id !== item.id && i.group !== item.group), rng);
  const distractors = [...mates, ...rest].slice(0, n - 1);
  return shuffle([item, ...distractors], rng);
}

const sceneOf = (item) => ({ icon: item.icon });

// ---- prompts ----------------------------------------------------------------
// Every prompt: { items, label, question, hint, scene, answer, text, solution, check }.
// Fixed, factual questions (never the answer) with the right fact among 2-4
// shuffled choices.

const QUESTION = {
  'cleat-hitch': 'How do you tie a line off to a dock cleat?',
  bowline: 'What makes the bowline useful compared to just tying a loop any old way?',
  'clove-hitch': 'What is the clove hitch good for, and what is its weakness?',
  'round-turn-hitches': 'What is a round turn and two half hitches used for?',
  fenders: 'Where should fenders be hung before you come alongside a dock?',
  'dock-lines': 'What lines normally hold a boat alongside a dock?',
  'approach-slow': 'How should you approach a dock?',
  'anchor-scope': 'About how much anchor rode should you let out for a normal overnight anchorage?',
  'anchor-set': 'What is the right way to set an anchor?',
  'float-plan': 'What is a float plan, and who should have a copy of it?',
  'weather-check': 'What should you do about the weather before and during a trip?',
  'line-not-rope': 'Once cordage is rigged and working on a boat, what is it called?'
};

function meaningPrompt(item, rng) {
  const options = optionsFor(item, rng);
  const right = item.fact;
  const labels = options.map((o) => o.fact);
  return {
    items: [item.id], label: item.label, topic: 'Boat handling and knots',
    question: QUESTION[item.id] || 'What is the right technique?', hint: 'Press 1-4.',
    scene: sceneOf(item), answer: { type: 'choose', options: labels.map((label) => ({ label })) },
    text: right, solution: labels.indexOf(right),
    check: (i) => ({ correct: labels[i] === right, expected: right, detail: item.text.split('. ').slice(0, 2).join('. ') + '.' })
  };
}

function makePrompt(item, rng) { return meaningPrompt(item, rng); }

// ---- drawing ----------------------------------------------------------------
// renderScene draws a knot/handling icon into an empty container. Inline SVG,
// no text on the drawing (never name-labeled; questions carry the words).
const SVG = 'http://www.w3.org/2000/svg';
function el(name, attrs = {}) {
  const n = document.createElementNS(SVG, name);
  for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
  return n;
}

function drawIcon(svg, icon, cx, cy) {
  switch (icon) {
    case 'cleat':
      svg.append(el('rect', { x: cx - 4, y: cy - 20, width: 8, height: 40, rx: 3, fill: '#8a5a2b' }));
      svg.append(el('ellipse', { cx: cx - 14, cy: cy - 14, rx: 10, ry: 5, fill: '#8a5a2b' }));
      svg.append(el('ellipse', { cx: cx + 14, cy: cy + 14, rx: 10, ry: 5, fill: '#8a5a2b' }));
      svg.append(el('path', { d: `M${cx - 18},${cy + 20} Q${cx},${cy} ${cx + 18},${cy - 20}`, fill: 'none', stroke: '#f1c40f', 'stroke-width': 3 }));
      break;
    case 'loop':
      svg.append(el('circle', { cx, cy, r: 16, fill: 'none', stroke: '#f1c40f', 'stroke-width': 4 }));
      svg.append(el('path', { d: `M${cx},${cy + 16} L${cx},${cy + 38}`, fill: 'none', stroke: '#f1c40f', 'stroke-width': 4 }));
      break;
    case 'wraps':
      for (let i = 0; i < 3; i++) svg.append(el('ellipse', { cx, cy: cy - 14 + i * 14, rx: 16, ry: 5, fill: 'none', stroke: '#f1c40f', 'stroke-width': 3 }));
      svg.append(el('line', { x1: cx - 2, y1: cy - 30, x2: cx - 2, y2: cy + 20, stroke: '#4a6d80', 'stroke-width': 5 }));
      break;
    case 'ring-hitch':
      svg.append(el('circle', { cx, cy: cy - 10, r: 10, fill: 'none', stroke: '#cfd8dc', 'stroke-width': 4 }));
      svg.append(el('path', { d: `M${cx - 8},${cy} Q${cx},${cy + 20} ${cx + 8},${cy}`, fill: 'none', stroke: '#f1c40f', 'stroke-width': 3 }));
      svg.append(el('path', { d: `M${cx - 10},${cy + 8} Q${cx},${cy + 26} ${cx + 10},${cy + 8}`, fill: 'none', stroke: '#f1c40f', 'stroke-width': 3 }));
      break;
    case 'fender':
      svg.append(el('rect', { x: cx - 8, y: cy - 20, width: 16, height: 40, rx: 8, fill: '#f4f4f4' }));
      svg.append(el('rect', { x: cx - 18, y: cy + 24, width: 36, height: 10, fill: '#4a6d80' })); // dock edge
      break;
    case 'dock-lines':
      svg.append(el('rect', { x: cx - 30, y: cy + 16, width: 60, height: 10, fill: '#4a6d80' }));
      svg.append(el('rect', { x: cx - 24, y: cy - 10, width: 48, height: 20, rx: 4, fill: '#2fb8c9' }));
      svg.append(el('line', { x1: cx - 20, y1: cy + 2, x2: cx - 28, y2: cy + 20, stroke: '#f1c40f', 'stroke-width': 2 }));
      svg.append(el('line', { x1: cx + 20, y1: cy + 2, x2: cx + 28, y2: cy + 20, stroke: '#f1c40f', 'stroke-width': 2 }));
      svg.append(el('line', { x1: cx - 10, y1: cy + 8, x2: cx + 10, y2: cy + 20, stroke: '#f1c40f', 'stroke-width': 2 }));
      break;
    case 'approach':
      svg.append(el('rect', { x: cx - 30, y: cy + 16, width: 60, height: 10, fill: '#4a6d80' }));
      svg.append(el('polygon', { points: `${cx - 10},${cy - 24} ${cx + 10},${cy - 24} ${cx},${cy - 4}`, fill: '#2fb8c9' }));
      svg.append(el('line', { x1: cx, y1: cy - 24, x2: cx, y2: cy + 8, stroke: '#2fb8c9', 'stroke-width': 2, 'stroke-dasharray': '4 4' }));
      break;
    case 'scope':
      svg.append(el('rect', { x: 0, y: cy + 30, width: 100, height: 20, fill: '#0d3a52' }));
      svg.append(el('circle', { cx, cy: cy - 10, r: 8, fill: '#2fb8c9' }));
      svg.append(el('path', { d: `M${cx},${cy - 2} L${cx - 28},${cy + 30}`, fill: 'none', stroke: '#9fd', 'stroke-width': 2 }));
      svg.append(el('path', { d: `M${cx - 28},${cy + 30} l-6,-4 M${cx - 28},${cy + 30} l4,-6`, fill: 'none', stroke: '#9fd', 'stroke-width': 2 }));
      break;
    case 'anchor':
      svg.append(el('circle', { cx, cy: cy - 18, r: 5, fill: 'none', stroke: '#cfd8dc', 'stroke-width': 3 }));
      svg.append(el('line', { x1: cx, y1: cy - 13, x2: cx, y2: cy + 14, stroke: '#cfd8dc', 'stroke-width': 3 }));
      svg.append(el('line', { x1: cx - 16, y1: cy, x2: cx + 16, y2: cy, stroke: '#cfd8dc', 'stroke-width': 3 }));
      svg.append(el('path', { d: `M${cx - 16},${cy + 14} q0,10 16,10 q16,0 16,-10`, fill: 'none', stroke: '#cfd8dc', 'stroke-width': 3 }));
      break;
    case 'plan':
      svg.append(el('rect', { x: cx - 18, y: cy - 24, width: 36, height: 48, rx: 3, fill: '#cfd8dc' }));
      for (let i = 0; i < 4; i++) svg.append(el('rect', { x: cx - 12, y: cy - 14 + i * 10, width: 24 - (i % 2) * 6, height: 4, fill: '#113848' }));
      break;
    case 'weather':
      svg.append(el('circle', { cx: cx - 8, cy: cy - 10, r: 14, fill: '#f1c40f' }));
      svg.append(el('ellipse', { cx: cx + 10, cy, rx: 20, ry: 12, fill: '#cfd8dc' }));
      break;
    case 'spool':
      svg.append(el('rect', { x: cx - 4, y: cy - 20, width: 8, height: 40, fill: '#8a5a2b' }));
      svg.append(el('ellipse', { cx, cy: cy - 20, rx: 18, ry: 6, fill: '#8a5a2b' }));
      svg.append(el('ellipse', { cx, cy: cy + 20, rx: 18, ry: 6, fill: '#8a5a2b' }));
      svg.append(el('path', { d: `M${cx - 16},${cy - 16} Q${cx},${cy} ${cx + 16},${cy + 16}`, fill: 'none', stroke: '#f1c40f', 'stroke-width': 3 }));
      break;
  }
}

function renderScene(container, scene, { size = 240, thumb = false } = {}) {
  container.innerHTML = '';
  if (!scene) return;
  const s = thumb ? Math.min(size, 110) : size;
  const svg = el('svg', { viewBox: '0 0 100 160', width: s * 0.72, height: s, role: 'img', 'aria-label': 'A knot or boat-handling technique' });
  svg.append(el('rect', { x: 0, y: 140, width: 100, height: 20, fill: '#0d3a52' })); // water
  drawIcon(svg, scene.icon, 50, 76);
  container.append(svg);
}

// ---- the course -----------------------------------------------------------
export default {
  id: 'knots',
  kind: 'visual',
  title: 'Boat handling and knots',
  summary: 'Cleat hitch, bowline, clove hitch and more; docking and anchoring basics; the float plan; basic weather judgment.',
  items: ITEMS,
  pools: { all: ITEMS.map((i) => i.id) },
  startSet: { all: 3 },
  levels: [{ id: 'all', title: 'Boat handling and knots', pool: 'all', single: true, make: (ctx) => makePrompt(ctx.pick('all'), ctx.rng) }],
  autoLevel() { return this.levels[0]; },
  itemById: (id) => BY_ID.get(id) || null,
  gridLabel: (item) => ({ big: item.short || item.group.slice(0, 2).toUpperCase(), small: item.label }),
  intro(itemId) {
    const item = BY_ID.get(itemId);
    return { title: item.label, text: item.text, scene: sceneOf(item), answer: item.fact };
  },
  renderScene,
  keysLine: 'Keys: 1-4 pick an answer \u00b7 ?: show the answer \u00b7 Esc: pause',
  sources: [
    { title: 'USCG Auxiliary: boating knots (cleat hitch, bowline, clove hitch, round turn and two half hitches)', url: 'https://wow.uscgaux.info/content.php?category=boating-knots&unit=070-08-04' },
    { title: 'USCG: A Boater\u2019s Guide to the Federal Requirements for Recreational Boats (float plan, weather check, operator responsibilities)', url: 'https://www.uscgboating.org/assets/1/AssetManager/Boaters-Guide-to-Federal-Requirements-for-Receational-Boats-20231108.pdf' },
    { title: 'Scouting America, Small-Boat Sailing merit badge pamphlet (knot descriptions, float plan)', url: 'https://filestore.scouting.org/filestore/Merit_Badge_ReqandRes/Pamphlets/Small%20Boat%20Sailing.pdf' }
  ]
};
