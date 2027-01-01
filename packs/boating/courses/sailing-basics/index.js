// Course 12: Sailing basics -- points of sail, the no-go zone, tacking and
// jibing, and the basic right-of-way rule between two sailboats on opposite
// tacks. It imports nothing, so it can be copied as-is into another pack.
// Read docs/COURSE-API.md for every field.
//
// Facts: standard points-of-sail terminology as taught in U.S. Sailing
// Association-affiliated beginner sailing courses (Basic Keelboat-level
// material) and the inland navigation rule on sailing-vessel right of way.
// See docs/SOURCES.md.

// ---- items: one thing to learn each, in teaching order --------------------
export const ITEMS = [
  { id: 'no-go-zone', label: 'The no-go zone', short: 'NG', group: 'points', icon: 'nogo',
    fact: 'The roughly 40-45 degree wedge either side of the true wind direction where a sailboat\\u2019s sails cannot produce drive; point into it and the boat slows, stops and drifts back',
    text: 'No sailboat can sail straight into the wind. The no-go zone is the wedge, roughly 40-45 degrees either side of the wind, where the sails luff (flap) and produce no drive; point into it and the boat slows, stops, and can drift backward. (U.S. Sailing-affiliated beginner sailing instruction, points-of-sail material)' },
  { id: 'close-hauled', label: 'Close-hauled', short: 'CH', group: 'points', icon: 'closehauled',
    fact: 'Sailing as close to the wind as the boat sails well, just outside the no-go zone, sails trimmed in all the way',
    text: 'Close-hauled means sailing as close to the wind as the boat will sail efficiently, right at the edge of the no-go zone, with the sails trimmed in all the way. To make progress toward a point upwind, a sailor tacks back and forth close-hauled on alternating sides \\u2014 called beating. (U.S. Sailing-affiliated beginner sailing instruction)' },
  { id: 'beam-reach', label: 'Beam reach', short: 'BR', group: 'points', icon: 'beamreach',
    fact: 'Sailing with the wind coming from directly over the side of the boat, about 90 degrees off the bow; often the fastest, most stable point of sail',
    text: 'A beam reach has the wind coming over the side of the boat, about 90 degrees off the bow. It is often the fastest and most stable point of sail and the classic course for a first sail, since it is easy to steer and trim. (U.S. Sailing-affiliated beginner sailing instruction)' },
  { id: 'running', label: 'Running downwind', short: 'RN', group: 'points', icon: 'running',
    fact: 'Sailing with the wind directly behind the boat, sails eased all the way out; watch for sailing by the lee, which can trigger an accidental jibe',
    text: 'Running means sailing with the wind directly behind the boat, sails eased all the way out. Bear away too far past dead downwind and you are \"sailing by the lee\" \\u2014 the wind gets behind the mainsail from the other side and can throw the boom across in an accidental jibe, so it is watched for closely. (U.S. Sailing-affiliated beginner sailing instruction)' },
  { id: 'tacking', label: 'Tacking', short: 'TK', group: 'maneuvers', icon: 'tack',
    fact: 'Turning the bow through the eye of the wind so the sails swap sides; the way to change direction while sailing upwind',
    text: 'Tacking turns the boat\\u2019s bow through the eye of the wind, moving from close-hauled on one side to close-hauled on the other as the sails swap sides and briefly luff through the no-go zone. It is how a sailboat changes direction while making progress upwind. (U.S. Sailing-affiliated beginner sailing instruction)' },
  { id: 'jibing', label: 'Jibing (gybing)', short: 'JB', group: 'maneuvers', icon: 'jibe',
    fact: 'Turning the stern through the eye of the wind while sailing downwind; riskier than tacking because the boom can swing across fast and hard',
    text: 'Jibing (also spelled gybing) turns the boat\\u2019s stern through the eye of the wind rather than the bow, used when changing direction downwind. Because the wind stays behind the sail the whole time, the boom can cross the boat quickly and with a lot of force, so crew keep their heads low and the skipper calls the maneuver before it happens. (U.S. Sailing-affiliated beginner sailing instruction)' },
  { id: 'in-irons', label: 'In irons', short: 'IR', group: 'maneuvers', icon: 'irons',
    fact: 'Stuck pointed into the no-go zone with no steerage; get out by easing the sails, backing the jib to one side, or pushing the boom out to turn the bow away',
    text: 'A boat \"in irons\" is stopped and pointed into the no-go zone with no steerage way, usually after a slow or incomplete tack. To get out, ease the sails, back the jib out to one side (or push the boom out), and let the wind push the bow off until the sails fill again on a new course. (U.S. Sailing-affiliated beginner sailing instruction)' },
  { id: 'port-starboard-tack', label: 'Port tack vs. starboard tack', short: 'PS', group: 'tacks', icon: 'tackside',
    fact: 'Named for the side the wind is coming over: wind over the port side is port tack, wind over the starboard side is starboard tack',
    text: 'Whatever its point of sail, a sailboat is always on one of two tacks, named for the side the wind comes over: wind over the port side means the boat is on port tack, wind over the starboard side means starboard tack. The boom is normally out on the opposite side from the wind. (U.S. Sailing-affiliated beginner sailing instruction)' },
  { id: 'starboard-right-of-way', label: 'Right of way between two sailboats', short: 'RW', group: 'tacks', icon: 'rightofway',
    fact: 'When two sailing vessels meet on opposite tacks, the vessel on the starboard tack has the right of way and the one on port tack keeps clear',
    text: 'When two sailing vessels under sail alone meet and might collide, the vessel on starboard tack (wind over its starboard side) has the right of way; the vessel on port tack is required to keep clear. This is why knowing your own tack matters for more than trim \\u2014 it decides who has to give way. (33 CFR Part 83, Inland Navigation Rules, Rule 12)' },
  { id: 'sail-trim-basics', label: 'Trimming the sails', short: 'ST', group: 'points', icon: 'trim',
    fact: 'Ease a sail out until its front edge just starts to flap (luff), then pull it back in until the luffing just stops \\u2014 that is correct trim for the point of sail',
    text: 'A simple way to trim any sail correctly: ease it out until the front edge just starts to flap (luff), then trim it back in just until the luffing stops. Closer to the wind the sails come in tighter; further from the wind they ease out more. (U.S. Sailing-affiliated beginner sailing instruction)' }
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
const QUESTION = {
  'no-go-zone': 'What is the no-go zone, and what happens if you point into it?',
  'close-hauled': 'What does close-hauled mean?',
  'beam-reach': 'What is a beam reach?',
  'running': 'What is running, and what should you watch for?',
  'tacking': 'What is tacking?',
  'jibing': 'What is jibing, and why is it riskier than tacking?',
  'in-irons': 'What does it mean to be \u201cin irons,\u201d and how do you get out?',
  'port-starboard-tack': 'How do port tack and starboard tack get their names?',
  'starboard-right-of-way': 'Between two sailboats on opposite tacks, who has the right of way?',
  'sail-trim-basics': 'How do you tell if a sail is trimmed correctly?'
};

function meaningPrompt(item, rng) {
  const options = optionsFor(item, rng);
  const right = item.fact;
  const labels = options.map((o) => o.fact);
  return {
    items: [item.id], label: item.label, topic: 'Sailing basics',
    question: QUESTION[item.id] || 'What is the right answer?', hint: 'Press 1-4.',
    scene: sceneOf(item), answer: { type: 'choose', options: labels.map((label) => ({ label })) },
    text: right, solution: labels.indexOf(right),
    check: (i) => ({ correct: labels[i] === right, expected: right, detail: item.text.split('. ').slice(0, 2).join('. ') + '.' })
  };
}

function makePrompt(item, rng) { return meaningPrompt(item, rng); }

// ---- drawing ----------------------------------------------------------------
const SVG = 'http://www.w3.org/2000/svg';
function el(name, attrs = {}) {
  const n = document.createElementNS(SVG, name);
  for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
  return n;
}

function boatHull(svg, cx, cy) {
  svg.append(el('path', { d: `M${cx - 16},${cy} Q${cx},${cy + 10} ${cx + 16},${cy} Z`, fill: '#8a5a2b' }));
}

function drawIcon(svg, icon, cx, cy) {
  switch (icon) {
    case 'nogo':
      svg.append(el('path', { d: `M${cx},${cy - 26} L${cx + 12},${cy} L${cx - 12},${cy} Z`, fill: 'none', stroke: '#e3512b', 'stroke-width': 3 }));
      boatHull(svg, cx, cy + 4);
      break;
    case 'closehauled':
      svg.append(el('line', { x1: cx, y1: cy - 26, x2: cx + 4, y2: cy, stroke: '#2fb8c9', 'stroke-width': 3 }));
      boatHull(svg, cx, cy + 4);
      break;
    case 'beamreach':
      svg.append(el('line', { x1: cx - 18, y1: cy - 10, x2: cx + 4, y2: cy, stroke: '#2fb8c9', 'stroke-width': 3 }));
      boatHull(svg, cx, cy + 4);
      break;
    case 'running':
      svg.append(el('line', { x1: cx, y1: cy - 26, x2: cx, y2: cy - 2, stroke: '#3fb950', 'stroke-width': 3 }));
      boatHull(svg, cx, cy + 4);
      break;
    case 'tack':
      svg.append(el('path', { d: `M${cx - 10},${cy - 6} Q${cx},${cy - 14} ${cx + 10},${cy - 6}`, fill: 'none', stroke: '#2fb8c9', 'stroke-width': 3 }));
      boatHull(svg, cx, cy + 4);
      break;
    case 'jibe':
      svg.append(el('path', { d: `M${cx - 10},${cy - 6} Q${cx},${cy + 2} ${cx + 10},${cy - 6}`, fill: 'none', stroke: '#e3512b', 'stroke-width': 3 }));
      boatHull(svg, cx, cy + 4);
      break;
    case 'irons':
      svg.append(el('line', { x1: cx, y1: cy - 26, x2: cx, y2: cy, stroke: '#cfd8dc', 'stroke-width': 3 }));
      svg.append(el('line', { x1: cx - 6, y1: cy - 20, x2: cx + 6, y2: cy - 20, stroke: '#d7263d', 'stroke-width': 3 }));
      boatHull(svg, cx, cy + 4);
      break;
    case 'tackside':
      svg.append(el('rect', { x: cx - 16, y: cy - 2, width: 14, height: 6, fill: '#d7263d' }));
      svg.append(el('rect', { x: cx + 2, y: cy - 2, width: 14, height: 6, fill: '#3fb950' }));
      break;
    case 'rightofway':
      svg.append(el('path', { d: `M${cx - 14},${cy + 8} L${cx},${cy - 10} L${cx + 14},${cy + 8}`, fill: 'none', stroke: '#f1c40f', 'stroke-width': 3 }));
      break;
    case 'trim':
      svg.append(el('path', { d: `M${cx - 4},${cy - 20} Q${cx + 10},${cy - 10} ${cx - 4},${cy}`, fill: 'none', stroke: '#2fb8c9', 'stroke-width': 3 }));
      break;
  }
}

function renderScene(container, scene, { size = 240, thumb = false } = {}) {
  container.innerHTML = '';
  if (!scene) return;
  const s = thumb ? Math.min(size, 110) : size;
  const svg = el('svg', { viewBox: '0 0 100 160', width: s * 0.72, height: s, role: 'img', 'aria-label': 'A sailing-basics fact' });
  svg.append(el('rect', { x: 0, y: 140, width: 100, height: 20, fill: '#0d3a52' })); // water
  drawIcon(svg, scene.icon, 50, 76);
  container.append(svg);
}

// ---- the course -----------------------------------------------------------
export default {
  id: 'sailing-basics',
  kind: 'visual',
  title: 'Sailing basics',
  summary: 'The points of sail and the no-go zone, tacking and jibing, port vs. starboard tack, and the right-of-way rule between two sailboats.',
  items: ITEMS,
  pools: { all: ITEMS.map((i) => i.id) },
  startSet: { all: 3 },
  levels: [{ id: 'all', title: 'Sailing basics', pool: 'all', single: true, make: (ctx) => makePrompt(ctx.pick('all'), ctx.rng) }],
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
    { title: 'Points of sail, the no-go zone, tacking and jibing \u2014 standard beginner sailing terminology (U.S. Sailing-affiliated instruction)', url: 'https://www.ussailing.org/education/' },
    { title: '33 CFR Part 83 (Inland Navigation Rules), Rule 12 \u2014 sailing vessels', url: 'https://www.ecfr.gov/current/title-33/part-83' }
  ]
};
