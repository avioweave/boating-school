// Course 14: Boat ramp etiquette -- staging, launching, courtesy docks, and
// retrieving, so one boater does not tie up the ramp for everyone behind
// them. It imports nothing, so it can be copied as-is into another pack.
// Read docs/COURSE-API.md for every field.
//
// Facts: state boating-agency and marina launch-ramp etiquette guides
// (Oregon State Marine Board, Discover Boating, and municipal/park-district
// ramp guides that teach the same staging-area convention). See docs/SOURCES.md.

// ---- items: one thing to learn each, in teaching order --------------------
export const ITEMS = [
  { id: 'staging-area-prep', label: 'Prepare in the staging area', short: 'SA', group: 'before', icon: 'stage',
    fact: 'Do all your prep \\u2014 gear, plug, straps, safety check \\u2014 in the staging area well away from the ramp, not on the ramp itself',
    text: 'Do all your launch prep \\u2014 loading gear, installing the drain plug, removing tie-downs, a quick safety check \\u2014 in the staging area well away from the ramp itself. The ramp is for launching and retrieving only; everyone behind you is waiting on it. (Discover Boating, Boat Ramp Etiquette 101; Oregon State Marine Board, The Art of Boat Launching)' },
  { id: 'drain-plug-before-line', label: 'Install the drain plug before getting in line', short: 'DP', group: 'before', icon: 'plug',
    fact: 'Install the drain plug and do final checks before getting in the launch line, not after you are already at the ramp',
    text: 'Install the drain plug, hook up fuel lines, and raise the outboard or stern drive clear of the ramp surface before you ever get in the launch line \\u2014 not once you are already at the ramp holding up the line behind you. (Oregon State Marine Board, The Art of Boat Launching)' },
  { id: 'two-people-launch', label: 'Use two people to launch and retrieve', short: 'TP', group: 'before', icon: 'twopeople',
    fact: 'Use at least two experienced people: one to drive the tow vehicle, one to operate the vessel',
    text: 'Launch and retrieve with at least two experienced people \\u2014 one to drive the tow vehicle, one to handle the boat. It is faster and safer than trying to do both jobs alone, and it keeps the ramp moving for everyone else. (Marathon, FL, Public Boat Ramps guide)' },
  { id: 'line-formed-by-trailers', label: 'The line is trailers, not boats in the water', short: 'LN', group: 'ramp', icon: 'line',
    fact: 'The launch line is formed by vehicles with trailers waiting their turn, not by boats already in the water',
    text: 'The line for a ramp is formed by vehicles with trailers waiting their turn \\u2014 not by boats already in the water. When retrieving, do not pull your boat into a launch lane until your tow vehicle and trailer are actually at the ramp ready to receive it. (Marathon, FL, Public Boat Ramps guide)' },
  { id: 'dont-block-ramp', label: 'Never block the ramp', short: 'NB', group: 'ramp', icon: 'block',
    fact: 'Never leave an unattended vessel or vehicle blocking the ramp; move off it as soon as your turn is done',
    text: 'Never block a ramp with an unattended vessel or vehicle. As soon as the boat is off the trailer, move it off the ramp and pull the tow vehicle back up and into a parking spot right away so the next boater can use the ramp. (Marathon, FL, Public Boat Ramps guide; Discover Boating, Boat Ramp Etiquette 101)' },
  { id: 'courtesy-dock', label: 'Use the courtesy dock briefly', short: 'CD', group: 'ramp', icon: 'dock',
    fact: 'Tie up at the courtesy dock only as long as it takes to load or drop off people and gear, not to finish prepping the boat',
    text: 'A courtesy dock is for loading and dropping off crew and gear quickly, or for tying up briefly while your trailer is repositioned \\u2014 not a place to finish rigging or packing the boat. Free it up for the next boater as soon as you\\u2019re done. (Park District of Highland Park, Boat Ramp Launch Etiquette)' },
  { id: 'no-power-loading', label: 'Don\\u2019t power-load the boat', short: 'PL', group: 'ramp', icon: 'nopower',
    fact: 'Power-loading (using engine throttle to drive the boat up onto the trailer) erodes the ramp, is often against the rules, and is unsafe',
    text: 'Power-loading \\u2014 throttling up to drive the boat onto the trailer under its own power \\u2014 erodes the ramp surface, is prohibited at many launch sites, and is less safe than using the winch and strap to pull the boat the rest of the way up after getting the bow on. (Park District of Highland Park, Boat Ramp Launch Etiquette)' },
  { id: 'retrieve-is-reverse', label: 'Retrieving is launching in reverse', short: 'RT', group: 'after', icon: 'reverse',
    fact: 'Get the tow vehicle in line for the ramp while the boat driver waits nearby, time the approach to match the trailer entering the water, then load and secure the winch and safety chain',
    text: 'Retrieving reverses the launch sequence: get the tow vehicle in line for its turn at the ramp while the boat waits at a courtesy dock or nearby, time the boat\\u2019s approach to when the trailer is actually in the water, then load the boat, secure the winch at the bow and the safety chain before pulling out. (Discover Boating, Boat Ramp Etiquette 101)' },
  { id: 'finish-unloading-in-staging', label: 'Unload and pack up in the staging area', short: 'US', group: 'after', icon: 'unload',
    fact: 'Move back to the staging area to unload coolers and gear, secure transom straps and trailer lights \\u2014 don\\u2019t do it on the ramp',
    text: 'After loading the boat on the trailer, pull straight to the staging area \\u2014 not the ramp \\u2014 to unload coolers and gear, secure the transom straps, and reconnect the trailer lights before driving home. (Discover Boating, Boat Ramp Etiquette 101)' },
  { id: 'offer-help-watch-first-timers', label: 'Offer help; watch and learn as a first-timer', short: 'OH', group: 'after', icon: 'help',
    fact: 'If someone is struggling at the ramp, offer to help; if it is your first time trailering, practice backing up away from the ramp first',
    text: 'If you see someone struggling at the ramp, a quick offer to help goes a long way and keeps the line moving. If it is your first time backing a trailer, practice in an open lot or between cones away from the ramp rather than learning for the first time while others wait behind you. (NJ Fish & Wildlife, Boat Ramp Guide)' }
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
  'staging-area-prep': 'Where should you do all your launch prep, and why?',
  'drain-plug-before-line': 'What should you do before getting in the launch line?',
  'two-people-launch': 'How many people should launch or retrieve a boat, and why?',
  'line-formed-by-trailers': 'What actually forms the line at a boat ramp?',
  'dont-block-ramp': 'What should you never do at a boat ramp?',
  'courtesy-dock': 'What is a courtesy dock for, and what is it not for?',
  'no-power-loading': 'Why shouldn\u2019t you power-load a boat onto its trailer?',
  'retrieve-is-reverse': 'How does retrieving a boat work?',
  'finish-unloading-in-staging': 'Where should you unload gear and secure the trailer after loading the boat?',
  'offer-help-watch-first-timers': 'What should you do if someone is struggling, or if you are new to trailering?'
};

function meaningPrompt(item, rng) {
  const options = optionsFor(item, rng);
  const right = item.fact;
  const labels = options.map((o) => o.fact);
  return {
    items: [item.id], label: item.label, topic: 'Boat ramp etiquette',
    question: QUESTION[item.id] || 'What is the right practice?', hint: 'Press 1-4.',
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

function drawIcon(svg, icon, cx, cy) {
  switch (icon) {
    case 'stage':
      svg.append(el('rect', { x: cx - 18, y: cy - 4, width: 36, height: 16, fill: '#113848', stroke: '#cfd8dc', 'stroke-width': 2 }));
      break;
    case 'plug':
      svg.append(el('circle', { cx, cy, r: 8, fill: '#cfd8dc' }));
      svg.append(el('rect', { x: cx - 2, y: cy - 16, width: 4, height: 8, fill: '#cfd8dc' }));
      break;
    case 'twopeople':
      svg.append(el('circle', { cx: cx - 8, cy: cy - 10, r: 5, fill: '#2fb8c9' }));
      svg.append(el('rect', { x: cx - 12, y: cy - 4, width: 8, height: 14, fill: '#2fb8c9' }));
      svg.append(el('circle', { cx: cx + 8, cy: cy - 10, r: 5, fill: '#f1c40f' }));
      svg.append(el('rect', { x: cx + 4, y: cy - 4, width: 8, height: 14, fill: '#f1c40f' }));
      break;
    case 'line':
      for (let i = 0; i < 3; i++) svg.append(el('rect', { x: cx - 18 + i * 14, y: cy - 4, width: 10, height: 10, fill: '#8a5a2b' }));
      break;
    case 'block':
      svg.append(el('circle', { cx, cy, r: 16, fill: 'none', stroke: '#d7263d', 'stroke-width': 3 }));
      svg.append(el('line', { x1: cx - 11, y1: cy - 11, x2: cx + 11, y2: cy + 11, stroke: '#d7263d', 'stroke-width': 3 }));
      break;
    case 'dock':
      svg.append(el('rect', { x: cx - 20, y: cy - 2, width: 40, height: 8, fill: '#8a5a2b' }));
      for (let i = -14; i <= 14; i += 14) svg.append(el('line', { x1: cx + i, y1: cy + 6, x2: cx + i, y2: cy + 16, stroke: '#8a5a2b', 'stroke-width': 3 }));
      break;
    case 'nopower':
      svg.append(el('path', { d: `M${cx - 12},${cy + 10} L${cx + 12},${cy - 6}`, fill: 'none', stroke: '#8a5a2b', 'stroke-width': 4 }));
      svg.append(el('circle', { cx, cy, r: 16, fill: 'none', stroke: '#d7263d', 'stroke-width': 3 }));
      svg.append(el('line', { x1: cx - 11, y1: cy - 11, x2: cx + 11, y2: cy + 11, stroke: '#d7263d', 'stroke-width': 3 }));
      break;
    case 'reverse':
      svg.append(el('path', { d: `M${cx + 12},${cy - 10} A12,12 0 1 0 ${cx + 12},${cy + 10}`, fill: 'none', stroke: '#2fb8c9', 'stroke-width': 3 }));
      svg.append(el('path', { d: `M${cx + 12},${cy + 10} l-6,-2 l2,-6`, fill: 'none', stroke: '#2fb8c9', 'stroke-width': 3 }));
      break;
    case 'unload':
      svg.append(el('rect', { x: cx - 10, y: cy - 10, width: 20, height: 16, fill: '#f1c40f' }));
      svg.append(el('path', { d: `M${cx},${cy - 14} l-6,-8 l12,0 Z`, fill: '#f1c40f' }));
      break;
    case 'help':
      svg.append(el('circle', { cx, cy: cy - 10, r: 6, fill: '#3fb950' }));
      svg.append(el('path', { d: `M${cx - 10},${cy + 12} Q${cx},${cy - 2} ${cx + 10},${cy + 12}`, fill: 'none', stroke: '#3fb950', 'stroke-width': 3 }));
      break;
  }
}

function renderScene(container, scene, { size = 240, thumb = false } = {}) {
  container.innerHTML = '';
  if (!scene) return;
  const s = thumb ? Math.min(size, 110) : size;
  const svg = el('svg', { viewBox: '0 0 100 160', width: s * 0.72, height: s, role: 'img', 'aria-label': 'A boat-ramp-etiquette fact' });
  svg.append(el('rect', { x: 0, y: 140, width: 100, height: 20, fill: '#0d3a52' })); // water
  drawIcon(svg, scene.icon, 50, 76);
  container.append(svg);
}

// ---- the course -----------------------------------------------------------
export default {
  id: 'boat-ramp-etiquette',
  kind: 'visual',
  title: 'Boat ramp etiquette',
  summary: 'Staging, launching, courtesy docks and retrieving \\u2014 the unwritten rules that keep one boater from tying up the ramp for everyone else.',
  items: ITEMS,
  pools: { all: ITEMS.map((i) => i.id) },
  startSet: { all: 3 },
  levels: [{ id: 'all', title: 'Boat ramp etiquette', pool: 'all', single: true, make: (ctx) => makePrompt(ctx.pick('all'), ctx.rng) }],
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
    { title: 'Discover Boating: Boat Ramp Etiquette 101', url: 'https://discoverboating.com/resources/returning-to-the-ramp-and-heading-home' },
    { title: 'Oregon State Marine Board: The Art of Boat Launching', url: 'https://oregon.gov/osmb/boater-info/pages/art-of-boat-launching.aspx' },
    { title: 'Marathon, FL: Public Boat Ramps guide', url: 'https://ci.marathon.fl.us/departments/marina/public_boat_ramps.php' },
    { title: 'Park District of Highland Park: Boat Ramp Launch Etiquette', url: 'https://pdhp.org/park-ave-boating-facility/boat-ramp-launch-etiquette' },
    { title: 'New Jersey Fish & Wildlife: Boat Ramp Guide', url: 'https://nj.gov/dep/fgw/pdf/boat_ramp_guide.pdf' }
  ]
};
