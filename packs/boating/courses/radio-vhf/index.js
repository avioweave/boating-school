// Course 3: VHF radio and the distress call (Channel 16, hailing/working
// channels, radio-check etiquette, the Mayday/Pan-Pan/Securite call formats,
// and digital selective calling). It imports nothing, so it can be copied
// as-is into another pack. Read docs/COURSE-API.md for every field.
//
// Facts: 47 CFR Part 80 (Stations in the Maritime Services -- VHF channel
// table and DSC equipment/operating rules), the FCC Vessel Bridge-to-Bridge
// Radiotelephone Act material, and the U.S. Coast Guard / BoatUS Foundation's
// public plain-language Mayday/Pan-Pan/Securite procedure. See docs/SOURCES.md.

// ---- items: one thing to learn each, in teaching order --------------------
export const ITEMS = [
  { id: 'ch16', label: 'Channel 16: distress, safety and calling', short: '16', group: 'channels', icon: 'radio-dial',
    fact: 'The international distress, safety and calling channel: monitor it, but move an ordinary conversation to a working channel',
    text: 'Channel 16 (156.800 MHz) is the designated distress, safety and calling channel. Keep a watch on it, but a routine call (to another boat, a marina) moves to a working channel as soon as contact is made. (47 CFR 80.148)' },
  { id: 'ch70', label: 'Channel 70: DSC distress alerts only', short: '70', group: 'channels', icon: 'radio-dial',
    fact: 'Reserved for digital selective calling (DSC) only; no voice traffic',
    text: 'Channel 70 (156.525 MHz) carries digital selective calling (DSC) only \u2014 no voice. A DSC distress alert goes out here; the voice Mayday that follows it goes on Channel 16. (47 CFR 80.148, 80.1085(a)(1)(i))' },
  { id: 'ch9', label: 'Channel 9: an alternate hailing channel', short: '09', group: 'channels', icon: 'radio-dial',
    fact: 'An alternate hailing channel for recreational boats, then move to a working channel',
    text: 'Channel 9 (156.450 MHz) is an alternate hailing channel for recreational vessels in many areas, so Channel 16 stays clearer for distress and safety traffic. Either way, move the actual conversation to a working channel. (47 CFR 80.148)' },
  { id: 'radio-check', label: 'How to do a radio check', short: 'RC', group: 'etiquette', icon: 'mic',
    fact: 'Ask for a radio check on a working channel, never on Channel 16',
    text: 'A radio check (asking if anyone can hear you and how well) belongs on a working channel, not on Channel 16: tying up the distress and calling channel for a routine check is bad practice and, if repeated, can draw a warning. (USCG/BoatUS Foundation radio procedure)' },
  { id: 'hail-switch', label: 'Hailing another vessel', short: 'HS', group: 'etiquette', icon: 'boats',
    fact: 'Call briefly on 16 or 9, agree a working channel, then move the conversation there',
    text: 'To call another boat or a marina: hail briefly on Channel 16 or 9, name the station you want and your own vessel, agree on a working channel (such as 68, 69, 71 or 72), then move there for the actual conversation. (USCG/BoatUS Foundation radio procedure)' },
  { id: 'mayday-use', label: 'When to say Mayday', short: 'M1', group: 'priority', icon: 'alarm-red',
    fact: 'Only when a vessel or person is in grave and imminent danger and needs immediate help',
    text: '\u201cMayday\u201d is reserved for grave and imminent danger to a vessel or person requiring immediate assistance \u2014 taking on water, fire, someone overboard and unconscious. It outranks every other call on the channel. (USCG/BoatUS Foundation radio procedure)' },
  { id: 'panpan-use', label: 'When to say Pan-Pan', short: 'P1', group: 'priority', icon: 'alarm-orange',
    fact: 'An urgent message about the safety of a vessel or person that is not yet grave and imminent danger',
    text: '\u201cPan-Pan\u201d (said twice more: \u201cPan-Pan, Pan-Pan, Pan-Pan\u201d) announces an urgent safety message \u2014 a disabled engine with no immediate danger, a controllable leak \u2014 one step below a true emergency. It can be upgraded to Mayday if the situation worsens.' },
  { id: 'securite-use', label: 'When to say Securite', short: 'S1', group: 'priority', icon: 'alarm-blue',
    fact: 'A safety message, such as a navigation hazard or weather warning, not an emergency about a vessel or person',
    text: '\u201cSecurite\u201d (pronounced say-cure-ee-tay, said three times) announces an important safety message to other traffic \u2014 a submerged log, a weather warning \u2014 not an emergency involving a particular vessel or person.' },
  { id: 'mayday-format', label: 'The Mayday call, in order', short: 'MF', group: 'format', icon: 'list',
    fact: 'Mayday said three times; your vessel name three times; your position; the nature of the distress; how many people are aboard; what help you need',
    text: 'A Mayday call, in order: say \u201cMayday, Mayday, Mayday\u201d; say \u201cThis is\u201d and your vessel\u2019s name three times; give your position; say what is wrong (nature of distress); say how many people are aboard; say what assistance you need. Repeat the call if nobody answers. (USCG/BoatUS Foundation radio procedure)' },
  { id: 'dsc-button', label: 'The DSC distress button', short: 'DB', group: 'dsc', icon: 'dsc-button',
    fact: 'Sends an automatic digital distress alert with your MMSI and GPS position on Channel 70, then follow up with a voice Mayday on Channel 16',
    text: 'A VHF radio with digital selective calling (DSC) has a dedicated distress button, usually under a cover. Holding it down sends an automatic alert with your MMSI and GPS position on Channel 70. Always follow it with a voice Mayday call on Channel 16 \u2014 the button is not a substitute for it. (47 CFR 80.1085(a)(1)(i))' },
  { id: 'mmsi', label: 'MMSI', short: 'ID', group: 'dsc', icon: 'idcard',
    fact: 'A nine-digit Maritime Mobile Service Identity programmed into a DSC radio, so a distress alert identifies your vessel',
    text: 'An MMSI (Maritime Mobile Service Identity) is a unique nine-digit number programmed into a DSC radio. Without it programmed in, a DSC distress alert cannot tell rescuers which vessel sent it. (47 CFR 80.103(b))' },
  { id: 'false-distress', label: 'A false distress call', short: 'FD', group: 'rules', icon: 'gavel',
    fact: 'A federal crime, whether it is sent by voice or by a DSC alert',
    text: 'Deliberately sending a false Mayday or a false DSC distress alert, or sending one and not taking steps to cancel it, is a federal crime. It also risks a real search being delayed or a rescue crew put at risk for nothing. (USCG/BoatUS Foundation radio procedure)' }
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

// Pick up to `n` options total (the right item plus distractors), preferring
// the item's own group so choices stay on-topic; backfills from the rest of
// the course when a group is small.
function optionsFor(item, rng, n = 4) {
  const mates = shuffle(ITEMS.filter((i) => i.group === item.group && i.id !== item.id), rng);
  const rest = shuffle(ITEMS.filter((i) => i.id !== item.id && i.group !== item.group), rng);
  const distractors = [...mates, ...rest].slice(0, n - 1);
  return shuffle([item, ...distractors], rng);
}

const sceneOf = (item) => ({ icon: item.icon });

// ---- prompts ----------------------------------------------------------------
// Every prompt: { items, label, question, hint, scene, answer, text, solution, check }.
// The channel number or trigger word is given data in the question text (it
// is not the answer); the question and hint never contain the meaning (`fact`).

const QUESTION = {
  ch16: 'On your VHF, you switch to Channel 16. What is this channel for?',
  ch70: 'Your VHF shows it just sent something on Channel 70. What is Channel 70 used for?',
  ch9: 'You hail another boat on Channel 9. What is Channel 9 used for?',
  'radio-check': 'You want to ask another station if they can hear you. How should you do that?',
  'hail-switch': 'You want to call a marina about a slip for the night. What is the right procedure?',
  'mayday-use': 'When is it correct to say \u201cMayday\u201d on the radio?',
  'panpan-use': 'When is it correct to say \u201cPan-Pan\u201d on the radio?',
  'securite-use': 'When is it correct to say \u201cSecurite\u201d on the radio?',
  'mayday-format': 'What is the right order for a Mayday call?',
  'dsc-button': 'Your VHF has a DSC distress button under a red cover. What does pressing and holding it do?',
  mmsi: 'What is an MMSI, and why does a DSC radio need one programmed in?',
  'false-distress': 'What happens if someone sends a false Mayday or DSC distress alert on purpose?'
};

function meaningPrompt(item, rng) {
  const options = optionsFor(item, rng);
  const right = item.fact;
  const labels = options.map((o) => o.fact);
  return {
    items: [item.id], label: item.label, topic: 'Radio procedure',
    question: QUESTION[item.id] || 'What is this?', hint: 'Press 1-4.',
    scene: sceneOf(item), answer: { type: 'choose', options: labels.map((label) => ({ label })) },
    text: right, solution: labels.indexOf(right),
    check: (i) => ({ correct: labels[i] === right, expected: right, detail: item.text.split('. ').slice(0, 2).join('. ') + '.' })
  };
}

function makePrompt(item, rng) { return meaningPrompt(item, rng); }

// ---- drawing ----------------------------------------------------------------
// renderScene draws a radio-procedure icon into an empty container. Inline
// SVG, no text on the drawing (never name-labeled; questions carry the words).
const SVG = 'http://www.w3.org/2000/svg';
function el(name, attrs = {}) {
  const n = document.createElementNS(SVG, name);
  for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
  return n;
}

function drawIcon(svg, icon, cx, cy) {
  switch (icon) {
    case 'radio-dial':
      svg.append(el('rect', { x: cx - 22, y: cy - 26, width: 44, height: 52, rx: 6, fill: '#113848', stroke: '#2fb8c9', 'stroke-width': 2 }));
      svg.append(el('circle', { cx, cy: cy - 8, r: 12, fill: 'none', stroke: '#2fb8c9', 'stroke-width': 3 }));
      svg.append(el('line', { x1: cx, y1: cy - 8, x2: cx + 8, y2: cy - 16, stroke: '#2fb8c9', 'stroke-width': 3 }));
      svg.append(el('line', { x1: cx - 14, y1: cy + 14, x2: cx + 14, y2: cy + 14, stroke: '#4a6d80', 'stroke-width': 3 }));
      svg.append(el('line', { x1: cx + 16, y1: cy - 26, x2: cx + 26, y2: cy - 50, stroke: '#9fd', 'stroke-width': 2 }));
      break;
    case 'mic':
      svg.append(el('rect', { x: cx - 10, y: cy - 24, width: 20, height: 32, rx: 10, fill: '#cfd8dc' }));
      svg.append(el('path', { d: `M${cx - 16},${cy} a16,16 0 0 0 32,0`, fill: 'none', stroke: '#cfd8dc', 'stroke-width': 3 }));
      svg.append(el('line', { x1: cx, y1: cy + 16, x2: cx, y2: cy + 28, stroke: '#cfd8dc', 'stroke-width': 3 }));
      break;
    case 'boats':
      svg.append(el('polygon', { points: `${cx - 28},${cy + 16} ${cx - 4},${cy + 16} ${cx - 10},${cy - 4} ${cx - 22},${cy - 4}`, fill: '#2fb8c9' }));
      svg.append(el('polygon', { points: `${cx + 6},${cy + 20} ${cx + 32},${cy + 20} ${cx + 25},${cy + 2} ${cx + 13},${cy + 2}`, fill: '#4a6d80' }));
      break;
    case 'alarm-red':
    case 'alarm-orange':
    case 'alarm-blue': {
      const color = icon === 'alarm-red' ? '#d7263d' : icon === 'alarm-orange' ? '#e67e22' : '#2fb8c9';
      svg.append(el('path', { d: `M${cx - 16},${cy + 14} a16,18 0 0 1 32,0 Z`, fill: color }));
      svg.append(el('rect', { x: cx - 2, y: cy - 28, width: 4, height: 12, fill: color }));
      svg.append(el('circle', { cx, cy: cy - 32, r: 4, fill: color }));
      break;
    }
    case 'list':
      for (let i = 0; i < 4; i++) svg.append(el('rect', { x: cx - 18, y: cy - 24 + i * 14, width: 10 + i * 6, height: 6, rx: 3, fill: '#2fb8c9' }));
      break;
    case 'dsc-button':
      svg.append(el('circle', { cx, cy, r: 22, fill: '#d7263d' }));
      svg.append(el('circle', { cx, cy, r: 14, fill: 'none', stroke: '#f4f4f4', 'stroke-width': 2 }));
      break;
    case 'idcard':
      svg.append(el('rect', { x: cx - 22, y: cy - 14, width: 44, height: 28, rx: 4, fill: '#cfd8dc' }));
      for (let i = 0; i < 3; i++) svg.append(el('rect', { x: cx - 16, y: cy - 6 + i * 6, width: 28 - i * 4, height: 3, fill: '#113848' }));
      break;
    case 'gavel':
      svg.append(el('rect', { x: cx - 4, y: cy - 6, width: 28, height: 10, rx: 3, fill: '#8a5a2b', transform: `rotate(-30 ${cx} ${cy})` }));
      svg.append(el('line', { x1: cx - 4, y1: cy + 10, x2: cx - 16, y2: cy + 24, stroke: '#8a5a2b', 'stroke-width': 4 }));
      break;
  }
}

function renderScene(container, scene, { size = 240, thumb = false } = {}) {
  container.innerHTML = '';
  if (!scene) return;
  const s = thumb ? Math.min(size, 110) : size;
  const svg = el('svg', { viewBox: '0 0 100 160', width: s * 0.72, height: s, role: 'img', 'aria-label': 'A VHF radio or distress-call procedure' });
  svg.append(el('rect', { x: 0, y: 140, width: 100, height: 20, fill: '#0d3a52' })); // water
  drawIcon(svg, scene.icon, 50, 76);
  container.append(svg);
}

// ---- the course -----------------------------------------------------------
export default {
  id: 'radio-vhf',
  kind: 'visual',
  title: 'VHF radio and the distress call',
  summary: 'Channel 16, hailing and working channels, radio-check etiquette, the Mayday/Pan-Pan/Securite formats, and DSC basics.',
  items: ITEMS,
  pools: { all: ITEMS.map((i) => i.id) },
  startSet: { all: 3 },
  levels: [{ id: 'all', title: 'VHF radio and the distress call', pool: 'all', single: true, make: (ctx) => makePrompt(ctx.pick('all'), ctx.rng) }],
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
    { title: '47 CFR Part 80 \u2014 Stations in the Maritime Services (VHF channel table, DSC)', url: 'https://www.ecfr.gov/current/title-47/part-80' },
    { title: '47 CFR 80.148 \u2014 Marine VHF channel table', url: 'https://www.ecfr.gov/current/title-47/chapter-I/subchapter-D/part-80' },
    { title: '47 CFR 80.1085, 80.103 \u2014 Ship DSC equipment and operating procedures', url: 'https://www.ecfr.gov/current/title-47/section-80.1085' },
    { title: 'BoatUS Foundation: Calling for Help (Marine VHF radio use, Mayday/Pan-Pan/Securite procedure)', url: 'https://boatus.org/boating-safety/marine-communication/calling-for-help' }
  ]
};
