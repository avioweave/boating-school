// Course 11: Invasive species -- Clean, Drain, Dry -- the routine that keeps
// recreational boats from moving zebra mussels, hydrilla and other aquatic
// invasive species between waterbodies. It imports nothing, so it can be
// copied as-is into another pack. Read docs/COURSE-API.md for every field.
//
// Facts: U.S. Fish & Wildlife Service "Clean, Drain, Dry" and "Protect Your
// Waters" / Stop Aquatic Hitchhikers! campaign pages. See docs/SOURCES.md.

// ---- items: one thing to learn each, in teaching order --------------------
export const ITEMS = [
  { id: 'clean-drain-dry', label: 'Clean, Drain, Dry', short: 'CD', group: 'routine', icon: 'steps',
    fact: 'Clean off visible plants, animals and mud; drain all water; dry everything, every time you leave a waterbody',
    text: 'Clean, Drain, Dry is the core routine for stopping aquatic hitchhikers: clean off visible plants, animals and mud from the boat and gear, drain every water-holding space, and dry everything before the next launch, after every waterbody, every time. (U.S. Fish & Wildlife Service, Clean, Drain, Dry)' },
  { id: 'why-ans-matter', label: 'Why aquatic invasive species matter', short: 'WH', group: 'why', icon: 'warning',
    fact: 'A hitchhiking species like zebra mussels or hydrilla can take over a new lake, clog engines and intakes, and is spread mainly by recreational boats and gear moving between waters',
    text: 'Aquatic invasive species (AIS) like zebra mussels and hydrilla spread from lake to lake mainly on recreational boats, trailers and gear, not on their own. Once established they can smother native species, clog engine intakes and water systems, and are essentially impossible to remove, so prevention on every boater\\u2019s own equipment is the real defense. (U.S. Fish & Wildlife Service, Protect Your Waters)' },
  { id: 'inspect-hull-trailer', label: 'Inspect before you leave the water', short: 'IN', group: 'clean', icon: 'inspect',
    fact: 'Check the hull, trailer, prop, rollers, bunks, and anchor for clinging plants, mud or animals before leaving the access site',
    text: 'Before leaving any water access, inspect the hull, trailer (rollers, bunks, axle), prop, intake and anchor for visible plants, animals or mud clinging to them \\u2014 these are exactly the hitchhikers Clean, Drain, Dry is aimed at catching. (U.S. Fish & Wildlife Service, Protect Your Waters)' },
  { id: 'scrub-rinse-hot', label: 'Scrubbing and rinsing', short: 'SC', group: 'clean', icon: 'scrub',
    fact: 'Scrub the hull with a stiff brush and rinse with high-pressure hot water (120\\u00b0F or hotter) when available; hot water often kills hitchhikers that a cold rinse only removes',
    text: 'Scrub the hull with a stiff brush and rinse watercraft, trailer and gear with high-pressure hot water (at least 120\\u00b0F) when it\\u2019s available \\u2014 a cold rinse removes visible organisms, but hot water often kills them outright, including ones too small to see. (U.S. Fish & Wildlife Service, Protect Your Waters)' },
  { id: 'drain-all-water', label: 'Drain everything that holds water', short: 'DR', group: 'drain', icon: 'drain',
    fact: 'Drain the motor, bilge, livewell, bait containers and any other water-holding space before leaving the water access \\u2014 not just after you get home',
    text: 'Drain the motor, bilge, livewell, ballast bags and portable bait containers before leaving the water access, not once you\\u2019re back home. Draining removes tiny, often invisible organisms \\u2014 like zebra mussel larvae (veligers) \\u2014 that cleaning alone can miss. (U.S. Fish & Wildlife Service, Clean, Drain, Dry)' },
  { id: 'dry-time', label: 'Drying between waters', short: 'DY', group: 'drain', icon: 'sun',
    fact: 'Dry everything for at least five days before launching into another waterbody, or wipe it dry with a towel if you cannot wait that long',
    text: 'Dry everything \\u2014 hull, bilge, livewell, gear \\u2014 for at least five days before using it on another waterbody; that is long enough to kill most hitchhikers that survived cleaning and draining. If you cannot wait five days, wiping everything fully dry with a towel before reuse is the fallback. (U.S. Fish & Wildlife Service, Clean, Drain, Dry)' },
  { id: 'zebra-mussels', label: 'Zebra mussels', short: 'ZM', group: 'species', icon: 'mussel',
    fact: 'A small, striped, razor-edged invasive mussel that encrusts hulls, docks and intakes and is spread mainly in residual water left in boats and gear',
    text: 'Zebra mussels are small, striped freshwater mussels with sharp-edged shells that encrust hulls, docks, intake pipes and native shellfish in huge numbers once established. They spread between lakes mainly in residual water left in bilges, livewells and ballast tanks \\u2014 which is exactly why the Drain step exists. (U.S. Fish & Wildlife Service, Protect Your Waters)' },
  { id: 'hydrilla-milfoil', label: 'Invasive aquatic plants', short: 'HM', group: 'species', icon: 'plant',
    fact: 'Hydrilla and Eurasian watermilfoil are invasive plants that form dense mats, clog props and intakes, and hitchhike on props, trailers and anchors as fragments',
    text: 'Hydrilla and Eurasian watermilfoil are invasive aquatic plants that form dense underwater mats, fouling props, intakes and swimming areas. Both spread easily from just a small fragment caught on a prop, trailer or anchor, which is why the Clean step specifically checks those spots. (U.S. Fish & Wildlife Service, Protect Your Waters)' },
  { id: 'dont-release-bait', label: 'Never release live bait or aquarium pets', short: 'DB', group: 'dispose', icon: 'nobait',
    fact: 'Dispose of unused live bait, worms and fish parts in the trash, and never dump live bait, aquarium fish or aquarium plants into a waterbody',
    text: 'Never dump unused live bait, fish parts, or aquarium fish and plants into any waterbody \\u2014 put them in the trash instead. This \"Dispose\" step, alongside Clean, Drain, Dry, closes off one of the most common ways a non-native species gets introduced in the first place. (U.S. Fish & Wildlife Service, Clean, Drain, Dry)' },
  { id: 'clean-gear-too', label: 'Clean gear, not just the boat', short: 'CG', group: 'clean', icon: 'gear',
    fact: 'Waders, anchors, dip nets, paddles and other gear that touches the water need the same Clean, Drain, Dry treatment as the boat',
    text: 'Waders, anchors, dip nets, paddles, ropes and any other gear that goes in the water can carry hitchhikers just like a hull or trailer can \\u2014 give them the same Clean, Drain, Dry treatment before moving to another waterbody. (U.S. Fish & Wildlife Service, Protect Your Waters, Non-Motorized Watercraft guidance)' }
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
  'clean-drain-dry': 'What is the three-step routine for stopping aquatic hitchhikers?',
  'why-ans-matter': 'Why do aquatic invasive species matter, and how do they mostly spread?',
  'inspect-hull-trailer': 'What should you check before leaving the water access?',
  'scrub-rinse-hot': 'How should you scrub and rinse a boat to clean it well?',
  'drain-all-water': 'What should you drain, and when?',
  'dry-time': 'How long should you dry everything before using another waterbody?',
  'zebra-mussels': 'What is a zebra mussel, and how does it spread?',
  'hydrilla-milfoil': 'What are hydrilla and Eurasian watermilfoil, and how do they hitchhike?',
  'dont-release-bait': 'What should you do with unused live bait, and never do with it?',
  'clean-gear-too': 'What else besides the boat needs Clean, Drain, Dry?'
};

function meaningPrompt(item, rng) {
  const options = optionsFor(item, rng);
  const right = item.fact;
  const labels = options.map((o) => o.fact);
  return {
    items: [item.id], label: item.label, topic: 'Invasive species',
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
    case 'steps':
      svg.append(el('rect', { x: cx - 22, y: cy + 4, width: 12, height: 14, fill: '#2fb8c9' }));
      svg.append(el('rect', { x: cx - 6, y: cy - 4, width: 12, height: 22, fill: '#3fb950' }));
      svg.append(el('rect', { x: cx + 10, y: cy - 14, width: 12, height: 32, fill: '#f1c40f' }));
      break;
    case 'warning':
      svg.append(el('path', { d: `M${cx},${cy - 18} L${cx + 18},${cy + 14} L${cx - 18},${cy + 14} Z`, fill: 'none', stroke: '#e3512b', 'stroke-width': 3 }));
      svg.append(el('line', { x1: cx, y1: cy - 6, x2: cx, y2: cy + 4, stroke: '#e3512b', 'stroke-width': 3 }));
      svg.append(el('circle', { cx, cy: cy + 9, r: 1.6, fill: '#e3512b' }));
      break;
    case 'inspect':
      svg.append(el('circle', { cx: cx - 4, cy: cy - 4, r: 12, fill: 'none', stroke: '#cfd8dc', 'stroke-width': 3 }));
      svg.append(el('line', { x1: cx + 5, y1: cy + 5, x2: cx + 16, y2: cy + 16, stroke: '#cfd8dc', 'stroke-width': 3 }));
      break;
    case 'scrub':
      svg.append(el('rect', { x: cx - 14, y: cy - 4, width: 28, height: 8, fill: '#8a5a2b' }));
      for (let i = 0; i < 5; i++) svg.append(el('line', { x1: cx - 12 + i * 6, y1: cy + 4, x2: cx - 12 + i * 6, y2: cy + 12, stroke: '#cfd8dc', 'stroke-width': 2 }));
      break;
    case 'drain':
      svg.append(el('circle', { cx, cy, r: 14, fill: 'none', stroke: '#2fb8c9', 'stroke-width': 3 }));
      svg.append(el('line', { x1: cx - 8, y1: cy - 8, x2: cx + 8, y2: cy + 8, stroke: '#2fb8c9', 'stroke-width': 2 }));
      svg.append(el('line', { x1: cx + 8, y1: cy - 8, x2: cx - 8, y2: cy + 8, stroke: '#2fb8c9', 'stroke-width': 2 }));
      break;
    case 'sun':
      svg.append(el('circle', { cx, cy, r: 10, fill: '#f1c40f' }));
      for (let i = 0; i < 8; i++) {
        const a = (Math.PI * 2 * i) / 8;
        svg.append(el('line', { x1: cx + Math.cos(a) * 14, y1: cy + Math.sin(a) * 14, x2: cx + Math.cos(a) * 20, y2: cy + Math.sin(a) * 20, stroke: '#f1c40f', 'stroke-width': 2 }));
      }
      break;
    case 'mussel':
      svg.append(el('path', { d: `M${cx},${cy - 14} Q${cx + 14},${cy} ${cx},${cy + 14} Q${cx - 14},${cy} ${cx},${cy - 14}`, fill: '#3a5a6b' }));
      for (let i = -8; i <= 8; i += 4) svg.append(el('line', { x1: cx, y1: cy - 12, x2: cx + i, y2: cy + 10, stroke: '#cfd8dc', 'stroke-width': 1 }));
      break;
    case 'plant':
      svg.append(el('path', { d: `M${cx},${cy + 16} Q${cx - 10},${cy - 4} ${cx - 2},${cy - 20}`, fill: 'none', stroke: '#3fb950', 'stroke-width': 3 }));
      svg.append(el('path', { d: `M${cx},${cy + 16} Q${cx + 10},${cy} ${cx + 4},${cy - 18}`, fill: 'none', stroke: '#3fb950', 'stroke-width': 3 }));
      break;
    case 'nobait':
      svg.append(el('circle', { cx, cy, r: 16, fill: 'none', stroke: '#d7263d', 'stroke-width': 3 }));
      svg.append(el('line', { x1: cx - 11, y1: cy - 11, x2: cx + 11, y2: cy + 11, stroke: '#d7263d', 'stroke-width': 3 }));
      svg.append(el('path', { d: `M${cx - 6},${cy} Q${cx},${cy - 8} ${cx + 6},${cy}`, fill: 'none', stroke: '#cfd8dc', 'stroke-width': 2 }));
      break;
    case 'gear':
      svg.append(el('circle', { cx, cy, r: 10, fill: 'none', stroke: '#cfd8dc', 'stroke-width': 3 }));
      for (let i = 0; i < 6; i++) {
        const a = (Math.PI * 2 * i) / 6;
        svg.append(el('line', { x1: cx + Math.cos(a) * 10, y1: cy + Math.sin(a) * 10, x2: cx + Math.cos(a) * 15, y2: cy + Math.sin(a) * 15, stroke: '#cfd8dc', 'stroke-width': 2 }));
      }
      break;
  }
}

function renderScene(container, scene, { size = 240, thumb = false } = {}) {
  container.innerHTML = '';
  if (!scene) return;
  const s = thumb ? Math.min(size, 110) : size;
  const svg = el('svg', { viewBox: '0 0 100 160', width: s * 0.72, height: s, role: 'img', 'aria-label': 'An invasive-species prevention fact' });
  svg.append(el('rect', { x: 0, y: 140, width: 100, height: 20, fill: '#0d3a52' })); // water
  drawIcon(svg, scene.icon, 50, 76);
  container.append(svg);
}

// ---- the course -----------------------------------------------------------
export default {
  id: 'invasive-species-boat-cleaning',
  kind: 'visual',
  title: 'Invasive species: Clean, Drain, Dry',
  summary: 'Why aquatic invasive species matter, and the Clean, Drain, Dry (and Dispose) routine that keeps them from moving between waterbodies on your boat and gear.',
  items: ITEMS,
  pools: { all: ITEMS.map((i) => i.id) },
  startSet: { all: 3 },
  levels: [{ id: 'all', title: 'Invasive species: Clean, Drain, Dry', pool: 'all', single: true, make: (ctx) => makePrompt(ctx.pick('all'), ctx.rng) }],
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
    { title: 'U.S. Fish & Wildlife Service: Clean, Drain, Dry', url: 'https://www.fws.gov/story/clean-drain-dry' },
    { title: 'U.S. Fish & Wildlife Service: Protect Your Waters (Stop Aquatic Hitchhikers!)', url: 'https://www.fws.gov/initiative/fishing/protect-your-waters' },
    { title: 'Stop Aquatic Hitchhikers! campaign: How You Can Help', url: 'https://stopaquatichitchhikers.org/prevention' }
  ]
};
