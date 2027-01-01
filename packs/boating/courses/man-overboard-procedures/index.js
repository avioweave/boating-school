// Course 15: Man overboard procedures -- the immediate actions, the
// Williamson, Anderson (quick-stop) and Scharnow turns, and recovery once
// alongside. It imports nothing, so it can be copied as-is into another
// pack. Read docs/COURSE-API.md for every field.
//
// Facts: the standard man-overboard recovery-turn terminology documented in
// USCG Auxiliary/USPS boating-safety course material and summarized on the
// widely-used "man overboard rescue turn" reference material. See
// docs/SOURCES.md.

// ---- items: one thing to learn each, in teaching order --------------------
export const ITEMS = [
  { id: 'shout-and-point', label: 'Shout and assign a spotter', short: 'SH', group: 'immediate', icon: 'shout',
    fact: 'Shout \\u201cMan overboard\\u201d and the side, and immediately assign one person to point continuously at the victim without ever looking away',
    text: 'The instant someone goes over, shout \\u201cMan overboard\\u201d and which side \\u2014 port or starboard \\u2014 so the whole crew knows, and assign one person to point continuously at the victim and never look away. Losing visual contact is the single biggest cause of a failed recovery. (Standard man-overboard procedure; USCG Rescue Swimmer guidance, Yachting Magazine)' },
  { id: 'throw-flotation', label: 'Throw flotation right away', short: 'TF', group: 'immediate', icon: 'ring',
    fact: 'Throw anything that floats \\u2014 a ring buoy, cushion, or life sling \\u2014 toward the victim immediately, before maneuvering the boat',
    text: 'Throw flotation \\u2014 a ring buoy, cushion, or dedicated crew-overboard rig \\u2014 toward the victim right away, before you even start maneuvering the boat back. It gives the person something to hold and marks the location. (Standard man-overboard procedure)' },
  { id: 'mob-button', label: 'Mark the position', short: 'MB', group: 'immediate', icon: 'gps',
    fact: 'Press the MOB button on the GPS/chartplotter (or note your position) right away, in case you lose sight of the victim',
    text: 'Press the MOB button on the GPS or chartplotter as soon as possible, dropping an electronic position mark. If the victim is lost from sight, that mark is what lets you return to the right spot. (Standard man-overboard procedure)' },
  { id: 'clear-the-props', label: 'Clear the propellers first, under power', short: 'CP', group: 'turns', icon: 'propclear',
    fact: 'Turn the wheel hard toward the side the person fell from to swing the propellers away from them, simultaneously shifting to neutral or reverse',
    text: 'Under power, the first move in a \"quick stop\" is to turn the wheel hard toward the side the person fell from, which swings the stern and propellers away from the victim, while shifting to neutral or reverse to kill forward way. Only once the victim is clear of the props do you continue the turn back toward them. (Yachting Magazine, man-overboard procedure)' },
  { id: 'anderson-turn', label: 'The Anderson (quick) turn', short: 'AN', group: 'turns', icon: 'anderson',
    fact: 'The fastest recovery turn: a tight loop back to the victim while they stay in sight the whole time; best when you reacted immediately and never lost visual contact',
    text: 'The Anderson turn (also called the quick turn or quick-stop) is the fastest way back to a victim still in sight: a tight loop that brings the boat around and alongside. It depends on unbroken visual contact and an immediate reaction \\u2014 it is not the right choice once the victim is out of sight. (Open Exam Prep, Man Overboard & Recovery; Wikipedia, Man overboard rescue turn)' },
  { id: 'williamson-turn', label: 'The Williamson turn', short: 'WM', group: 'turns', icon: 'williamson',
    fact: 'Turn the rudder hard toward the side the person fell from until the heading has changed about 60 degrees, then reverse the rudder to return on a reciprocal course to the same spot',
    text: 'The Williamson turn puts the rudder hard over toward the side the victim fell from until the heading changes about 60 degrees from the original course, then reverses the rudder to bring the boat back on a reciprocal heading through the exact point it started. It is the best choice at night, in reduced visibility, or once the victim has gone out of sight, because it reliably returns the vessel to the same track. (Wikipedia, Man overboard rescue turn)' },
  { id: 'scharnow-turn', label: 'The Scharnow turn', short: 'SC', group: 'turns', icon: 'scharnow',
    fact: 'Rudder hard over, turn about 240 degrees, then reverse the rudder to return to the same track \\u2014 faster than a Williamson turn but needs more sea room and a clear idea of the victim\\u2019s position',
    text: 'The Scharnow turn puts the rudder hard over and turns through roughly 240 degrees before reversing the rudder to bring the boat back through its original track \\u2014 generally faster to execute than a Williamson turn, but it needs more sea room and is best used when the victim\\u2019s position is still reasonably well known. (Wikipedia, Man overboard rescue turn)' },
  { id: 'always-come-upwind', label: 'Approach from upwind', short: 'UP', group: 'recovery', icon: 'wind',
    fact: 'Bring the vessel upwind of the victim and stop in the water with the victim alongside, well forward of the propellers, regardless of which turn you used',
    text: 'Whichever turn is used, the goal is the same: bring the vessel upwind of the victim so wind and drift carry the boat toward them rather than away, and stop dead in the water with the person alongside and well forward of the propellers. (Wikipedia, Man overboard rescue turn)' },
  { id: 'dead-slow-alongside', label: 'Dead slow for the final approach', short: 'DS', group: 'recovery', icon: 'slow',
    fact: 'Slow to dead slow speed on the final approach; a boat moving faster than about one knot is impossible to safely hold onto or board from the water',
    text: 'On the final approach, bring the boat to dead slow speed before drawing alongside the victim \\u2014 a boat moving faster than roughly one knot is already too fast for someone in the water to hang onto or climb aboard safely. (Anna Maria Island Power Squadron, Man Overboard Procedure)' },
  { id: 'engine-neutral-recovery', label: 'Engine in neutral during recovery', short: 'EN', group: 'recovery', icon: 'neutral',
    fact: 'Put the engine in neutral (or stop it) before the victim comes alongside, and use a throwing line, ring or life sling rather than reaching over the side into the water',
    text: 'Stop the propeller or put the engine in neutral before the victim reaches the boat, and bring them aboard using a throwing line, ring buoy or life sling rather than leaning over the side \\u2014 this avoids turning the recovery into a second person going overboard. (Open Exam Prep, Man Overboard & Recovery; Velico, Man Overboard maneuvers compared)' }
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
  'shout-and-point': 'What is the very first immediate action after someone falls overboard?',
  'throw-flotation': 'What should you throw, and when?',
  'mob-button': 'What else should you do right away, in case you lose sight of the victim?',
  'clear-the-props': 'Under power, what is the first steering move in a quick-stop recovery?',
  'anderson-turn': 'What is the Anderson (quick) turn, and when is it the right choice?',
  'williamson-turn': 'How does a Williamson turn work, and when is it best used?',
  'scharnow-turn': 'How does a Scharnow turn work, and what does it need?',
  'always-come-upwind': 'From which direction should you approach the victim, and where do you stop?',
  'dead-slow-alongside': 'How fast should the boat be moving on the final approach, and why?',
  'engine-neutral-recovery': 'What should the engine be doing during recovery, and how should you bring the person aboard?'
};

function meaningPrompt(item, rng) {
  const options = optionsFor(item, rng);
  const right = item.fact;
  const labels = options.map((o) => o.fact);
  return {
    items: [item.id], label: item.label, topic: 'Man overboard',
    question: QUESTION[item.id] || 'What is the right procedure?', hint: 'Press 1-4.',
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
    case 'shout':
      svg.append(el('circle', { cx, cy: cy - 8, r: 6, fill: '#f1c40f' }));
      svg.append(el('path', { d: `M${cx + 6},${cy - 8} L${cx + 18},${cy - 14} M${cx + 6},${cy - 4} L${cx + 18},${cy - 2}`, fill: 'none', stroke: '#f1c40f', 'stroke-width': 2 }));
      break;
    case 'ring':
      svg.append(el('circle', { cx, cy, r: 14, fill: 'none', stroke: '#e3512b', 'stroke-width': 5 }));
      break;
    case 'gps':
      svg.append(el('path', { d: `M${cx},${cy - 16} L${cx + 8},${cy + 6} L${cx},${cy} L${cx - 8},${cy + 6} Z`, fill: '#2fb8c9' }));
      break;
    case 'propclear':
      svg.append(el('circle', { cx, cy, r: 4, fill: '#cfd8dc' }));
      svg.append(el('path', { d: `M${cx - 16},${cy} A16,16 0 0 1 ${cx},${cy - 16}`, fill: 'none', stroke: '#e3512b', 'stroke-width': 3 }));
      break;
    case 'anderson':
      svg.append(el('path', { d: `M${cx - 14},${cy} Q${cx},${cy - 20} ${cx + 14},${cy} Q${cx},${cy + 8} ${cx - 14},${cy}`, fill: 'none', stroke: '#3fb950', 'stroke-width': 3 }));
      break;
    case 'williamson':
      svg.append(el('path', { d: `M${cx - 14},${cy + 6} L${cx + 2},${cy - 6} Q${cx + 14},${cy - 14} ${cx - 2},${cy - 16}`, fill: 'none', stroke: '#2fb8c9', 'stroke-width': 3 }));
      break;
    case 'scharnow':
      svg.append(el('circle', { cx, cy, r: 14, fill: 'none', stroke: '#f1c40f', 'stroke-width': 3, 'stroke-dasharray': '4 3' }));
      break;
    case 'wind':
      svg.append(el('path', { d: `M${cx - 16},${cy} L${cx + 12},${cy} M${cx + 6},${cy - 6} L${cx + 12},${cy} L${cx + 6},${cy + 6}`, fill: 'none', stroke: '#cfd8dc', 'stroke-width': 3 }));
      break;
    case 'slow':
      svg.append(el('circle', { cx, cy, r: 3, fill: '#2fb8c9' }));
      svg.append(el('path', { d: `M${cx - 12},${cy + 10} Q${cx},${cy + 2} ${cx + 12},${cy + 10}`, fill: 'none', stroke: '#2fb8c9', 'stroke-width': 2 }));
      break;
    case 'neutral':
      svg.append(el('circle', { cx, cy, r: 14, fill: 'none', stroke: '#cfd8dc', 'stroke-width': 3 }));
      svg.append(el('text', { x: cx - 5, y: cy + 5, 'font-size': 14, fill: '#cfd8dc' }));
      break;
  }
}

function renderScene(container, scene, { size = 240, thumb = false } = {}) {
  container.innerHTML = '';
  if (!scene) return;
  const s = thumb ? Math.min(size, 110) : size;
  const svg = el('svg', { viewBox: '0 0 100 160', width: s * 0.72, height: s, role: 'img', 'aria-label': 'A man-overboard-procedures fact' });
  svg.append(el('rect', { x: 0, y: 140, width: 100, height: 20, fill: '#0d3a52' })); // water
  drawIcon(svg, scene.icon, 50, 76);
  container.append(svg);
}

// ---- the course -----------------------------------------------------------
export default {
  id: 'man-overboard-procedures',
  kind: 'visual',
  title: 'Man overboard procedures',
  summary: 'The immediate actions, the Anderson, Williamson and Scharnow recovery turns, and how to approach and recover a person safely once alongside.',
  items: ITEMS,
  pools: { all: ITEMS.map((i) => i.id) },
  startSet: { all: 3 },
  levels: [{ id: 'all', title: 'Man overboard procedures', pool: 'all', single: true, make: (ctx) => makePrompt(ctx.pick('all'), ctx.rng) }],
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
    { title: 'Wikipedia: Man overboard rescue turn (Anderson, Williamson, Scharnow turns)', url: 'https://en.wikipedia.org/wiki/Man_overboard_rescue_turn' },
    { title: 'Open Exam Prep, USCG OUPV: Man Overboard & Recovery', url: 'https://open-exam-prep.com/study-guides/uscg-oupv/deck-safety/man-overboard-recovery' },
    { title: 'Anna Maria Island Power Squadron: Man Overboard Procedure', url: 'https://usps.org/annamaria/Topics_MOB.html' },
    { title: 'Yachting Magazine: The Worst Time of Your Life (quick-stop procedure)', url: 'https://yachtingmagazine.com/worst-time-your-life-0' }
  ]
};
