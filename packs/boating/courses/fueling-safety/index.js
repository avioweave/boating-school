// Course 9: Fueling safety -- the USCG's refueling precautions and the
// ventilation/"sniff test" routine that prevents most onboard fires and
// explosions, plus carbon monoxide awareness. It imports nothing, so it can
// be copied as-is into another pack. Read docs/COURSE-API.md for every field.
//
// Facts: USCG Boating Safety Circular BSC-83 and "A Boater's Guide to the
// Federal Requirements for Recreational Boats" (fueling precautions,
// ventilation, carbon monoxide), and 33 CFR 183.610 (the required blower
// warning label). See docs/SOURCES.md.

// ---- items: one thing to learn each, in teaching order --------------------
export const ITEMS = [
  { id: 'most-fires-fueling', label: 'When most boat fires happen', short: 'MF', group: 'why', icon: 'flame',
    fact: 'During or shortly after refueling',
    text: 'Most boat fires and explosions happen during or shortly after fueling, which is exactly why the fueling routine itself (not just having an extinguisher aboard) is the real safety measure. (USCG, A Boater\u2019s Guide to the Federal Requirements for Recreational Boats)' },
  { id: 'before-fueling', label: 'Before you start fueling', short: 'BF', group: 'procedure', icon: 'before',
    fact: 'Close all hatches, ports and openings; shut off all engines, electronics, radios, stoves and other appliances; put out smoking materials; and get passengers off the boat',
    text: 'Before refueling: close every hatch, port and opening so vapor cannot collect below; turn off all engines, electrical equipment, radios, stoves and other appliances (a spark can ignite vapor); extinguish any smoking materials; and remove passengers from the boat. (USCG, A Boater\u2019s Guide to the Federal Requirements for Recreational Boats; USCG BSC-83)' },
  { id: 'portable-tanks', label: 'Portable fuel tanks', short: 'PT', group: 'procedure', icon: 'tank',
    fact: 'Refuel them on the dock, not in the boat',
    text: 'Fill portable fuel tanks ashore on the dock, never inside the boat \u2014 it keeps any spill off the hull and away from bilges and enclosed spaces. (USCG BSC-83)' },
  { id: 'nozzle-contact', label: 'Keeping the nozzle in contact', short: 'NC', group: 'procedure', icon: 'nozzle',
    fact: 'Keep the fill nozzle touching the tank opening the whole time you are fueling, to avoid static spark and splash-back',
    text: 'Keep the fuel nozzle in contact with the tank fill opening throughout fueling, and wipe up any spilled fuel right away. (USCG, A Boater\u2019s Guide to the Federal Requirements for Recreational Boats)' },
  { id: 'after-fueling', label: 'After fueling, before starting the engine', short: 'AF', group: 'procedure', icon: 'after',
    fact: 'Open all hatches, ports and doors to air the boat out, then run the blower and check for fuel odor before starting the engine',
    text: 'After fueling: wipe up or wash off any spilled fuel, then open every hatch, port and door so the boat can air out before you do anything else. Only then move to the blower-and-sniff check before starting the engine. (USCG, A Boater\u2019s Guide to the Federal Requirements for Recreational Boats)' },
  { id: 'blower-four-min', label: 'The blower rule', short: 'BL', group: 'procedure', icon: 'blower',
    fact: 'Run the bilge blower at least 4 minutes before starting an inboard or sterndrive engine, and check that it is actually moving air at the vent',
    text: 'Run the bilge blower for at least 4 minutes before starting an inboard or sterndrive engine, and verify it is actually working by checking for airflow at the vent \u2014 this is the exact wording required on the boat\u2019s own warning label: \u201cBefore starting engine, operate blower at least four minutes and check the engine compartment bilge for gasoline vapors.\u201d (33 CFR 183.610(f); USCG BSC-83)' },
  { id: 'sniff-test', label: 'The \u201csniff test\u201d', short: 'SF', group: 'procedure', icon: 'nose',
    fact: 'Get down and smell the bilges yourself; your nose is one of the best gasoline-vapor detectors you have',
    text: 'Before starting the engine, do the \u201csniff test\u201d: get down on your hands and knees and smell the bilges. Your sense of smell is one of the most reliable fuel-vapor detectors available, better than assuming the blower alone cleared everything. (USCG BSC-83)' },
  { id: 'dont-start-if-fumes', label: 'If you still smell fumes', short: 'DN', group: 'procedure', icon: 'stop',
    fact: 'Do not start the engine; find the source and fix it first',
    text: 'If you still smell gasoline fumes after ventilating and running the blower, do not start the engine. Find the source and make repairs before trying again \u2014 an enclosed space with trapped vapor is, in the USCG\u2019s own words, \u201ca potential bomb waiting to go off.\u201d (USCG BSC-83; Oregon State Marine Board warning label wording)' },
  { id: 'co-silent-killer', label: 'Carbon monoxide', short: 'CO', group: 'co', icon: 'co',
    fact: 'A colorless, odorless gas from engines and generators that can kill; it is often confused with seasickness or intoxication because the early symptoms look similar',
    text: 'Carbon monoxide (CO) from engines and generators is colorless and odorless, and kills boaters every year, almost all preventably. Early symptoms \u2014 irritated eyes, headache, nausea, weakness, dizziness \u2014 are easily mistaken for seasickness or intoxication; don\u2019t assume, move the person to fresh air and investigate. (USCG, A Boater\u2019s Guide to the Federal Requirements for Recreational Boats)' },
  { id: 'swim-platform-co', label: 'Swim platforms and CO', short: 'SP', group: 'co', icon: 'platform',
    fact: 'Keep people away from the rear deck and swim platform while the engines or generator are running; exhaust can pool there',
    text: 'Keep swimmers and anyone on the rear deck or swim platform away from that area while engines or a generator are running \u2014 exhaust can pool there even in open air, at levels that can sicken or kill. (USCG, A Boater\u2019s Guide to the Federal Requirements for Recreational Boats)' },
  { id: 'ventilation-system', label: 'Why boats need ventilation at all', short: 'VS', group: 'why', icon: 'vents',
    fact: 'Gasoline engines and fuel tanks are required to have a ventilation system (natural ducts or a powered blower) so vapor does not collect in an enclosed compartment',
    text: 'Federal rules require a ventilation system \u2014 either natural intake/exhaust ducts or a powered blower \u2014 for compartments with a gasoline engine or fuel tank, specifically so vapor cannot build up in an enclosed space. Diesel engines do not carry the same explosion risk and are not covered by this requirement. (33 CFR 183.610, 183.620)' }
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
  'most-fires-fueling': 'When do most boat fires and explosions happen?',
  'before-fueling': 'What should you do before you start fueling?',
  'portable-tanks': 'Where should you fill a portable fuel tank?',
  'nozzle-contact': 'What should you do with the fuel nozzle while fueling?',
  'after-fueling': 'What is the very first thing to do right after fueling?',
  'blower-four-min': 'How long should you run the bilge blower before starting the engine, and what else should you check?',
  'sniff-test': 'What is the \u201csniff test\u201d?',
  'dont-start-if-fumes': 'What should you do if you still smell gasoline fumes after ventilating?',
  'co-silent-killer': 'What makes carbon monoxide (CO) dangerous, and easy to miss?',
  'swim-platform-co': 'Why should people stay off the swim platform while engines run?',
  'ventilation-system': 'Why are boats with gasoline engines or fuel tanks required to have ventilation?'
};

function meaningPrompt(item, rng) {
  const options = optionsFor(item, rng);
  const right = item.fact;
  const labels = options.map((o) => o.fact);
  return {
    items: [item.id], label: item.label, topic: 'Fueling safety',
    question: QUESTION[item.id] || 'What is the right practice?', hint: 'Press 1-4.',
    scene: sceneOf(item), answer: { type: 'choose', options: labels.map((label) => ({ label })) },
    text: right, solution: labels.indexOf(right),
    check: (i) => ({ correct: labels[i] === right, expected: right, detail: item.text.split('. ').slice(0, 2).join('. ') + '.' })
  };
}

function makePrompt(item, rng) { return meaningPrompt(item, rng); }

// ---- drawing ----------------------------------------------------------------
// renderScene draws a fueling-safety icon into an empty container. Inline
// SVG, no text on the drawing (never name-labeled; questions carry the words).
const SVG = 'http://www.w3.org/2000/svg';
function el(name, attrs = {}) {
  const n = document.createElementNS(SVG, name);
  for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
  return n;
}

function drawIcon(svg, icon, cx, cy) {
  switch (icon) {
    case 'flame':
      svg.append(el('path', { d: `M${cx},${cy - 20} Q${cx + 12},${cy} ${cx},${cy + 18} Q${cx - 12},${cy} ${cx},${cy - 20}`, fill: '#e3512b' }));
      break;
    case 'before':
      svg.append(el('rect', { x: cx - 16, y: cy - 16, width: 32, height: 32, rx: 4, fill: 'none', stroke: '#cfd8dc', 'stroke-width': 3 }));
      svg.append(el('line', { x1: cx - 16, y1: cy - 16, x2: cx + 16, y2: cy + 16, stroke: '#d7263d', 'stroke-width': 3 }));
      break;
    case 'tank':
      svg.append(el('rect', { x: cx - 14, y: cy - 10, width: 28, height: 20, rx: 4, fill: '#f1c40f' }));
      svg.append(el('rect', { x: cx - 4, y: cy - 18, width: 8, height: 8, fill: '#f1c40f' }));
      break;
    case 'nozzle':
      svg.append(el('rect', { x: cx - 4, y: cy - 16, width: 8, height: 26, fill: '#8a5a2b' }));
      svg.append(el('circle', { cx, cy: cy + 14, r: 8, fill: 'none', stroke: '#8a5a2b', 'stroke-width': 3 }));
      break;
    case 'after':
      svg.append(el('rect', { x: cx - 16, y: cy - 16, width: 32, height: 32, rx: 4, fill: 'none', stroke: '#2fb8c9', 'stroke-width': 3 }));
      svg.append(el('path', { d: `M${cx - 8},${cy} L${cx - 2},${cy + 8} L${cx + 10},${cy - 10}`, fill: 'none', stroke: '#3fb950', 'stroke-width': 3 }));
      break;
    case 'blower':
      svg.append(el('circle', { cx, cy, r: 14, fill: 'none', stroke: '#cfd8dc', 'stroke-width': 3 }));
      svg.append(el('path', { d: `M${cx},${cy} L${cx + 12},${cy - 8} M${cx},${cy} L${cx - 12},${cy - 8} M${cx},${cy} L${cx},${cy + 14}`, fill: 'none', stroke: '#2fb8c9', 'stroke-width': 3 }));
      break;
    case 'nose':
      svg.append(el('path', { d: `M${cx},${cy - 14} Q${cx + 10},${cy} ${cx},${cy + 14} Q${cx - 4},${cy + 4} ${cx},${cy - 14}`, fill: '#cfd8dc' }));
      break;
    case 'stop':
      svg.append(el('circle', { cx, cy, r: 18, fill: 'none', stroke: '#d7263d', 'stroke-width': 4 }));
      svg.append(el('line', { x1: cx - 12, y1: cy, x2: cx + 12, y2: cy, stroke: '#d7263d', 'stroke-width': 4 }));
      break;
    case 'co':
      svg.append(el('circle', { cx: cx - 8, cy, r: 10, fill: 'none', stroke: '#cfd8dc', 'stroke-width': 3 }));
      svg.append(el('circle', { cx: cx + 10, cy, r: 10, fill: 'none', stroke: '#cfd8dc', 'stroke-width': 3 }));
      break;
    case 'platform':
      svg.append(el('rect', { x: cx - 22, y: cy + 4, width: 44, height: 10, fill: '#8a5a2b' }));
      svg.append(el('path', { d: `M${cx - 10},${cy} Q${cx},${cy - 14} ${cx + 10},${cy}`, fill: 'none', stroke: '#cfd8dc', 'stroke-width': 2 }));
      break;
    case 'vents':
      svg.append(el('rect', { x: cx - 16, y: cy - 16, width: 32, height: 32, rx: 4, fill: 'none', stroke: '#cfd8dc', 'stroke-width': 3 }));
      for (let i = 0; i < 3; i++) svg.append(el('line', { x1: cx - 10, y1: cy - 8 + i * 8, x2: cx + 10, y2: cy - 8 + i * 8, stroke: '#2fb8c9', 'stroke-width': 2 }));
      break;
  }
}

function renderScene(container, scene, { size = 240, thumb = false } = {}) {
  container.innerHTML = '';
  if (!scene) return;
  const s = thumb ? Math.min(size, 110) : size;
  const svg = el('svg', { viewBox: '0 0 100 160', width: s * 0.72, height: s, role: 'img', 'aria-label': 'A fueling-safety fact' });
  svg.append(el('rect', { x: 0, y: 140, width: 100, height: 20, fill: '#0d3a52' })); // water
  drawIcon(svg, scene.icon, 50, 76);
  container.append(svg);
}

// ---- the course -----------------------------------------------------------
export default {
  id: 'fueling-safety',
  kind: 'visual',
  title: 'Fueling safety',
  summary: 'The refueling routine that prevents most onboard fires: shut down and close up, fill portable tanks ashore, then ventilate, blower and sniff test before starting the engine. Plus carbon monoxide awareness.',
  items: ITEMS,
  pools: { all: ITEMS.map((i) => i.id) },
  startSet: { all: 3 },
  levels: [{ id: 'all', title: 'Fueling safety', pool: 'all', single: true, make: (ctx) => makePrompt(ctx.pick('all'), ctx.rng) }],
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
    { title: 'USCG Boating Safety Circular BSC-83 (blower, sniff test, refueling precautions)', url: 'https://uscgboating.org/library/boating-safety-circulars/BSC83.pdf' },
    { title: 'USCG: A Boater\u2019s Guide to the Federal Requirements for Recreational Boats (fueling precautions, carbon monoxide)', url: 'https://www.uscgboating.org/assets/1/AssetManager/Boaters-Guide-to-Federal-Requirements-for-Receational-Boats-20231108.pdf' },
    { title: '33 CFR 183.610, 183.620 \u2014 Ventilation systems and the required warning label', url: 'https://www.ecfr.gov/current/title-33/part-183' }
  ]
};
