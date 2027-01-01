// Course 7: PWC rules -- the extra federal and Virginia rules that apply to
// personal watercraft (jet skis and similar) on top of every other motorboat
// rule. It imports nothing, so it can be copied as-is into another pack.
// Read docs/COURSE-API.md for every field.
//
// Facts: Code of Virginia Title 29.1, Chapter 7, Article 4 (Personal
// Watercraft), 4VAC15-430-30, and the National Park Service's federal PWC
// baseline at 36 CFR 3.9, used for facts shared across most states
// (lanyard-type cutoff switch, sunset-to-sunrise, no-wake zones). See
// docs/SOURCES.md.

// ---- items: one thing to learn each, in teaching order --------------------
export const ITEMS = [
  { id: 'what-is-pwc', label: 'What counts as a PWC', short: 'WP', group: 'basics', icon: 'pwc',
    fact: 'A motorboat under 16 feet with an inboard jet-pump motor, meant to be ridden sitting, standing or kneeling on it rather than inside it',
    text: 'A personal watercraft (PWC) is a motorboat less than 16 feet long, powered by an inboard engine driving a jet pump, designed to be operated by someone sitting, standing or kneeling ON it rather than sitting or standing INSIDE a hull. It is still a motorboat and follows every motorboat rule, plus extra PWC-specific rules. (Virginia DWR, PWC Regulations)' },
  { id: 'age-minimum', label: 'Minimum operating age', short: 'AG', group: 'operator', icon: 'age',
    fact: 'At least 16, or 14-15 with an approved boating safety course completed and proof carried aboard',
    text: 'In Virginia, a PWC operator must be at least 16. A 14- or 15-year-old may operate one only after completing an approved boating safety education course, and must carry proof of that course and show it to a law-enforcement officer on request. (Code of Virginia \u00a7 29.1-748(A)(1))' },
  { id: 'pfd-required', label: 'Life jackets on a PWC', short: 'LJ', group: 'operator', icon: 'pfd',
    fact: 'A USCG-approved wearable life jacket on every rider and anyone being towed, at all times; inflatable PFDs do not count',
    text: 'Every person riding a PWC, and anyone it is towing (a skier, a tube), must wear a USCG-approved wearable PFD, type I, II, III or V. Inflatable life jackets are specifically not allowed for this activity. (Code of Virginia \u00a7 29.1-748(A)(3); 4VAC15-430-30(C))' },
  { id: 'cutoff-lanyard', label: 'Engine cutoff lanyard', short: 'CO', group: 'operator', icon: 'lanyard',
    fact: 'If the PWC has a lanyard-type engine cutoff switch, the operator must attach it to their body, clothing or PFD',
    text: 'If the PWC is equipped with a lanyard-type engine cutoff switch, the operator must attach the lanyard to themselves, their clothing or their PFD before riding, so the engine stops if they are thrown off. (Code of Virginia \u00a7 29.1-748(A)(4))' },
  { id: 'no-night', label: 'No PWC after dark', short: 'NT', group: 'operator', icon: 'moon',
    fact: 'Unlawful to operate a PWC between sunset and sunrise, even with running lights',
    text: 'A PWC may not be operated between sunset and sunrise, full stop \u2014 unlike most other motorboats, which may run at night if properly lit. (Code of Virginia \u00a7 29.1-748(A)(5))' },
  { id: 'passenger-limit', label: 'Passenger limit', short: 'PL', group: 'operator', icon: 'seats',
    fact: 'Never more riders (including anyone being towed) than the number the manufacturer designed the craft for',
    text: 'A PWC may not carry more people, including anyone it is towing, than the number the manufacturer designed it to carry \u2014 check the capacity plate, not how many seats look available. (Code of Virginia \u00a7 29.1-748(A)(6))' },
  { id: 'no-wake-zone', label: 'The 50-foot no-wake rule', short: 'NW', group: 'operation', icon: 'nowake',
    fact: 'Slowest speed that still gives steerage, within 50 feet of docks, piers, boathouses, ramps, swimmers, or any vessel other than another PWC',
    text: 'Within 50 feet of a dock, pier, boathouse, boat ramp, a person in the water, or any vessel other than another PWC, a PWC must run at \u201cno wake\u201d speed: the slowest speed that still gives steerage and headway. A PWC may tow a skier on a line under 50 feet even inside that zone, but only if the area ahead is otherwise clear. (Code of Virginia \u00a7 29.1-748(A)(7))' },
  { id: 'reckless-ops', label: 'Reckless operation', short: 'RO', group: 'operation', icon: 'reckless',
    fact: 'Weaving through boat traffic at speed, cutting too close to another vessel or skier, cutting between a tow boat and its skier, or steering at a person to spray them',
    text: 'Virginia law spells out reckless PWC operation by example: weaving through other vessels at an unreasonable speed, following or crossing too close to another vessel or skier, cutting between a towing vessel and the person it is towing, and steering at a person or object to spray them with the wash or jet. Any of these is a separate offense from ordinary careless operation. (Code of Virginia \u00a7 29.1-748(A)(6) note: reckless operation)' },
  { id: 'jumping-wake', label: 'Jumping another vessel\u2019s wake', short: 'JW', group: 'operation', icon: 'jump',
    fact: 'Prohibited on federal waters within 100 feet of the vessel making the wake \u2014 no jumping, becoming airborne, or leaving the water crossing it',
    text: 'On federal waters (national parks and similar), a PWC may not jump the wake of another vessel, become partly airborne, or leave the water entirely while crossing that wake, if it is within 100 feet of the vessel making it. Many states apply a similar rule; check local law for your exact waters. (36 CFR 3.9(b)(4), the federal baseline PWC rule)' },
  { id: 'nasbla-course', label: 'Boating education requirement', short: 'ED', group: 'operator', icon: 'course',
    fact: 'Virginia requires all PWC operators age 14+ to hold an approved boating safety education course completion card, carried aboard',
    text: 'Virginia requires every PWC operator 14 and older (not just the youngest riders) to have completed a NASBLA-approved boating safety course and to carry proof of it while operating. This phased in for motorboats generally by age and engine size from 2009-2016, but PWC operators are covered in full. (Virginia DWR, PWC Regulations; dwr.virginia.gov/boating/education/requirement)' }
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
  'what-is-pwc': 'What makes a boat a personal watercraft (PWC) under the rules?',
  'age-minimum': 'What is the minimum age to operate a PWC, and what exception exists?',
  'pfd-required': 'What life jacket rule applies to everyone riding or being towed by a PWC?',
  'cutoff-lanyard': 'What must the operator do with a lanyard-type engine cutoff switch?',
  'no-night': 'When is it unlawful to operate a PWC?',
  'passenger-limit': 'How many people may a PWC carry?',
  'no-wake-zone': 'How fast may a PWC go within 50 feet of a dock, swimmer or other vessel?',
  'reckless-ops': 'What kinds of PWC operation count as reckless under the law?',
  'jumping-wake': 'What wake-jumping rule applies on federal waters?',
  'nasbla-course': 'What boating education requirement applies to PWC operators?'
};

function meaningPrompt(item, rng) {
  const options = optionsFor(item, rng);
  const right = item.fact;
  const labels = options.map((o) => o.fact);
  return {
    items: [item.id], label: item.label, topic: 'PWC rules',
    question: QUESTION[item.id] || 'What is the rule?', hint: 'Press 1-4.',
    scene: sceneOf(item), answer: { type: 'choose', options: labels.map((label) => ({ label })) },
    text: right, solution: labels.indexOf(right),
    check: (i) => ({ correct: labels[i] === right, expected: right, detail: item.text.split('. ').slice(0, 2).join('. ') + '.' })
  };
}

function makePrompt(item, rng) { return meaningPrompt(item, rng); }

// ---- drawing ----------------------------------------------------------------
// renderScene draws a PWC-rule icon into an empty container. Inline SVG, no
// text on the drawing (never name-labeled; questions carry the words).
const SVG = 'http://www.w3.org/2000/svg';
function el(name, attrs = {}) {
  const n = document.createElementNS(SVG, name);
  for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
  return n;
}

function drawIcon(svg, icon, cx, cy) {
  switch (icon) {
    case 'pwc':
      svg.append(el('path', { d: `M${cx - 22},${cy + 10} Q${cx},${cy - 14} ${cx + 22},${cy + 10} Q${cx},${cy + 20} ${cx - 22},${cy + 10}`, fill: '#2fb8c9' }));
      break;
    case 'age':
      svg.append(el('circle', { cx, cy: cy - 10, r: 9, fill: '#cfd8dc' }));
      svg.append(el('path', { d: `M${cx - 14},${cy + 20} Q${cx},${cy + 2} ${cx + 14},${cy + 20}`, fill: '#cfd8dc' }));
      break;
    case 'pfd':
      svg.append(el('rect', { x: cx - 12, y: cy - 16, width: 24, height: 32, rx: 6, fill: '#f1c40f' }));
      svg.append(el('line', { x1: cx, y1: cy - 16, x2: cx, y2: cy + 16, stroke: '#0d3a52', 'stroke-width': 2 }));
      break;
    case 'lanyard':
      svg.append(el('circle', { cx, cy: cy - 14, r: 6, fill: 'none', stroke: '#f1c40f', 'stroke-width': 3 }));
      svg.append(el('line', { x1: cx, y1: cy - 8, x2: cx, y2: cy + 18, stroke: '#f1c40f', 'stroke-width': 3 }));
      break;
    case 'moon':
      svg.append(el('path', { d: `M${cx + 8},${cy - 18} A16,16 0 1,0 ${cx + 8},${cy + 14} A12,12 0 1,1 ${cx + 8},${cy - 18}`, fill: '#cfd8dc' }));
      break;
    case 'seats':
      svg.append(el('circle', { cx: cx - 10, cy, r: 6, fill: '#cfd8dc' }));
      svg.append(el('circle', { cx: cx + 10, cy, r: 6, fill: '#cfd8dc' }));
      break;
    case 'nowake':
      svg.append(el('path', { d: `M${cx - 20},${cy + 14} Q${cx - 10},${cy + 4} ${cx},${cy + 14} Q${cx + 10},${cy + 4} ${cx + 20},${cy + 14}`, fill: 'none', stroke: '#2fb8c9', 'stroke-width': 3 }));
      svg.append(el('line', { x1: cx - 18, y1: cy - 16, x2: cx + 18, y2: cy + 16, stroke: '#d7263d', 'stroke-width': 4 }));
      svg.append(el('circle', { cx, cy: cy - 2, r: 20, fill: 'none', stroke: '#d7263d', 'stroke-width': 4 }));
      break;
    case 'reckless':
      svg.append(el('path', { d: `M${cx},${cy - 20} L${cx + 16},${cy + 14} L${cx - 16},${cy + 14} Z`, fill: 'none', stroke: '#f1c40f', 'stroke-width': 3 }));
      svg.append(el('line', { x1: cx, y1: cy - 8, x2: cx, y2: cy + 4, stroke: '#f1c40f', 'stroke-width': 3 }));
      svg.append(el('circle', { cx, cy: cy + 10, r: 1.6, fill: '#f1c40f' }));
      break;
    case 'jump':
      svg.append(el('path', { d: `M${cx - 18},${cy + 14} Q${cx},${cy - 20} ${cx + 18},${cy + 14}`, fill: 'none', stroke: '#2fb8c9', 'stroke-width': 3 }));
      break;
    case 'course':
      svg.append(el('rect', { x: cx - 16, y: cy - 20, width: 32, height: 40, rx: 3, fill: '#cfd8dc' }));
      for (let i = 0; i < 3; i++) svg.append(el('rect', { x: cx - 10, y: cy - 10 + i * 10, width: 20, height: 4, fill: '#113848' }));
      break;
  }
}

function renderScene(container, scene, { size = 240, thumb = false } = {}) {
  container.innerHTML = '';
  if (!scene) return;
  const s = thumb ? Math.min(size, 110) : size;
  const svg = el('svg', { viewBox: '0 0 100 160', width: s * 0.72, height: s, role: 'img', 'aria-label': 'A personal watercraft rule' });
  svg.append(el('rect', { x: 0, y: 140, width: 100, height: 20, fill: '#0d3a52' })); // water
  drawIcon(svg, scene.icon, 50, 76);
  container.append(svg);
}

// ---- the course -----------------------------------------------------------
export default {
  id: 'pwc-rules',
  kind: 'visual',
  title: 'PWC rules',
  summary: 'The extra rules for personal watercraft on top of every other motorboat rule: age, life jackets, the cutoff lanyard, no-wake zones, reckless operation and night operation.',
  items: ITEMS,
  pools: { all: ITEMS.map((i) => i.id) },
  startSet: { all: 3 },
  levels: [{ id: 'all', title: 'PWC rules', pool: 'all', single: true, make: (ctx) => makePrompt(ctx.pick('all'), ctx.rng) }],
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
    { title: 'Code of Virginia \u00a7\u00a7 29.1-748, 29.1-749 (Article 4, Personal Watercraft)', url: 'https://law.lis.virginia.gov/vacodefull/title29.1/chapter7/article4/' },
    { title: '4VAC15-430-30 \u2014 Personal flotation devices required', url: 'https://law.lis.virginia.gov/admincode/title4/agency15/chapter430/section30/' },
    { title: 'Virginia DWR, Personal Watercraft (PWC) Regulations', url: 'https://dwr.virginia.gov/pwc-regulations/' },
    { title: '36 CFR 3.9 \u2014 National Park Service federal PWC baseline (lanyard, night, wake-jumping)', url: 'https://www.ecfr.gov/current/title-36/chapter-I/part-3' }
  ]
};
