// Course 13: Marine engine maintenance basics -- the pre-departure engine
// check, fluid and belt/hose inspection, fuel-system care, prop and zinc
// checks, and winter/spring lay-up basics. It imports nothing, so it can be
// copied as-is into another pack. Read docs/COURSE-API.md for every field.
//
// Facts: BoatUS Foundation boating-maintenance guidance (engines, bilge care,
// preventative maintenance) and the BoatUS spring-commissioning checklist.
// See docs/SOURCES.md.

// ---- items: one thing to learn each, in teaching order --------------------
export const ITEMS = [
  { id: 'predeparture-check', label: 'The pre-departure engine check', short: 'PD', group: 'predeparture', icon: 'checklist',
    fact: 'Check oil and coolant levels, open needed seacocks, run the blower if required, then start the engine and check steering and controls before casting off',
    text: 'Before getting underway: open the seacocks you\\u2019ll need, run the bilge blower if your boat needs one, check engine oil and coolant levels, then start the engine and confirm steering and controls work properly \\u2014 all before you disconnect shorepower and cast off. (BoatUS Foundation, Essential Pre-Departure Boating Checklist)' },
  { id: 'check-fluids', label: 'Checking fluid levels', short: 'CF', group: 'predeparture', icon: 'fluid',
    fact: 'Routine inspection and topping off of engine oil and other fluids is one of the best ways to catch a developing problem before it strands you',
    text: 'Routine inspection of engine oil and other fluid levels is one of the simplest, most effective ways to keep a boat\\u2019s engine running smoothly and to catch a developing problem \\u2014 a leak, low coolant \\u2014 before it leaves you stranded on the water. (BoatUS Foundation, Boat Maintenance: Engines)' },
  { id: 'watch-for-leaks', label: 'Watching for leaks into the bilge', short: 'WL', group: 'predeparture', icon: 'leak',
    fact: 'Even a well-maintained engine shows age: steering-cable drips, old oil-change residue and leaky fittings can all find their way into the bilge over time',
    text: 'Even a well-maintained engine shows signs of age over time \\u2014 leaks from steering cables, drips left from the last oil change, or fuel seeping from a loose fitting can all end up in the bilge. Regular inspection catches these before they become a bigger problem or an overboard discharge. (BoatUS Foundation, Boat Maintenance: Engines)' },
  { id: 'inspect-hoses-clamps', label: 'Hoses, clamps and belts', short: 'HC', group: 'inspection', icon: 'hose',
    fact: 'Inspect hoses for stiffness, cracking or softness, and control cables for stiff operation or a crunching sound; replace anything questionable',
    text: 'Inspect hoses for stiffness, rot, cracking or softness, and replace any that look questionable \\u2014 hose clamps should be snug and rust-free. Work the steering wheel or throttle controls back and forth; stiff operation or a crunching sound is an early warning sign of a control cable going bad. (BoatUS Foundation, Preventative Maintenance)' },
  { id: 'prop-inspection', label: 'Inspecting the propeller', short: 'PR', group: 'inspection', icon: 'prop',
    fact: 'Check the prop for dings, pitting and distortion, which can cause vibration, cut fuel economy and top speed, and loosen fittings throughout the boat',
    text: 'Inspect the propeller for dings, pitting and distortion. A damaged or loose prop causes excessive vibration, cuts fuel economy and top speed, and can gradually loosen other fittings on the boat from the vibration alone. (BoatUS Foundation, Preventative Maintenance)' },
  { id: 'zincs-anodes', label: 'Zincs (sacrificial anodes)', short: 'ZN', group: 'inspection', icon: 'zinc',
    fact: 'Sacrificial zinc anodes corrode on purpose to protect underwater metal; replace any that are more than half wasted, and investigate if one disappears in a single season',
    text: 'Zinc anodes are meant to corrode instead of your boat\\u2019s underwater metal fittings, so replace any that are more than half wasted. If a zinc disappears completely within one season, that is itself a warning sign of a bonding or electrical problem worth having checked. (BoatUS Foundation, Preventative Maintenance)' },
  { id: 'fuel-filter-water', label: 'Fuel filters and water in fuel', short: 'FF', group: 'fuel', icon: 'filter',
    fact: 'A primary fuel filter with a clear sediment bowl should be inspected for water, which settles visibly at the bottom of a sample left to sit',
    text: 'Water in fuel is a major cause of engine trouble; a primary filter with a clear sediment bowl lets you see water settle at the bottom. If you\\u2019re ever unsure about fuel quality, a sample left in a clean glass jar for a few minutes will show water and dirt settling out. (BoatUS Foundation, Preventative Maintenance: Fuel System Maintenance)' },
  { id: 'ethanol-fuel-filters', label: 'Ethanol fuel and filter changes', short: 'EF', group: 'fuel', icon: 'ethanol',
    fact: 'Switching to ethanol-blended gasoline can loosen old deposits in a fuel system, so filters may need changing more often for the first few tanks',
    text: 'Ethanol-blended gasoline has a cleaning effect on a fuel system, which can dislodge old deposits and clog filters faster than usual \\u2014 change fuel filters more frequently through the first few tanks after a boat switches to ethanol fuel. (BoatUS Foundation, Boat Maintenance: Engines)' },
  { id: 'battery-care', label: 'Battery terminals and connections', short: 'BT', group: 'inspection', icon: 'battery',
    fact: 'Clean and tighten battery terminals and connections; a loose connection can arc, creating heat and a fire hazard',
    text: 'Clean and tighten battery terminals and connections, using a wire brush on corroded terminals. A loose connection is not just unreliable \\u2014 it can arc and generate enough heat to start a fire. (BoatUS Foundation, Preventative Maintenance)' },
  { id: 'spring-commissioning', label: 'Spring commissioning / lay-up checks', short: 'SP', group: 'seasonal', icon: 'calendar',
    fact: 'A full safety inspection of engine, hull and systems before the first launch of the season typically takes only an hour or two and catches problems winter storage created',
    text: 'A thorough spring commissioning check \\u2014 hull, engine, hoses, steering, safety gear \\u2014 typically takes only an hour or two and is meant to catch anything winter storage affected (cracked bellows, corroded strainers, deteriorated hoses) before the first launch of the season. (BoatUS, Spring Commissioning Checklist)' }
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
  'predeparture-check': 'What belongs in a pre-departure engine check, in order?',
  'check-fluids': 'Why check fluid levels routinely?',
  'watch-for-leaks': 'Why does even a well-maintained engine need a bilge check?',
  'inspect-hoses-clamps': 'What should you inspect in hoses, clamps and control cables?',
  'prop-inspection': 'What should you check on the propeller, and why?',
  'zincs-anodes': 'What are zinc anodes for, and when should you act on them?',
  'fuel-filter-water': 'How can you tell if there is water in your fuel?',
  'ethanol-fuel-filters': 'What does switching to ethanol fuel mean for your filters?',
  'battery-care': 'Why clean and tighten battery terminals?',
  'spring-commissioning': 'What is a spring commissioning check, and how long does it take?'
};

function meaningPrompt(item, rng) {
  const options = optionsFor(item, rng);
  const right = item.fact;
  const labels = options.map((o) => o.fact);
  return {
    items: [item.id], label: item.label, topic: 'Engine maintenance',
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
    case 'checklist':
      svg.append(el('rect', { x: cx - 14, y: cy - 20, width: 28, height: 36, rx: 3, fill: 'none', stroke: '#cfd8dc', 'stroke-width': 3 }));
      for (let i = 0; i < 3; i++) svg.append(el('line', { x1: cx - 8, y1: cy - 10 + i * 10, x2: cx + 8, y2: cy - 10 + i * 10, stroke: '#3fb950', 'stroke-width': 2 }));
      break;
    case 'fluid':
      svg.append(el('rect', { x: cx - 8, y: cy - 16, width: 16, height: 28, rx: 3, fill: 'none', stroke: '#cfd8dc', 'stroke-width': 3 }));
      svg.append(el('rect', { x: cx - 8, y: cy, width: 16, height: 12, fill: '#f1c40f' }));
      break;
    case 'leak':
      svg.append(el('circle', { cx, cy: cy - 10, r: 6, fill: '#8a5a2b' }));
      svg.append(el('path', { d: `M${cx},${cy - 2} Q${cx - 4},${cy + 8} ${cx},${cy + 16} Q${cx + 4},${cy + 8} ${cx},${cy - 2}`, fill: '#8a5a2b' }));
      break;
    case 'hose':
      svg.append(el('path', { d: `M${cx - 16},${cy} Q${cx},${cy - 18} ${cx + 16},${cy}`, fill: 'none', stroke: '#2fb8c9', 'stroke-width': 5 }));
      break;
    case 'prop':
      svg.append(el('circle', { cx, cy, r: 4, fill: '#cfd8dc' }));
      for (let i = 0; i < 3; i++) {
        const a = (Math.PI * 2 * i) / 3;
        svg.append(el('path', { d: `M${cx},${cy} Q${cx + Math.cos(a) * 16},${cy + Math.sin(a) * 6} ${cx + Math.cos(a) * 18},${cy + Math.sin(a) * 18}`, fill: 'none', stroke: '#cfd8dc', 'stroke-width': 3 }));
      }
      break;
    case 'zinc':
      svg.append(el('rect', { x: cx - 10, y: cy - 6, width: 20, height: 12, rx: 2, fill: '#9aa5ab' }));
      break;
    case 'filter':
      svg.append(el('rect', { x: cx - 8, y: cy - 16, width: 16, height: 26, rx: 6, fill: 'none', stroke: '#cfd8dc', 'stroke-width': 3 }));
      svg.append(el('circle', { cx, cy: cy + 4, r: 3, fill: '#2fb8c9' }));
      break;
    case 'ethanol':
      svg.append(el('path', { d: `M${cx},${cy - 18} Q${cx + 10},${cy} ${cx},${cy + 16} Q${cx - 10},${cy} ${cx},${cy - 18}`, fill: '#3fb950' }));
      break;
    case 'battery':
      svg.append(el('rect', { x: cx - 14, y: cy - 10, width: 28, height: 20, rx: 2, fill: 'none', stroke: '#cfd8dc', 'stroke-width': 3 }));
      svg.append(el('line', { x1: cx - 6, y1: cy - 14, x2: cx - 6, y2: cy - 10, stroke: '#e3512b', 'stroke-width': 3 }));
      svg.append(el('line', { x1: cx + 6, y1: cy - 14, x2: cx + 6, y2: cy - 10, stroke: '#3fb950', 'stroke-width': 3 }));
      break;
    case 'calendar':
      svg.append(el('rect', { x: cx - 14, y: cy - 16, width: 28, height: 26, rx: 2, fill: 'none', stroke: '#cfd8dc', 'stroke-width': 3 }));
      svg.append(el('line', { x1: cx - 14, y1: cy - 8, x2: cx + 14, y2: cy - 8, stroke: '#cfd8dc', 'stroke-width': 2 }));
      break;
  }
}

function renderScene(container, scene, { size = 240, thumb = false } = {}) {
  container.innerHTML = '';
  if (!scene) return;
  const s = thumb ? Math.min(size, 110) : size;
  const svg = el('svg', { viewBox: '0 0 100 160', width: s * 0.72, height: s, role: 'img', 'aria-label': 'An engine-maintenance fact' });
  svg.append(el('rect', { x: 0, y: 140, width: 100, height: 20, fill: '#0d3a52' })); // water
  drawIcon(svg, scene.icon, 50, 76);
  container.append(svg);
}

// ---- the course -----------------------------------------------------------
export default {
  id: 'marine-engine-maintenance-basics',
  kind: 'visual',
  title: 'Marine engine maintenance basics',
  summary: 'The pre-departure engine check, fluid/hose/prop/zinc inspection, fuel and filter care, battery terminal safety, and a spring commissioning check.',
  items: ITEMS,
  pools: { all: ITEMS.map((i) => i.id) },
  startSet: { all: 3 },
  levels: [{ id: 'all', title: 'Marine engine maintenance basics', pool: 'all', single: true, make: (ctx) => makePrompt(ctx.pick('all'), ctx.rng) }],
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
    { title: 'BoatUS Foundation: Boat Maintenance \u2014 Engines', url: 'https://boatus.org/preserving-clean-water/boat-maintenance/engines/' },
    { title: 'BoatUS Foundation: Preventative Maintenance', url: 'https://boatus.org/study-guide/the-boat/preventative-maintenance/' },
    { title: 'BoatUS: Time-Tested Spring Boat Launch Checklist', url: 'https://www.boatus.com/news-room/release/time-tested-spring-boat-launch-checklist-from' },
    { title: 'BoatUS Foundation: Essential Pre-Departure Boating Checklist (video)', url: 'https://www.youtube.com/watch?v=Z-pR4pBc4DU' }
  ]
};
