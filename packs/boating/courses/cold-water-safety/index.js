// Course 8: Cold water and hypothermia safety -- why cold water is far more
// dangerous than cold air, the 1-10-1 principle, the HELP and huddle
// positions, and dressing for the water, not the air. It imports nothing,
// so it can be copied as-is into another pack. Read docs/COURSE-API.md for
// every field.
//
// Facts: U.S. Coast Guard public material on cold-water immersion and
// hypothermia (the four stages of immersion, the 25x heat-loss figure, PFD
// selection guidance). See docs/SOURCES.md.

// ---- items: one thing to learn each, in teaching order --------------------
export const ITEMS = [
  { id: 'heat-loss-rate', label: 'Why cold water is so dangerous', short: 'HL', group: 'danger', icon: 'thermo',
    fact: 'Water pulls heat out of the body about 25 times faster than air at the same temperature',
    text: 'Water conducts heat away from the body roughly 25 times faster than air at the same temperature. A day that feels warm and sunny tells you nothing about the water \u2014 falling into cold water is far more dangerous than standing in cold air of the same reading. (USCG, PFD Selection, Use, Wear & Care)' },
  { id: 'stage-cold-shock', label: 'Stage 1: cold shock', short: 'S1', group: 'stages', icon: 'gasp',
    fact: 'The first minute or so after sudden cold-water entry: gasping, rapid breathing and a struggle to control it, which can cause drowning even in a strong swimmer',
    text: 'Stage 1 (initial immersion response, or cold shock) hits in the first minute after sudden entry into cold water: an involuntary gasp and fast, hard-to-control breathing. If your face goes underwater while gasping, you can inhale water and drown before you even begin to swim \u2014 being a strong swimmer does not protect against this reflex. (USCG Cold Water Survival & Hypothermia)' },
  { id: 'stage-swim-failure', label: 'Stage 2: swimming failure', short: 'S2', group: 'stages', icon: 'hands',
    fact: 'Within about 10 minutes, cold hands and arms lose strength and coordination, making swimming or even holding onto something very hard',
    text: 'Stage 2 (short-term immersion, or swimming failure) follows over the next several minutes as cold saps strength and fine motor control in the hands and arms \u2014 not yet full hypothermia, but enough to make swimming, climbing out, or even gripping a line very difficult. (USCG Cold Water Survival & Hypothermia)' },
  { id: 'stage-hypothermia', label: 'Stage 3: hypothermia', short: 'S3', group: 'stages', icon: 'clock',
    fact: 'Long-term immersion cooling the body\u2019s core, which can take from roughly 30 minutes to an hour or more before it causes unconsciousness',
    text: 'Stage 3 (long-term immersion, or hypothermia) is the body\u2019s core temperature dropping over time \u2014 this is the stage most people think of first, but many cold-water deaths happen earlier, in stages 1 and 2, by drowning rather than by hypothermia itself. (USCG Cold Water Survival & Hypothermia)' },
  { id: 'stage-post-rescue', label: 'Stage 4: post-rescue collapse', short: 'S4', group: 'stages', icon: 'collapse',
    fact: 'A person can collapse during or shortly after rescue, because the water pressure that was helping keep blood in their core disappears once they are lifted out',
    text: 'Stage 4 (post-rescue collapse) can happen during or after getting someone out of the water: the surrounding water pressure had been helping keep blood centralized in the core, and removing that pressure (especially lifting a person upright) can cause a sudden drop in blood pressure. Keep a rescued person horizontal and handle them gently. (USCG Cold Water Survival & Hypothermia)' },
  { id: 'rule-1-10-1', label: 'The 1-10-1 principle', short: '1:1', group: 'plan', icon: 'onetenone',
    fact: 'About 1 minute to get breathing under control, about 10 minutes of useful movement left, and roughly 1 hour before hypothermia can cause unconsciousness',
    text: 'The 1-10-1 principle is a rough memory aid for cold-water immersion: about 1 minute to get your breathing under control through the initial gasp reflex, about 10 minutes of meaningful muscle movement before your hands and arms weaken too much to help yourself, and roughly 1 hour before hypothermia alone is likely to cause unconsciousness. Use the early minutes wisely \u2014 don\u2019t waste them trying to swim long distances.' },
  { id: 'help-position', label: 'The HELP position', short: 'HP', group: 'plan', icon: 'help',
    fact: 'Cross your arms tightly over your chest and draw your knees up, protecting the chest, armpits, sides and groin where heat loss is fastest',
    text: 'The Heat Escape Lessening Posture (HELP) protects the body areas that lose heat fastest: cross your arms tightly over your chest and draw your knees up toward your chest. It depends on wearing a life jacket, since you cannot hold the position while treading water. (USCG Cold Water Survival & Hypothermia)' },
  { id: 'huddle-position', label: 'The huddle position', short: 'HD', group: 'plan', icon: 'huddle',
    fact: 'Two or more people face each other, press the sides of their chests together, and wrap arms and legs around one another to share body heat',
    text: 'With two or more people in the water, huddle: face each other, press the sides of your chests together, put your arms around each other\u2019s lower backs, and wrap your legs together. This shares warmth and keeps everyone together for rescuers to spot, but, like HELP, depends on everyone wearing a life jacket.' },
  { id: 'dont-swim', label: 'Don\u2019t swim to stay warm', short: 'DS', group: 'plan', icon: 'still',
    fact: 'Moving around (swimming or treading water) loses heat faster than staying still; save swimming for when it is truly your only way to safety',
    text: 'Swimming or treading water to \u201cstay warm\u201d actually speeds up heat loss because it pumps warmed blood out to the limbs where it cools faster. Stay as still as a life jacket allows (HELP or huddle) unless a nearby boat, shore or floating object genuinely makes swimming your best chance.' },
  { id: 'dress-for-water', label: 'Dress for the water, not the air', short: 'DW', group: 'prevention', icon: 'layers',
    fact: 'Choose clothing and a life jacket based on the water temperature you could end up in, not how warm the air feels on a sunny day',
    text: 'The sun on a calm day says nothing about how cold the water underneath is. Check the water temperature (many marine forecasts and buoy reports include it) and dress, and choose flotation, as if you might actually end up in that water \u2014 not just for the air temperature on deck.' },
  { id: 'pfd-always', label: 'Wear the life jacket, don\u2019t plan to grab it', short: 'PW', group: 'prevention', icon: 'lifejacket',
    fact: 'Put it on before you need it; cold shock and numb hands make it very hard to put one on after falling in',
    text: 'Plan to already be wearing your life jacket in cold water, not to grab one after falling in. Cold shock\u2019s gasping and quickly numbing hands make it very hard to put on and secure a PFD once you are already in the water. (USCG Cold Water Survival & Hypothermia; PFD Selection, Use, Wear & Care)' }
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
  'heat-loss-rate': 'Why is falling into cold water so much more dangerous than cold air?',
  'stage-cold-shock': 'What happens in the first minute after sudden cold-water entry (cold shock)?',
  'stage-swim-failure': 'What happens over the next several minutes (swimming failure)?',
  'stage-hypothermia': 'What is stage 3, long-term immersion (hypothermia)?',
  'stage-post-rescue': 'What can happen during or right after a cold-water rescue?',
  'rule-1-10-1': 'What does the 1-10-1 principle stand for?',
  'help-position': 'How do you hold the HELP position, and why?',
  'huddle-position': 'How do two or more people huddle in cold water?',
  'dont-swim': 'Why shouldn\u2019t you swim or tread water just to stay warm?',
  'dress-for-water': 'What should decide how you dress for a trip?',
  'pfd-always': 'When should you put your life jacket on?'
};

function meaningPrompt(item, rng) {
  const options = optionsFor(item, rng);
  const right = item.fact;
  const labels = options.map((o) => o.fact);
  return {
    items: [item.id], label: item.label, topic: 'Cold water and hypothermia',
    question: QUESTION[item.id] || 'What is the right fact?', hint: 'Press 1-4.',
    scene: sceneOf(item), answer: { type: 'choose', options: labels.map((label) => ({ label })) },
    text: right, solution: labels.indexOf(right),
    check: (i) => ({ correct: labels[i] === right, expected: right, detail: item.text.split('. ').slice(0, 2).join('. ') + '.' })
  };
}

function makePrompt(item, rng) { return meaningPrompt(item, rng); }

// ---- drawing ----------------------------------------------------------------
// renderScene draws a cold-water-safety icon into an empty container. Inline
// SVG, no text on the drawing (never name-labeled; questions carry the words).
const SVG = 'http://www.w3.org/2000/svg';
function el(name, attrs = {}) {
  const n = document.createElementNS(SVG, name);
  for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
  return n;
}

function drawIcon(svg, icon, cx, cy) {
  switch (icon) {
    case 'thermo':
      svg.append(el('rect', { x: cx - 4, y: cy - 20, width: 8, height: 28, rx: 4, fill: '#cfd8dc' }));
      svg.append(el('circle', { cx, cy: cy + 14, r: 9, fill: '#d7263d' }));
      break;
    case 'gasp':
      svg.append(el('circle', { cx, cy: cy - 6, r: 10, fill: '#cfd8dc' }));
      svg.append(el('ellipse', { cx, cy: cy - 2, rx: 4, ry: 6, fill: '#0d3a52' }));
      break;
    case 'hands':
      svg.append(el('path', { d: `M${cx - 16},${cy + 10} Q${cx - 8},${cy - 10} ${cx},${cy + 4}`, fill: 'none', stroke: '#2fb8c9', 'stroke-width': 3 }));
      svg.append(el('path', { d: `M${cx + 16},${cy + 10} Q${cx + 8},${cy - 10} ${cx},${cy + 4}`, fill: 'none', stroke: '#2fb8c9', 'stroke-width': 3 }));
      break;
    case 'clock':
      svg.append(el('circle', { cx, cy, r: 18, fill: 'none', stroke: '#cfd8dc', 'stroke-width': 3 }));
      svg.append(el('line', { x1: cx, y1: cy, x2: cx, y2: cy - 12, stroke: '#f1c40f', 'stroke-width': 2 }));
      svg.append(el('line', { x1: cx, y1: cy, x2: cx + 8, y2: cy + 4, stroke: '#f1c40f', 'stroke-width': 2 }));
      break;
    case 'collapse':
      svg.append(el('line', { x1: cx - 18, y1: cy + 10, x2: cx + 18, y2: cy + 10, stroke: '#cfd8dc', 'stroke-width': 3 }));
      svg.append(el('circle', { cx: cx - 6, cy: cy + 4, r: 6, fill: '#cfd8dc' }));
      break;
    case 'onetenone':
      for (let i = 0; i < 3; i++) svg.append(el('circle', { cx: cx - 18 + i * 18, cy, r: 7, fill: 'none', stroke: '#f1c40f', 'stroke-width': 2 }));
      break;
    case 'help':
      svg.append(el('circle', { cx, cy: cy - 14, r: 8, fill: '#cfd8dc' }));
      svg.append(el('path', { d: `M${cx - 10},${cy} Q${cx},${cy - 6} ${cx + 10},${cy}`, fill: 'none', stroke: '#f1c40f', 'stroke-width': 3 }));
      svg.append(el('path', { d: `M${cx - 8},${cy + 14} L${cx},${cy + 2} L${cx + 8},${cy + 14}`, fill: 'none', stroke: '#2fb8c9', 'stroke-width': 3 }));
      break;
    case 'huddle':
      svg.append(el('circle', { cx: cx - 8, cy: cy - 6, r: 8, fill: '#cfd8dc' }));
      svg.append(el('circle', { cx: cx + 8, cy: cy - 6, r: 8, fill: '#cfd8dc' }));
      svg.append(el('path', { d: `M${cx - 14},${cy + 6} Q${cx},${cy + 16} ${cx + 14},${cy + 6}`, fill: 'none', stroke: '#f1c40f', 'stroke-width': 3 }));
      break;
    case 'still':
      svg.append(el('circle', { cx, cy: cy - 10, r: 8, fill: '#cfd8dc' }));
      svg.append(el('line', { x1: cx, y1: cy - 2, x2: cx, y2: cy + 16, stroke: '#2fb8c9', 'stroke-width': 3 }));
      break;
    case 'layers':
      for (let i = 0; i < 3; i++) svg.append(el('rect', { x: cx - 18, y: cy - 16 + i * 12, width: 36, height: 10, fill: i % 2 === 0 ? '#2fb8c9' : '#cfd8dc' }));
      break;
    case 'lifejacket':
      svg.append(el('rect', { x: cx - 12, y: cy - 18, width: 24, height: 34, rx: 6, fill: '#f1c40f' }));
      svg.append(el('circle', { cx, cy: cy - 22, r: 7, fill: '#cfd8dc' }));
      break;
  }
}

function renderScene(container, scene, { size = 240, thumb = false } = {}) {
  container.innerHTML = '';
  if (!scene) return;
  const s = thumb ? Math.min(size, 110) : size;
  const svg = el('svg', { viewBox: '0 0 100 160', width: s * 0.72, height: s, role: 'img', 'aria-label': 'A cold-water-safety fact' });
  svg.append(el('rect', { x: 0, y: 140, width: 100, height: 20, fill: '#0d3a52' })); // water
  drawIcon(svg, scene.icon, 50, 76);
  container.append(svg);
}

// ---- the course -----------------------------------------------------------
export default {
  id: 'cold-water-safety',
  kind: 'visual',
  title: 'Cold water and hypothermia safety',
  summary: 'Why cold water is more dangerous than cold air, the four stages of immersion, the 1-10-1 principle, and the HELP and huddle positions.',
  items: ITEMS,
  pools: { all: ITEMS.map((i) => i.id) },
  startSet: { all: 3 },
  levels: [{ id: 'all', title: 'Cold water and hypothermia', pool: 'all', single: true, make: (ctx) => makePrompt(ctx.pick('all'), ctx.rng) }],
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
    { title: 'USCG: Cold Water Survival & Hypothermia \u2014 You May Not Know As Much As You Think (four stages of immersion)', url: 'https://www.dco.uscg.mil/Portals/9/DCO%20Documents/5p/CG-5PC/CG-CVC/CVC3/notice/flyers/Cold_Water_Survival_Hypothermia.pdf' },
    { title: 'USCG: PFD Selection, Use, Wear & Care (25x heat-loss figure, cold-water hypothermia)', url: 'https://www.dco.uscg.mil/ENG-4/PFDSel' }
  ]
};
