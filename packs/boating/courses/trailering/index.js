// Course 6: Trailering -- matching tow vehicle and trailer, the pre-tow
// checklist (coupler, safety chains, tires, bearings, lights, tie-downs) and
// launch-ramp etiquette. It imports nothing, so it can be copied as-is into
// another pack. Read docs/COURSE-API.md for every field.
//
// Facts: USCG Auxiliary "Safe Trailering Operations" and BoatUS's public
// trailering checklist. See docs/SOURCES.md.

// ---- items: one thing to learn each, in teaching order --------------------
export const ITEMS = [
  { id: 'coupler-match', label: 'Coupler and ball size', short: 'CP', group: 'hitch', icon: 'coupler',
    fact: 'The coupler and the hitch ball must be the same size, and the coupler must latch fully down and be locked with a pin',
    text: 'The trailer coupler and the tow vehicle\u2019s hitch ball must match in size (a mismatched ball can pop loose under load). Drop the coupler fully onto the ball, close the latch, and secure it with a locking pin before you move. (BoatUS trailering checklist; USCG Auxiliary, Safe Trailering Operations)' },
  { id: 'safety-chains', label: 'Safety chains', short: 'SC', group: 'hitch', icon: 'chains',
    fact: 'Crossed in an X under the tongue and attached to the tow vehicle frame, with enough slack to turn but not enough to drag',
    text: 'Safety chains are a backup if the coupler fails: cross them in an X under the trailer tongue (so they catch the tongue instead of letting it drop) and hook them to the tow vehicle\u2019s frame, not the bumper. Leave enough slack to turn sharply, but not so much they drag on the road. (USCG Auxiliary, Safe Trailering Operations)' },
  { id: 'tire-check', label: 'Trailer tire check', short: 'TI', group: 'rig', icon: 'tire',
    fact: 'Check pressure cold against the number on the tire or trailer (often higher than a car tire), and look for cracks, bulges and tread wear',
    text: 'Check trailer tire pressure when the tires are cold, against the figure printed on the tire sidewall or the trailer itself \u2014 trailer tires often run a higher pressure than your tow vehicle\u2019s. Look for sidewall cracks, bulges and uneven wear, and use tires marked \u201cST\u201d (special trailer), not car tires. (BoatUS trailering checklist)' },
  { id: 'bearing-check', label: 'Wheel bearing check', short: 'BR', group: 'rig', icon: 'bearing',
    fact: 'Feel the hub after towing; a hot hub, grease in the fender, or a wheel that wobbles when shaken by hand means the bearing needs attention',
    text: 'Trailer wheel bearings take a beating, especially backed into water at the ramp. After towing, feel the hub \u2014 unusually hot is a warning sign. Grease inside the fender means a leaking seal, and a wheel that rocks when you grab and shake it (jacked up, not hard) means a worn bearing. (BoatUS trailering checklist; USCG Auxiliary, Safe Trailering Operations)' },
  { id: 'lights-check', label: 'Trailer lights', short: 'LT', group: 'rig', icon: 'lights',
    fact: 'Plug in the light connector and have someone confirm running lights, brake lights and turn signals all work before you drive',
    text: 'Plug the trailer\u2019s light connector into the tow vehicle and have someone check, from behind, that the running lights, brake lights and turn signals all work \u2014 a common mishap cause is towing with lights nobody verified. (BoatUS trailering checklist; USCG Auxiliary, Safe Trailering Operations)' },
  { id: 'tie-downs', label: 'Tie-downs', short: 'TD', group: 'rig', icon: 'tiedown',
    fact: 'The bow winch strap holds the boat forward at the ramp, but the road needs its own separate gear: transom straps (and a bow safety chain) so the winch is never towing alone',
    text: 'The winch strap and hook pull the boat onto the trailer and hold it snug at the bow, but it is not rated to keep the boat on the trailer at highway speed by itself. Add transom straps at the stern (and many guides add a separate bow safety chain) so a winch failure does not let the boat come off the trailer. (BoatUS trailering checklist)' },
  { id: 'drain-plug', label: 'The drain plug', short: 'DP', group: 'rig', icon: 'plug',
    fact: 'In before you launch, out before (or right after) you tow home so trapped water does not add weight or shift on the road',
    text: 'Put the drain plug in before launching, and know where a spare one lives. Take it out before or right after you pull the boat back onto the trailer, so water in the bilge does not add weight or shift the load while towing. (BoatUS trailering checklist)' },
  { id: 'outboard-up', label: 'Outboard/outdrive position', short: 'OD', group: 'rig', icon: 'outboard',
    fact: 'Raised (tilted up) while trailering, so the propeller or skeg does not strike the pavement over bumps and dips',
    text: 'Raise (tilt up) an outboard motor or sterndrive before towing so the lower unit and propeller clear the road over bumps and dips; a transom saver or an approved engine support takes the load off the tilt mechanism on a long tow. (BoatUS trailering checklist)' },
  { id: 'staging-area', label: 'The staging area', short: 'ST', group: 'ramp', icon: 'staging',
    fact: 'Prepare the boat (plug, straps, lights, gear) away from the ramp itself, so you do not hold up the line at the water\u2019s edge',
    text: 'Do your prep \u2014 drain plug in, straps and lights off, gear loaded, key ready \u2014 in a staging area away from the ramp, not while you are blocking the only lane down to the water. Everyone behind you is waiting their turn. (Discover Boating / BoatUS launch steps)' },
  { id: 'backing-down', label: 'Backing down the ramp', short: 'BD', group: 'ramp', icon: 'backing',
    fact: 'Slowly, lined up straight, with a spotter if you have one, stopping the moment the boat floats free rather than driving the tow vehicle deeper',
    text: 'Back down slowly and straight, using a spotter and agreed hand signals if someone is helping. Submerge the trailer only deep enough for the boat to float free \u2014 going deeper than needed risks the tow vehicle\u2019s exhaust or brakes, and makes it easy to lose traction backing out. (Discover Boating / BoatUS launch steps; USCG Auxiliary, Safe Trailering Operations)' },
  { id: 'wide-turns', label: 'Driving with a trailer', short: 'WT', group: 'driving', icon: 'turn',
    fact: 'Turn wider than normal (the trailer cuts the corner), brake earlier, and accelerate gently; stopping distance is longer with the extra weight',
    text: 'A trailer cuts inside your tow vehicle\u2019s path in a turn, so swing wider than feels natural. The added weight means longer stopping distances and slower acceleration \u2014 brake earlier and firmer, and avoid sudden moves. (BoatUS trailering checklist)' },
  { id: 'weight-ratings', label: 'Weight ratings', short: 'WR', group: 'driving', icon: 'scale',
    fact: 'The loaded boat, motor, fuel, gear and trailer together must stay under the tow vehicle\u2019s towing capacity and the trailer\u2019s own GVWR',
    text: 'Add up the hull, engine, full fuel tank, battery, gear and the trailer itself, and keep the total under both the tow vehicle\u2019s rated towing capacity and the trailer\u2019s own gross vehicle weight rating (GVWR). There is no single universal number \u2014 check the ratings on your own rig. (USCG Auxiliary, Safe Trailering Operations)' }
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
  'coupler-match': 'What has to be true of the coupler and the hitch ball before you tow?',
  'safety-chains': 'How should the safety chains be attached?',
  'tire-check': 'What should you check about the trailer tires before towing?',
  'bearing-check': 'What is a warning sign of a failing wheel bearing?',
  'lights-check': 'What should you confirm about the trailer lights before driving?',
  'tie-downs': 'Why are transom straps needed in addition to the winch strap?',
  'drain-plug': 'When should the drain plug be in, and when should it come out?',
  'outboard-up': 'What position should an outboard or sterndrive be in while trailering?',
  'staging-area': 'Where should you prepare the boat before launching?',
  'backing-down': 'How should you back the trailer down the ramp?',
  'wide-turns': 'What is different about driving with a trailer behind you?',
  'weight-ratings': 'What has to stay under the tow vehicle and trailer\u2019s ratings?'
};

function meaningPrompt(item, rng) {
  const options = optionsFor(item, rng);
  const right = item.fact;
  const labels = options.map((o) => o.fact);
  return {
    items: [item.id], label: item.label, topic: 'Trailering',
    question: QUESTION[item.id] || 'What is the right practice?', hint: 'Press 1-4.',
    scene: sceneOf(item), answer: { type: 'choose', options: labels.map((label) => ({ label })) },
    text: right, solution: labels.indexOf(right),
    check: (i) => ({ correct: labels[i] === right, expected: right, detail: item.text.split('. ').slice(0, 2).join('. ') + '.' })
  };
}

function makePrompt(item, rng) { return meaningPrompt(item, rng); }

// ---- drawing ----------------------------------------------------------------
// renderScene draws a trailering icon into an empty container. Inline SVG,
// no text on the drawing (never name-labeled; questions carry the words).
const SVG = 'http://www.w3.org/2000/svg';
function el(name, attrs = {}) {
  const n = document.createElementNS(SVG, name);
  for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
  return n;
}

function drawIcon(svg, icon, cx, cy) {
  switch (icon) {
    case 'coupler':
      svg.append(el('circle', { cx, cy, r: 9, fill: '#cfd8dc' }));
      svg.append(el('path', { d: `M${cx - 16},${cy + 16} Q${cx - 8},${cy} ${cx},${cy - 2}`, fill: 'none', stroke: '#8a5a2b', 'stroke-width': 8 }));
      break;
    case 'chains':
      for (let i = 0; i < 4; i++) svg.append(el('circle', { cx: cx - 14 + i * 8, cy: cy + (i % 2 === 0 ? -6 : 6), r: 5, fill: 'none', stroke: '#cfd8dc', 'stroke-width': 3 }));
      break;
    case 'tire':
      svg.append(el('circle', { cx, cy, r: 18, fill: 'none', stroke: '#1b1b1f', 'stroke-width': 8 }));
      svg.append(el('circle', { cx, cy, r: 6, fill: '#cfd8dc' }));
      break;
    case 'bearing':
      svg.append(el('circle', { cx, cy, r: 14, fill: 'none', stroke: '#cfd8dc', 'stroke-width': 4 }));
      svg.append(el('circle', { cx, cy, r: 5, fill: '#f1c40f' }));
      break;
    case 'lights':
      svg.append(el('circle', { cx: cx - 14, cy, r: 6, fill: '#d7263d' }));
      svg.append(el('circle', { cx: cx + 14, cy, r: 6, fill: '#f1c40f' }));
      break;
    case 'tiedown':
      svg.append(el('rect', { x: cx - 20, y: cy - 10, width: 40, height: 20, rx: 4, fill: '#2fb8c9' }));
      svg.append(el('line', { x1: cx - 20, y1: cy + 10, x2: cx - 30, y2: cy + 26, stroke: '#f1c40f', 'stroke-width': 3 }));
      svg.append(el('line', { x1: cx + 20, y1: cy + 10, x2: cx + 30, y2: cy + 26, stroke: '#f1c40f', 'stroke-width': 3 }));
      break;
    case 'plug':
      svg.append(el('circle', { cx, cy, r: 10, fill: '#8a5a2b' }));
      svg.append(el('rect', { x: cx - 2, y: cy - 16, width: 4, height: 12, fill: '#cfd8dc' }));
      break;
    case 'outboard':
      svg.append(el('rect', { x: cx - 4, y: cy - 20, width: 8, height: 30, fill: '#1b1b1f' }));
      svg.append(el('path', { d: `M${cx - 4},${cy + 10} q-10,-18 -2,-26`, fill: 'none', stroke: '#2fb8c9', 'stroke-width': 3 }));
      break;
    case 'staging':
      svg.append(el('rect', { x: cx - 24, y: cy - 4, width: 48, height: 20, rx: 3, fill: '#4a6d80' }));
      svg.append(el('circle', { cx: cx - 14, cy: cy + 20, r: 6, fill: '#1b1b1f' }));
      svg.append(el('circle', { cx: cx + 14, cy: cy + 20, r: 6, fill: '#1b1b1f' }));
      break;
    case 'backing':
      svg.append(el('path', { d: `M${cx - 20},${cy - 20} L${cx + 20},${cy + 20}`, fill: 'none', stroke: '#f1c40f', 'stroke-width': 3 }));
      svg.append(el('path', { d: `M${cx + 20},${cy + 20} l-10,-2 M${cx + 20},${cy + 20} l-2,-10`, fill: 'none', stroke: '#f1c40f', 'stroke-width': 3 }));
      break;
    case 'turn':
      svg.append(el('path', { d: `M${cx - 20},${cy + 10} Q${cx},${cy - 24} ${cx + 20},${cy + 10}`, fill: 'none', stroke: '#2fb8c9', 'stroke-width': 3 }));
      break;
    case 'scale':
      svg.append(el('line', { x1: cx, y1: cy - 18, x2: cx, y2: cy + 14, stroke: '#cfd8dc', 'stroke-width': 3 }));
      svg.append(el('line', { x1: cx - 20, y1: cy - 10, x2: cx + 20, y2: cy - 10, stroke: '#cfd8dc', 'stroke-width': 3 }));
      svg.append(el('circle', { cx: cx - 20, cy: cy - 2, r: 7, fill: 'none', stroke: '#f1c40f', 'stroke-width': 2 }));
      svg.append(el('circle', { cx: cx + 20, cy: cy - 2, r: 7, fill: 'none', stroke: '#f1c40f', 'stroke-width': 2 }));
      break;
  }
}

function renderScene(container, scene, { size = 240, thumb = false } = {}) {
  container.innerHTML = '';
  if (!scene) return;
  const s = thumb ? Math.min(size, 110) : size;
  const svg = el('svg', { viewBox: '0 0 100 160', width: s * 0.72, height: s, role: 'img', 'aria-label': 'A trailering checklist item' });
  svg.append(el('rect', { x: 0, y: 140, width: 100, height: 20, fill: '#0d3a52' })); // water/ground
  drawIcon(svg, scene.icon, 50, 76);
  container.append(svg);
}

// ---- the course -----------------------------------------------------------
export default {
  id: 'trailering',
  kind: 'visual',
  title: 'Trailering',
  summary: 'Match tow vehicle and trailer, run the pre-tow checklist (coupler, chains, tires, bearings, lights, tie-downs), and handle the launch ramp.',
  items: ITEMS,
  pools: { all: ITEMS.map((i) => i.id) },
  startSet: { all: 3 },
  levels: [{ id: 'all', title: 'Trailering', pool: 'all', single: true, make: (ctx) => makePrompt(ctx.pick('all'), ctx.rng) }],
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
    { title: 'USCG Auxiliary: Safe Trailering Operations (hitch classes, safety chains, wheel bearings, launch/recovery mishap causes)', url: 'https://wow.uscgaux.info/Uploads_wowII/092/Safe_Trailering_Operations.pdf' },
    { title: 'BoatUS: Trailering Checklist \u2014 Going On The Road (coupler, tires, bearings, tie-downs, outboard position)', url: 'https://www.boatus.com/expert-advice/expert-advice-archive/2012/march/trailering-checklist-going-on-the-road' }
  ]
};
