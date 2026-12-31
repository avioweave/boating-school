// Course 2: Required safety equipment for recreational boats (PFDs, fire
// extinguishers, visual distress signals, sound-producing devices and
// navigation lights). It imports nothing, so it can be copied as-is into
// another pack. Read docs/COURSE-API.md for every field.
//
// Facts: 33 CFR Part 175 (Equipment Requirements, Subchapter S -- Boating
// Safety), 46 CFR 25.30-20 (fire extinguishers), 33 CFR Part 83 (Inland
// Navigation Rules, Rules 23 and 33: lights and sound signals), and the
// U.S. Coast Guard's public-domain "A Boater's Guide to the Federal
// Requirements for Recreational Boats". See docs/SOURCES.md.

// ---- items: one thing to learn each, in teaching order --------------------
// Each item names one requirement. `range` (when present) is the boat-length
// band it applies to, in feet or meters, used to draw a length scale and to
// generate an in-range scenario length; it is never the answer by itself.
export const ITEMS = [
  { id: 'pfd-wearable', label: 'Wearable PFD, one per person', short: 'W1', group: 'pfd', icon: 'jacket',
    fact: 'One wearable PFD (life jacket) for every person on board',
    text: 'Every recreational vessel must carry at least one wearable PFD (life jacket) for each person on board. Each PFD must be used as its approval label and owner\u2019s manual direct. (33 CFR 175.15(a))' },
  { id: 'pfd-throwable', label: 'Throwable PFD, boats 16 ft and up', short: 'W4', group: 'pfd', icon: 'ring', range: { min: 16, max: 65, unit: 'ft' },
    fact: 'One throwable PFD, in addition to the wearable ones',
    text: 'A recreational boat 16 feet or more in length (other than a canoe or kayak) must also carry one throwable PFD (Type IV), in addition to its wearable PFDs. (33 CFR 175.15(b), 175.17(a))' },
  { id: 'pfd-children', label: 'PFDs for children underway', short: 'CH', group: 'pfd', icon: 'child',
    fact: 'Each child under 13 must wear a PFD underway, unless below decks or in an enclosed cabin',
    text: 'Any person under 13 years old aboard a moving recreational vessel must wear an appropriate PFD, unless they are below decks or in an enclosed cabin. (33 CFR 175.15(c))' },
  { id: 'fire-small', label: 'Fire extinguisher, under 26 ft', short: 'F1', group: 'fire', icon: 'extinguisher', range: { min: 0, max: 26, unit: 'ft' },
    fact: 'One B-I (5-B) portable fire extinguisher',
    text: 'A motorboat under 26 feet, with no fixed fire-extinguishing system in its machinery space, must carry at least one B-I (5-B) portable fire extinguisher. (46 CFR 25.30-20(a))' },
  { id: 'fire-medium', label: 'Fire extinguishers, 26 to under 40 ft', short: 'F2', group: 'fire', icon: 'extinguisher', range: { min: 26, max: 40, unit: 'ft' },
    fact: 'Two B-I (5-B) portable fire extinguishers (one, with a fixed system)',
    text: '26 feet up to 40 feet, with no fixed system: two B-I (5-B) portable fire extinguishers. A fixed system in the machinery space lowers that to one. (46 CFR 25.30-20(a))' },
  { id: 'fire-large', label: 'Fire extinguishers, 40 to 65 ft', short: 'F3', group: 'fire', icon: 'extinguisher', range: { min: 40, max: 65, unit: 'ft' },
    fact: 'Three B-I (5-B) portable fire extinguishers (two, with a fixed system)',
    text: '40 feet up to 65 feet, with no fixed system: three B-I (5-B) portable fire extinguishers. A fixed system in the machinery space lowers that to two. (46 CFR 25.30-20(a))' },
  { id: 'vds-16plus', label: 'Visual distress signals, 16 ft and up', short: 'D1', group: 'vds', icon: 'flare', range: { min: 16, max: 65, unit: 'ft' },
    fact: 'Both day and night visual distress signals',
    text: 'On coastal waters, the Great Lakes, or territorial seas (and connecting waters until they narrow below 2 nautical miles wide), a boat 16 feet or more must carry both day-use and night-use visual distress signals. (33 CFR 175.110(a))' },
  { id: 'vds-under16', label: 'Visual distress signals, under 16 ft', short: 'D2', group: 'vds', icon: 'flare', range: { min: 0, max: 16, unit: 'ft' },
    fact: 'Night signals only, and only between sunset and sunrise',
    text: 'On those same waters, a boat under 16 feet needs only night-use visual distress signals, and only when operating between sunset and sunrise. (33 CFR 175.110(b))' },
  { id: 'vds-devices', label: 'Which signal works when', short: 'D3', group: 'vds', icon: 'flag',
    fact: 'Red flares work day and night; orange smoke and the orange flag are day only; the electric distress light is night only',
    text: 'Hand-held or aerial red flares count for both day and night. Orange smoke and the orange distress flag are day only. An electric distress light is night only. (33 CFR 175.130)' },
  { id: 'sound-small', label: 'Sound signal, under 12 meters', short: 'S1', group: 'sound', icon: 'horn', range: { min: 0, max: 12, unit: 'm' },
    fact: 'Some other means of making an efficient sound signal (no whistle or bell required)',
    text: 'A vessel under 12 meters (about 39.4 feet) is not required to carry a whistle or bell, but must have some other means of making an efficient sound signal \u2014 a athletic whistle or a portable air horn satisfies this. (33 CFR 83.33(b), Rule 33)' },
  { id: 'sound-large', label: 'Sound signal, 12 meters and up', short: 'S2', group: 'sound', icon: 'horn', range: { min: 12, max: 100, unit: 'm' },
    fact: 'A whistle at 12 meters, and a bell as well at 20 meters',
    text: 'A vessel 12 meters or more must carry a whistle; at 20 meters or more it must also carry a bell. (33 CFR 83.33(a), Rule 33)' },
  { id: 'lights-small', label: 'Navigation lights, under 12 meters', short: 'L1', group: 'lights', icon: 'lights', range: { min: 0, max: 12, unit: 'm' },
    fact: 'One all-round white light, plus sidelights',
    text: 'A power-driven vessel under 12 meters may, in place of the standard set, show one all-round white light plus sidelights (red to port, green to starboard). (33 CFR 83.23(d), Rule 23(d))' },
  { id: 'lights-standard', label: 'Navigation lights, standard set', short: 'L2', group: 'lights', icon: 'lights', range: { min: 12, max: 100, unit: 'm' },
    fact: 'A masthead light forward, sidelights, and a sternlight',
    text: 'Underway, a power-driven vessel shows a masthead light forward, sidelights, and a sternlight. A second, higher masthead light abaft is required only at 50 meters or more. (33 CFR 83.23(a), Rule 23(a))' },
  { id: 'ecos', label: 'Engine cut-off switch (ECOS) link', short: 'EC', group: 'legal', icon: 'ecos',
    fact: 'Wear the engine cut-off switch link while operating on plane or above displacement speed, so the engine stops if you are thrown from the helm',
    text: 'Most boats under 26 feet built with an engine cut-off switch (ECOS) must have one installed, and the operator must wear its link (or wireless equivalent) while operating on plane or above displacement speed, unless the helm is in an enclosed cabin or the boat has no ECOS and isn\u2019t required to. (46 U.S.C. 4312)' },
  { id: 'bui', label: 'Boating under the influence (BUI)', short: 'BU', group: 'legal', icon: 'bui',
    fact: 'Illegal at a blood alcohol concentration of 0.08% or more for a recreational boat, or at any level with visible impairment',
    text: 'Operating a recreational vessel is boating under the influence at a blood alcohol concentration of 0.08% or more, the same federal standard that applies to driving. An operator can also be cited at any BAC if alcohol or drugs visibly affect their speech, movement or behavior. It is a federal and state offense, with civil and criminal penalties. (33 CFR 95.020, 46 U.S.C. 2302(c))' }
];
const BY_ID = new Map(ITEMS.map((i) => [i.id, i]));
const GROUPS = [...new Set(ITEMS.map((i) => i.group))];

function shuffle(list, rng) {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
const sceneOf = (item) => ({ icon: item.icon, range: item.range });

// ---- prompts ----------------------------------------------------------------
// Every prompt: { items, label, question, hint, scene, answer, text, solution, check }.
// The question and hint must never contain the answer (`text`/`fact`); option
// captions never carry the item's formal name: only short, factual outcomes.

function meaningPrompt(item, rng) {
  const groupMates = ITEMS.filter((i) => i.group === item.group);
  const options = shuffle(groupMates.map((i) => i.fact), rng);
  const right = item.fact;
  return {
    items: [item.id], label: item.label, topic: 'What the rule requires',
    question: 'What does this requirement say, at minimum?', hint: 'Press 1-4.',
    scene: sceneOf(item), answer: { type: 'choose', options: options.map((label) => ({ label })) },
    text: right, solution: options.indexOf(right),
    check: (i) => ({ correct: options[i] === right, expected: right, detail: item.text.split('. ').slice(0, 2).join('. ') + '.' })
  };
}

// A scenario question for items with a length range: pick a real length
// inside the item's own band (ctx.rng-driven, so ?seed=N repeats it) and ask
// which requirement applies, with distractors from the same length domain
// (feet for PFD/fire/VDS, meters for sound/lights).
function scenarioPrompt(item, rng) {
  const domainItems = ITEMS.filter((i) => i.range && i.range.unit === item.range.unit && ['pfd', 'fire', 'vds'].includes(i.group) === ['pfd', 'fire', 'vds'].includes(item.group));
  const options = shuffle(domainItems.map((i) => i.fact), rng);
  const right = item.fact;
  const span = item.range.max - item.range.min;
  const len = Math.round((item.range.min + 0.15 + rng() * (span - 0.3)) * 10) / 10;
  const unitWord = item.range.unit === 'm' ? 'meters' : 'feet';
  return {
    items: [item.id], label: item.label, topic: 'Applying the size rule',
    question: `A boat is ${len} ${unitWord} long. Which requirement applies?`, hint: 'Press 1-4.',
    scene: sceneOf(item), answer: { type: 'choose', options: options.map((label) => ({ label })) },
    text: right, solution: options.indexOf(right),
    check: (i) => ({ correct: options[i] === right, expected: right, detail: item.text.split('. ').slice(0, 2).join('. ') + '.' })
  };
}

function makePrompt(item, rng) {
  if (item.range && rng() < 0.55) return scenarioPrompt(item, rng);
  return meaningPrompt(item, rng);
}

// ---- drawing ----------------------------------------------------------------
// renderScene draws an equipment icon (and a length scale, if the item has
// one) into an empty container. Inline SVG, no text on the drawing (never
// name-labeled; questions carry the words).
const SVG = 'http://www.w3.org/2000/svg';
function el(name, attrs = {}) {
  const n = document.createElementNS(SVG, name);
  for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
  return n;
}

function drawIcon(svg, icon, cx, cy) {
  switch (icon) {
    case 'jacket':
      svg.append(el('rect', { x: cx - 16, y: cy - 20, width: 32, height: 42, rx: 6, fill: '#f1c40f' }));
      svg.append(el('rect', { x: cx - 16, y: cy - 20, width: 10, height: 42, fill: '#e67e22' }));
      svg.append(el('rect', { x: cx + 6, y: cy - 20, width: 10, height: 42, fill: '#e67e22' }));
      svg.append(el('circle', { cx, cy: cy - 26, r: 8, fill: '#f6cf6a' }));
      break;
    case 'child':
      svg.append(el('rect', { x: cx - 11, y: cy - 10, width: 22, height: 28, rx: 5, fill: '#f1c40f' }));
      svg.append(el('circle', { cx, cy: cy - 16, r: 6, fill: '#f6cf6a' }));
      break;
    case 'ring':
      svg.append(el('circle', { cx, cy, r: 18, fill: 'none', stroke: '#d7263d', 'stroke-width': 7 }));
      svg.append(el('circle', { cx, cy, r: 18, fill: 'none', stroke: '#f4f4f4', 'stroke-width': 7, 'stroke-dasharray': '14 14' }));
      break;
    case 'extinguisher':
      svg.append(el('rect', { x: cx - 10, y: cy - 10, width: 20, height: 38, rx: 6, fill: '#d7263d' }));
      svg.append(el('rect', { x: cx - 4, y: cy - 24, width: 8, height: 14, fill: '#1b1b1f' }));
      svg.append(el('rect', { x: cx - 14, y: cy - 28, width: 28, height: 6, rx: 3, fill: '#1b1b1f' }));
      break;
    case 'flare':
      for (let a = 0; a < 8; a++) {
        const ang = (a / 8) * Math.PI * 2;
        svg.append(el('line', { x1: cx, y1: cy, x2: cx + Math.cos(ang) * 20, y2: cy + Math.sin(ang) * 20, stroke: '#e67e22', 'stroke-width': 3 }));
      }
      svg.append(el('circle', { cx, cy, r: 7, fill: '#f1c40f' }));
      break;
    case 'flag':
      svg.append(el('line', { x1: cx - 14, y1: cy - 24, x2: cx - 14, y2: cy + 24, stroke: '#1b1b1f', 'stroke-width': 3 }));
      svg.append(el('polygon', { points: `${cx - 14},${cy - 22} ${cx + 16},${cy - 12} ${cx - 14},${cy - 2}`, fill: '#e67e22' }));
      break;
    case 'horn':
      svg.append(el('path', { d: `M${cx - 16},${cy} L${cx + 6},${cy - 14} A20,20 0 0 1 ${cx + 6},${cy + 14} Z`, fill: '#cfd8dc' }));
      break;
    case 'lights':
      svg.append(el('rect', { x: cx - 20, y: cy + 6, width: 40, height: 14, rx: 4, fill: '#113848' }));
      svg.append(el('circle', { cx: cx - 14, cy: cy - 2, r: 5, fill: '#d7263d' }));
      svg.append(el('circle', { cx: cx + 14, cy: cy - 2, r: 5, fill: '#1f9e4e' }));
      svg.append(el('circle', { cx, cy: cy - 14, r: 5, fill: '#f4f4f4' }));
      break;
    case 'ecos':
      svg.append(el('circle', { cx, cy, r: 16, fill: '#d7263d' }));
      svg.append(el('circle', { cx, cy, r: 9, fill: '#113848' }));
      svg.append(el('line', { x1: cx, y1: cy + 16, x2: cx, y2: cy + 34, stroke: '#cfd8dc', 'stroke-width': 3, 'stroke-dasharray': '3 3' }));
      svg.append(el('circle', { cx, cy: cy + 36, r: 4, fill: '#cfd8dc' }));
      break;
    case 'bui':
      svg.append(el('rect', { x: cx - 8, y: cy - 24, width: 16, height: 32, rx: 4, fill: '#cfd8dc' }));
      svg.append(el('path', { d: `M${cx - 8},${cy - 10} a8,8 0 0 0 16,0`, fill: 'none', stroke: '#8a5a2b', 'stroke-width': 2 }));
      svg.append(el('line', { x1: cx - 20, y1: cy + 14, x2: cx + 20, y2: cy + 14, stroke: '#d7263d', 'stroke-width': 4 }));
      break;
  }
}

function drawScale(svg, range) {
  const x0 = 10, x1 = 90, y = 128;
  svg.append(el('line', { x1: x0, y1: y, x2: x1, y2: y, stroke: '#4a6d80', 'stroke-width': 2 }));
  const full = range.unit === 'm' ? 60 : 70;
  const px = (v) => x0 + (Math.min(v, full) / full) * (x1 - x0);
  svg.append(el('rect', { x: px(range.min), y: y - 6, width: Math.max(2, px(range.max) - px(range.min)), height: 12, fill: '#2fb8c9', opacity: 0.55 }));
  for (const v of (range.unit === 'm' ? [0, 12, 20, 50, 60] : [0, 16, 26, 40, 65, 70])) {
    const xp = px(v);
    svg.append(el('line', { x1: xp, y1: y - 4, x2: xp, y2: y + 4, stroke: '#9fd', 'stroke-width': 1 }));
  }
}

function renderScene(container, scene, { size = 240, thumb = false } = {}) {
  container.innerHTML = '';
  if (!scene) return;
  const s = thumb ? Math.min(size, 110) : size;
  const svg = el('svg', { viewBox: '0 0 100 160', width: s * 0.72, height: s, role: 'img', 'aria-label': 'A piece of boating safety equipment' });
  svg.append(el('rect', { x: 0, y: 140, width: 100, height: 20, fill: '#0d3a52' })); // water
  drawIcon(svg, scene.icon, 50, 70);
  if (scene.range) drawScale(svg, scene.range);
  container.append(svg);
}

// ---- the course -----------------------------------------------------------
export default {
  id: 'safety-equipment',
  kind: 'visual',
  title: 'Required safety equipment',
  summary: 'PFDs by type and boat length, fire extinguishers, visual distress signals, sound-producing devices, navigation lights, the engine cut-off switch, and boating under the influence.',
  items: ITEMS,
  pools: { all: ITEMS.map((i) => i.id) },
  startSet: { all: 3 },
  levels: [{ id: 'all', title: 'Required safety equipment', pool: 'all', single: true, make: (ctx) => makePrompt(ctx.pick('all'), ctx.rng) }],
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
    { title: '33 CFR Part 175 \u2014 Equipment Requirements (Subchapter S, Boating Safety)', url: 'https://www.ecfr.gov/current/title-33/chapter-I/subchapter-S/part-175' },
    { title: '46 CFR 25.30-20 \u2014 Fire extinguishing equipment required', url: 'https://www.ecfr.gov/current/title-46/section-25.30-20' },
    { title: '33 CFR Part 83 \u2014 Navigation Rules (Rule 23: lights; Rule 33: sound signals)', url: 'https://www.ecfr.gov/current/title-33/part-83' },
    { title: 'USCG: A Boater\u2019s Guide to the Federal Requirements for Recreational Boats', url: 'https://www.uscgboating.org/assets/1/AssetManager/Boaters-Guide-to-Federal-Requirements-for-Receational-Boats-20231108.pdf' },
    { title: '46 U.S.C. 4312 \u2014 Engine cut-off switches', url: 'https://uscode.house.gov/us/usc/t46/s4312/' },
    { title: '33 CFR 95.020, 46 U.S.C. 2302(c) \u2014 Boating under the influence', url: 'https://www.ecfr.gov/current/title-33/section-95.020' }
  ]
};
