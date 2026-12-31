// Course 4: Navigation rules -- who gives way (U.S. Inland Navigation Rules,
// 33 CFR Part 83): give-way/stand-on duties, meeting/crossing/overtaking,
// sound signals, lookout and narrow-channel duties, restricted-visibility
// conduct and signals, and the lights sailing and anchored vessels show. It
// imports nothing, so it can be copied as-is into another pack. Read
// docs/COURSE-API.md for every field.
//
// Facts: 33 CFR Part 83 (U.S. Inland Navigation Rules), Rules 5, 9, 13-19,
// 25, 30, 34 and 35, checked against the current eCFR text (fetched live,
// Dec 2026), not memory. See docs/SOURCES.md.

// ---- items: one thing to learn each, in teaching order --------------------
export const ITEMS = [
  { id: 'giveway', label: 'The give-way vessel\u2019s duty', short: 'GW', group: 'roles', icon: 'boat-turn',
    fact: 'Take early and substantial action to keep well clear',
    text: 'A give-way vessel must, so far as possible, take early and substantial action to keep well clear of the other vessel \u2014 not a last-second dodge. (33 CFR 83.16, Rule 16)' },
  { id: 'standon', label: 'The stand-on vessel\u2019s duty', short: 'SO', group: 'roles', icon: 'boat-straight',
    fact: 'Keep her course and speed, until it becomes clear the give-way vessel isn\u2019t acting as required',
    text: 'A stand-on vessel keeps her course and speed so the give-way vessel can predict her. Only once it is apparent the give-way vessel is not taking appropriate action may the stand-on vessel maneuver on her own, and if collision can no longer be avoided by the give-way vessel alone, she must then do whatever best avoids it. (33 CFR 83.17, Rule 17)' },
  { id: 'headon', label: 'Meeting head-on', short: 'HO', group: 'situations', icon: 'head-on',
    fact: 'Both power-driven vessels alter course to starboard and pass port-to-port',
    text: 'When two power-driven vessels are meeting on reciprocal or nearly reciprocal courses with risk of collision, each alters course to starboard so each passes on the other\u2019s port side. (33 CFR 83.14, Rule 14)' },
  { id: 'crossing', label: 'Crossing situation', short: 'CR', group: 'situations', icon: 'crossing',
    fact: 'The vessel that has the other on her own starboard side is give-way, and avoids crossing ahead of her',
    text: 'When two power-driven vessels are crossing with risk of collision, the vessel that sees the other on her own starboard side is the give-way vessel and, if the circumstances admit, avoids crossing ahead of her. (33 CFR 83.15, Rule 15)' },
  { id: 'overtaking', label: 'Overtaking', short: 'OT', group: 'situations', icon: 'overtake',
    fact: 'The overtaking vessel is always the give-way vessel, no matter what the other rules would otherwise say',
    text: 'Any vessel overtaking another (coming up from more than 22.5\u00b0 abaft the other\u2019s beam, where at night only her sternlight would be visible) must keep out of the way of the vessel being overtaken, until finally past and clear \u2014 even if that would otherwise make her the stand-on vessel. (33 CFR 83.13, Rule 13)' },
  { id: 'blast1', label: '1 short blast, meeting or crossing', short: 'B1', group: 'signals', icon: 'blast-1',
    fact: '\u201cI intend to leave you on my port side\u201d',
    text: 'Power-driven vessels in sight of one another, meeting or crossing within half a mile: one short blast means \u201cI intend to leave you on my port side.\u201d The other vessel answers with the same signal if she agrees. (33 CFR 83.34(a), Rule 34)' },
  { id: 'blast2', label: '2 short blasts, meeting or crossing', short: 'B2', group: 'signals', icon: 'blast-2',
    fact: '\u201cI intend to leave you on my starboard side\u201d',
    text: 'Two short blasts, meeting or crossing within half a mile: \u201cI intend to leave you on my starboard side.\u201d Answered the same way if agreed. (33 CFR 83.34(a), Rule 34)' },
  { id: 'blast3', label: '3 short blasts', short: 'B3', group: 'signals', icon: 'blast-3',
    fact: '\u201cI am operating astern propulsion\u201d',
    text: 'Three short blasts mean \u201cI am operating astern propulsion\u201d \u2014 backing down. (33 CFR 83.34(a), Rule 34)' },
  { id: 'overtake1', label: '1 short blast, overtaking', short: 'O1', group: 'signals', icon: 'blast-1',
    fact: '\u201cI intend to overtake you on your starboard side\u201d',
    text: 'When overtaking, one short blast means \u201cI intend to overtake you on your starboard side.\u201d The vessel being overtaken answers with the same signal if she agrees. (33 CFR 83.34(c), Rule 34)' },
  { id: 'overtake2', label: '2 short blasts, overtaking', short: 'O2', group: 'signals', icon: 'blast-2',
    fact: '\u201cI intend to overtake you on your port side\u201d',
    text: 'When overtaking, two short blasts mean \u201cI intend to overtake you on your port side.\u201d (33 CFR 83.34(c), Rule 34)' },
  { id: 'danger5', label: '5 or more short, rapid blasts', short: 'D5', group: 'signals', icon: 'blast-5',
    fact: 'The danger signal: doubt about the other vessel\u2019s intentions or actions',
    text: 'At least five short and rapid blasts (optionally with five short light flashes) is the danger signal: sounded when a vessel in sight of another doesn\u2019t understand her intentions, or doubts she is doing enough to avoid collision. (33 CFR 83.34(d), Rule 34)' },
  { id: 'fog-making-way', label: 'Fog signal: power-driven, making way', short: 'F1', group: 'fog', icon: 'fog-1',
    fact: 'One prolonged blast, at intervals of not more than 2 minutes',
    text: 'In or near restricted visibility, a power-driven vessel making way through the water sounds one prolonged blast at intervals of not more than 2 minutes. (33 CFR 83.35(a), Rule 35)' },
  { id: 'fog-stopped', label: 'Fog signal: power-driven, stopped', short: 'F2', group: 'fog', icon: 'fog-2',
    fact: 'Two prolonged blasts in succession, about 2 seconds apart, every 2 minutes or less',
    text: 'A power-driven vessel underway but stopped, making no way through the water, sounds two prolonged blasts about 2 seconds apart, at intervals of not more than 2 minutes. (33 CFR 83.35(b), Rule 35)' },
  { id: 'fog-sailing', label: 'Fog signal: sailing, fishing, towing or restricted', short: 'F3', group: 'fog', icon: 'fog-3',
    fact: 'One prolonged blast followed by two short blasts, every 2 minutes or less',
    text: 'A sailing vessel, a vessel fishing, a vessel towing or pushing, or one not under command or restricted in her ability to maneuver sounds one prolonged blast followed by two short blasts, instead of the power-driven signal, at intervals of not more than 2 minutes. (33 CFR 83.35(c), Rule 35)' },
  { id: 'sailing-lights', label: 'Lights: sailing vessel underway', short: 'SL', group: 'lights', icon: 'lights-sail',
    fact: 'Sidelights and a sternlight \u2014 never a masthead light',
    text: 'A sailing vessel underway shows sidelights and a sternlight (on a boat under 20 meters these may be one combined lantern at the masthead). A sailing vessel never shows the white masthead light a power-driven vessel shows forward. (33 CFR 83.25(a), Rule 25)' },
  { id: 'anchor-light', label: 'Lights: vessel at anchor', short: 'AL', group: 'lights', icon: 'lights-anchor',
    fact: 'An all-round white light forward and another aft (one all-round white light alone is enough under 50 meters)',
    text: 'A vessel at anchor shows an all-round white light forward and another, lower, aft. A vessel under 50 meters may show a single all-round white light instead. (33 CFR 83.30(a), (b), Rule 30)' },
  { id: 'lookout', label: 'The lookout duty', short: 'LO', group: 'duties', icon: 'eye',
    fact: 'Maintain a proper lookout by sight and hearing, and by all available means, at all times',
    text: 'Every vessel must at all times maintain a proper lookout by sight and hearing, and by all available means appropriate to the conditions, to fully appraise the situation and the risk of collision. This applies in any condition of visibility. (33 CFR 83.05, Rule 5)' },
  { id: 'narrow-channel', label: 'Narrow channels', short: 'NC', group: 'duties', icon: 'channel-right',
    fact: 'Keep as near the outer limit of the channel on your own starboard side as is safe and practicable',
    text: 'A vessel moving along a narrow channel or fairway keeps as near the outer limit of the channel that lies on her own starboard side as is safe and practicable \u2014 stay to the right of the channel, not down the middle. (33 CFR 83.09(a), Rule 9)' },
  { id: 'restricted-vis', label: 'Conduct in restricted visibility', short: 'RV', group: 'duties', icon: 'fog-boat',
    fact: 'Proceed at a safe speed for the conditions, even though you cannot see the other vessel',
    text: 'Rule 19 applies to vessels not in sight of one another in or near restricted visibility (fog, heavy rain, haze). Every vessel must proceed at a safe speed adapted to those conditions and have due regard to them when applying the other steering and sailing rules. (33 CFR 83.19, Rule 19)' }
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
  giveway: 'What must a give-way vessel do?',
  standon: 'What must a stand-on vessel do?',
  headon: 'Two power-driven vessels are meeting head-on, risk of collision. What should each do?',
  crossing: 'Two power-driven vessels are crossing, risk of collision. Who gives way?',
  overtaking: 'One vessel is overtaking another. Who is the give-way vessel?',
  blast1: 'Meeting or crossing within half a mile, you hear one short blast. What does it mean?',
  blast2: 'Meeting or crossing within half a mile, you hear two short blasts. What does it mean?',
  blast3: 'You hear three short blasts from a nearby vessel. What does it mean?',
  overtake1: 'You are overtaking another vessel and sound one short blast. What are you saying?',
  overtake2: 'You are overtaking another vessel and sound two short blasts. What are you saying?',
  danger5: 'You hear five or more short, rapid blasts from a vessel in sight. What does that mean?',
  'fog-making-way': 'In fog, a power-driven vessel is making way through the water. What sound signal does she give?',
  'fog-stopped': 'In fog, a power-driven vessel is underway but stopped, making no way. What sound signal does she give?',
  'fog-sailing': 'In fog, a sailing vessel (or one fishing or towing) sounds her signal. What is it?',
  'sailing-lights': 'What lights does a sailing vessel show when underway at night?',
  'anchor-light': 'What light does a vessel show at anchor at night?',
  lookout: 'What does the lookout rule require of every vessel, at all times?',
  'narrow-channel': 'You are moving along a narrow channel. Where should you keep your vessel?',
  'restricted-vis': 'You are underway in fog, with no other vessel in sight. What must you do?'
};

function meaningPrompt(item, rng) {
  const options = optionsFor(item, rng);
  const right = item.fact;
  const labels = options.map((o) => o.fact);
  return {
    items: [item.id], label: item.label, topic: 'Navigation rules',
    question: QUESTION[item.id] || 'What is the rule?', hint: 'Press 1-4.',
    scene: sceneOf(item), answer: { type: 'choose', options: labels.map((label) => ({ label })) },
    text: right, solution: labels.indexOf(right),
    check: (i) => ({ correct: labels[i] === right, expected: right, detail: item.text.split('. ').slice(0, 2).join('. ') + '.' })
  };
}

function makePrompt(item, rng) { return meaningPrompt(item, rng); }

// ---- drawing ----------------------------------------------------------------
// renderScene draws a navigation-rules icon into an empty container. Inline
// SVG, no text on the drawing (never name-labeled; questions carry the words).
const SVG = 'http://www.w3.org/2000/svg';
function el(name, attrs = {}) {
  const n = document.createElementNS(SVG, name);
  for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
  return n;
}
const boatShape = (cx, cy, fill) => {
  const g = el('g');
  g.append(el('polygon', { points: `${cx - 20},${cy + 10} ${cx + 20},${cy + 10} ${cx + 12},${cy - 8} ${cx - 12},${cy - 8}`, fill }));
  g.append(el('polygon', { points: `${cx + 12},${cy - 8} ${cx + 20},${cy + 10} ${cx + 26},${cy}`, fill }));
  return g;
};

function drawIcon(svg, icon, cx, cy) {
  switch (icon) {
    case 'boat-turn':
      svg.append(boatShape(cx, cy, '#e67e22'));
      svg.append(el('path', { d: `M${cx + 20},${cy - 14} q14,-6 20,8`, fill: 'none', stroke: '#e67e22', 'stroke-width': 3 }));
      svg.append(el('polygon', { points: `${cx + 38},${cy - 7} ${cx + 44},${cy - 2} ${cx + 36},${cy + 2}`, fill: '#e67e22' }));
      break;
    case 'boat-straight':
      svg.append(boatShape(cx, cy, '#2fb8c9'));
      svg.append(el('line', { x1: cx + 20, y1: cy - 1, x2: cx + 44, y2: cy - 1, stroke: '#2fb8c9', 'stroke-width': 3 }));
      svg.append(el('polygon', { points: `${cx + 44},${cy - 5} ${cx + 50},${cy - 1} ${cx + 44},${cy + 3}`, fill: '#2fb8c9' }));
      break;
    case 'head-on':
      svg.append(boatShape(cx - 20, cy, '#2fb8c9'));
      svg.append(boatShape(cx + 20, cy, '#e67e22'));
      break;
    case 'crossing':
      svg.append(boatShape(cx - 14, cy + 10, '#2fb8c9'));
      svg.append(boatShape(cx + 14, cy - 10, '#e67e22'));
      break;
    case 'overtake':
      svg.append(boatShape(cx - 4, cy + 14, '#4a6d80'));
      svg.append(boatShape(cx - 4, cy - 10, '#e67e22'));
      break;
    case 'blast-1': case 'blast-2': case 'blast-3': case 'blast-5': {
      const n = { 'blast-1': 1, 'blast-2': 2, 'blast-3': 3, 'blast-5': 5 }[icon];
      for (let i = 0; i < n; i++) svg.append(el('rect', { x: cx - (n * 10) + i * 20, y: cy - 20, width: 8, height: 40, rx: 2, fill: '#2fb8c9' }));
      break;
    }
    case 'fog-1': case 'fog-2': case 'fog-3': {
      svg.append(el('rect', { x: cx - 30, y: cy + 20, width: 60, height: 20, fill: '#9bb', opacity: 0.4 }));
      const bars = icon === 'fog-1' ? [18] : icon === 'fog-2' ? [16, 16] : [18, 6, 6];
      let x = cx - 24;
      for (const w of bars) { svg.append(el('rect', { x, y: cy - 20, width: w, height: 40, rx: 2, fill: '#2fb8c9' })); x += w + 10; }
      break;
    }
    case 'lights-sail':
      svg.append(boatShape(cx, cy + 4, '#4a6d80'));
      svg.append(el('line', { x1: cx, y1: cy - 8, x2: cx, y2: cy - 40, stroke: '#4a6d80', 'stroke-width': 3 }));
      svg.append(el('circle', { cx: cx - 14, cy: cy - 2, r: 4, fill: '#d7263d' }));
      svg.append(el('circle', { cx: cx + 14, cy: cy - 2, r: 4, fill: '#1f9e4e' }));
      svg.append(el('circle', { cx: cx + 22, cy: cy, r: 4, fill: '#f4f4f4' }));
      break;
    case 'lights-anchor':
      svg.append(boatShape(cx, cy + 4, '#4a6d80'));
      svg.append(el('circle', { cx: cx - 8, cy: cy - 14, r: 5, fill: '#f4f4f4' }));
      svg.append(el('circle', { cx: cx + 14, cy: cy - 2, r: 5, fill: '#f4f4f4' }));
      svg.append(el('line', { x1: cx - 8, y1: cy - 6, x2: cx - 8, y2: cy - 14, stroke: '#4a6d80', 'stroke-width': 2 }));
      break;
    case 'eye':
      svg.append(el('path', { d: `M${cx - 24},${cy} q24,-26 48,0 q-24,26 -48,0 Z`, fill: 'none', stroke: '#2fb8c9', 'stroke-width': 3 }));
      svg.append(el('circle', { cx, cy, r: 9, fill: '#2fb8c9' }));
      break;
    case 'channel-right':
      svg.append(el('rect', { x: cx - 26, y: cy - 40, width: 10, height: 80, fill: '#113848' }));
      svg.append(el('rect', { x: cx + 16, y: cy - 40, width: 10, height: 80, fill: '#113848' }));
      svg.append(boatShape(cx + 4, cy, '#2fb8c9'));
      break;
    case 'fog-boat':
      svg.append(el('rect', { x: cx - 30, y: cy - 30, width: 60, height: 60, fill: '#9bb', opacity: 0.35 }));
      svg.append(boatShape(cx, cy + 4, '#2fb8c9'));
      break;
  }
}

function renderScene(container, scene, { size = 240, thumb = false } = {}) {
  container.innerHTML = '';
  if (!scene) return;
  const s = thumb ? Math.min(size, 110) : size;
  const svg = el('svg', { viewBox: '0 0 100 160', width: s * 0.9, height: s, role: 'img', 'aria-label': 'A navigation-rules situation between vessels' });
  svg.append(el('rect', { x: 0, y: 140, width: 100, height: 20, fill: '#0d3a52' })); // water
  drawIcon(svg, scene.icon, 50, 80);
  container.append(svg);
}

// ---- the course -----------------------------------------------------------
export default {
  id: 'navrules',
  kind: 'visual',
  title: 'Navigation rules: who gives way',
  summary: 'Give-way vs. stand-on, meeting/crossing/overtaking, sound signals, the lookout and narrow-channel duties, restricted visibility, and basic lights.',
  items: ITEMS,
  pools: { all: ITEMS.map((i) => i.id) },
  startSet: { all: 3 },
  levels: [{ id: 'all', title: 'Navigation rules', pool: 'all', single: true, make: (ctx) => makePrompt(ctx.pick('all'), ctx.rng) }],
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
    { title: '33 CFR Part 83 \u2014 Navigation Rules (U.S. Inland Rules of the Road)', url: 'https://www.ecfr.gov/current/title-33/part-83' },
    { title: '33 CFR 83.05, 83.09, 83.13\u201319 \u2014 Steering and sailing rules (lookout, narrow channels, overtaking, head-on, crossing, give-way/stand-on duties, restricted visibility)', url: 'https://www.ecfr.gov/current/title-33/chapter-I/subchapter-E/part-83/subpart-B' },
    { title: '33 CFR 83.25, 83.30 \u2014 Lights: sailing vessels underway; vessels anchored', url: 'https://www.ecfr.gov/current/title-33/chapter-I/subchapter-E/part-83/subpart-C' },
    { title: '33 CFR 83.34, 83.35 \u2014 Maneuvering/warning signals and fog signals', url: 'https://www.ecfr.gov/current/title-33/chapter-I/subchapter-E/part-83/subpart-D' },
    { title: 'USCG Navigation Center: Navigation Rules Amalgamated (plain-language cross-reference)', url: 'https://navcen.uscg.gov/navigation-rules-amalgamated' }
  ]
};
