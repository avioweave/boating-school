// Course 10: Weather and tides -- reading a marine forecast, small craft
// advisories, and the tide and tidal-current basics that affect anchoring,
// docking and passage planning. It imports nothing, so it can be copied
// as-is into another pack. Read docs/COURSE-API.md for every field.
//
// Facts: NOAA's National Weather Service marine forecast/FAQ pages, NOAA
// Weather Radio's marine VHF channel mapping, and NOAA's Tides and Currents
// educational material. See docs/SOURCES.md.

// ---- items: one thing to learn each, in teaching order --------------------
export const ITEMS = [
  { id: 'wx-channels', label: 'NOAA weather channels on VHF', short: 'WX', group: 'forecast', icon: 'radio',
    fact: 'A marine VHF radio with WX channels (WX1-WX7) receives continuous NOAA Weather Radio broadcasts of the local marine forecast',
    text: 'A marine VHF radio with WX channels (labeled WX1 through WX7) picks up NOAA Weather Radio\u2019s continuous broadcast of the local and nearshore marine forecast, including buoy and coastal station observations. Check it before departing and monitor it underway. (NWS, NOAA Weather Radio Marine Frequencies)' },
  { id: 'small-craft-advisory', label: 'Small craft advisory', short: 'SC', group: 'forecast', icon: 'advisory',
    fact: 'Issued when wind or waves are forecast or occurring at a level that could be hazardous to small boats; there is no fixed size that defines \u201csmall craft\u201d',
    text: 'A Small Craft Advisory (SCA) is issued by the National Weather Service when wind and/or wave conditions, present or forecast, could be hazardous to a small craft. There is no single boat-length definition of \u201csmall craft\u201d \u2014 it depends on the boat\u2019s size, type, seaworthiness and the operator\u2019s experience. Treat it as a strong caution to reconsider going out, or to turn back. (NWS Marine Forecasts FAQ)' },
  { id: 'forecast-elements', label: 'What a marine forecast tells you', short: 'FE', group: 'forecast', icon: 'forecast',
    fact: 'Wind speed and direction, wave height and period, and significant weather, usually given as ranges over about a 12-hour period',
    text: 'A typical marine forecast gives wind speed and direction, wave height and period, and any significant weather, usually as ranges covering about 12 hours. The forecast covers a large area, so actual conditions at your exact spot can run above or below the stated range \u2014 plan for both. (NWS, Safeboating Marine Forecast)' },
  { id: 'gale-warning', label: 'Gale and storm warnings', short: 'GW', group: 'forecast', icon: 'warning',
    fact: 'Stronger wind/wave warnings than a small craft advisory, issued for conditions occurring now or forecast within about 24 hours',
    text: 'Gale Warnings and Storm Warnings step up from a Small Craft Advisory for stronger wind and sea conditions, and are issued for situations happening now or expected within about the next 24 hours \u2014 always check current advisories and warnings, not just the general forecast, before getting underway. (NWS, Safeboating Marine Forecast)' },
  { id: 'what-is-tide', label: 'What a tide is', short: 'TD', group: 'tides', icon: 'wave',
    fact: 'The regular rise (flood) and fall (ebb) of sea level caused mainly by the moon\u2019s (and sun\u2019s) gravitational pull, usually twice a day',
    text: 'A tide is the periodic rise and fall of sea level, driven mainly by the moon\u2019s gravity (with a smaller contribution from the sun), usually occurring about twice a day along most U.S. coasts. (NOAA, What are Tides)' },
  { id: 'semidiurnal', label: 'Semidiurnal tides', short: 'SD', group: 'tides', icon: 'twocycle',
    fact: 'Two high tides and two low tides of about the same height each day \u2014 the pattern on most of the U.S. Atlantic coast',
    text: 'A semidiurnal tide has two high tides and two low tides of roughly equal height each tidal day (about every 12 hours 25 minutes), the pattern found along most of the U.S. Atlantic coast. Mixed tides have two highs and lows of noticeably different heights; diurnal tides have only one high and one low per day. (NOAA, Tides and Tidal Datums)' },
  { id: 'tidal-current', label: 'Tidal current: flood and ebb', short: 'FE', group: 'tides', icon: 'current',
    fact: 'The horizontal movement of water caused by the tide: flood current runs toward shore as the tide rises, ebb current runs toward the sea as it falls',
    text: 'The rise and fall of the tide also moves water horizontally: a flood current runs into bays and estuaries as the tide rises, and an ebb current runs back out to sea as the tide falls. Tidal currents are weak in the open ocean but can run several knots through a narrow inlet or strait. (NOAA, What are Tides; NOAA Tides & Currents FAQ)' },
  { id: 'slack-water', label: 'Slack water', short: 'SW', group: 'tides', icon: 'slack',
    fact: 'The brief period of little or no horizontal current, between a flood current ending and an ebb beginning (or the reverse)',
    text: 'Slack water is the period of little to no tidal current, occurring between the flood and ebb currents. The time of slack water does not always line up exactly with high or low tide \u2014 the relationship depends on the local waterway, so check a current table for the spot you actually care about, not just a tide table. (NOAA Tides & Currents FAQ)' },
  { id: 'anchoring-tide-range', label: 'Tide and anchor scope', short: 'AS', group: 'application', icon: 'anchorwx',
    fact: 'The rise and fall of the tide changes the depth of water under your boat, so scope set at low tide can become too short at high tide',
    text: 'Because the tide changes water depth through the day, anchor scope that looks right when you set the hook can become too short a few hours later at high tide, reducing your holding power. Check the tide range for your anchorage and set enough scope for the highest water expected, not just the depth when you arrive.' },
  { id: 'current-at-docking', label: 'Current and docking', short: 'CD', group: 'application', icon: 'dockcurrent',
    fact: 'A flood or ebb current near a dock can push a boat sideways as hard as wind does, so check which way the water is moving, not just the wind, before you approach',
    text: 'Near a dock, a tidal current can push a boat sideways just as hard as wind does, sometimes harder in a narrow channel. Before approaching, check which way the water is actually moving (not only the wind) and plan your approach and which line goes ashore first around the stronger of the two forces.' },
  { id: 'watch-the-sky', label: 'Watching conditions underway', short: 'WS', group: 'application', icon: 'sky',
    fact: 'A falling barometer, darkening clouds building quickly, or a sudden wind shift are signs to head for shelter early, not at the last minute',
    text: 'Even with a good forecast, keep watching the sky and the barometer while underway. A falling barometer, fast-building dark clouds, or a sudden shift in wind direction are classic signs of approaching bad weather \u2014 head for shelter while you still have an easy choice, not once conditions have already turned.' }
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
  'wx-channels': 'What do the WX channels on a marine VHF radio give you?',
  'small-craft-advisory': 'When is a small craft advisory issued?',
  'forecast-elements': 'What does a typical marine forecast cover?',
  'gale-warning': 'How do gale and storm warnings differ from a small craft advisory?',
  'what-is-tide': 'What causes a tide, and how often does it usually happen?',
  'semidiurnal': 'What is a semidiurnal tide?',
  'tidal-current': 'What is the difference between a flood current and an ebb current?',
  'slack-water': 'What is slack water?',
  'anchoring-tide-range': 'Why does the tide matter when you set anchor scope?',
  'current-at-docking': 'What should you check, besides the wind, before docking?',
  'watch-the-sky': 'What signs while underway mean you should head for shelter early?'
};

function meaningPrompt(item, rng) {
  const options = optionsFor(item, rng);
  const right = item.fact;
  const labels = options.map((o) => o.fact);
  return {
    items: [item.id], label: item.label, topic: 'Weather and tides',
    question: QUESTION[item.id] || 'What is the right fact?', hint: 'Press 1-4.',
    scene: sceneOf(item), answer: { type: 'choose', options: labels.map((label) => ({ label })) },
    text: right, solution: labels.indexOf(right),
    check: (i) => ({ correct: labels[i] === right, expected: right, detail: item.text.split('. ').slice(0, 2).join('. ') + '.' })
  };
}

function makePrompt(item, rng) { return meaningPrompt(item, rng); }

// ---- drawing ----------------------------------------------------------------
// renderScene draws a weather/tides icon into an empty container. Inline
// SVG, no text on the drawing (never name-labeled; questions carry the words).
const SVG = 'http://www.w3.org/2000/svg';
function el(name, attrs = {}) {
  const n = document.createElementNS(SVG, name);
  for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
  return n;
}

function drawIcon(svg, icon, cx, cy) {
  switch (icon) {
    case 'radio':
      svg.append(el('rect', { x: cx - 10, y: cy - 16, width: 20, height: 30, rx: 4, fill: '#cfd8dc' }));
      svg.append(el('line', { x1: cx, y1: cy - 16, x2: cx, y2: cy - 26, stroke: '#cfd8dc', 'stroke-width': 2 }));
      break;
    case 'advisory':
      svg.append(el('path', { d: `M${cx},${cy - 18} L${cx + 16},${cy + 12} L${cx - 16},${cy + 12} Z`, fill: 'none', stroke: '#f1c40f', 'stroke-width': 3 }));
      svg.append(el('line', { x1: cx, y1: cy - 6, x2: cx, y2: cy + 4, stroke: '#f1c40f', 'stroke-width': 3 }));
      break;
    case 'forecast':
      svg.append(el('circle', { cx: cx - 6, cy: cy - 8, r: 12, fill: '#f1c40f' }));
      svg.append(el('ellipse', { cx: cx + 8, cy, rx: 18, ry: 10, fill: '#cfd8dc' }));
      break;
    case 'warning':
      svg.append(el('path', { d: `M${cx},${cy - 18} L${cx + 16},${cy + 12} L${cx - 16},${cy + 12} Z`, fill: 'none', stroke: '#d7263d', 'stroke-width': 4 }));
      break;
    case 'wave':
      svg.append(el('path', { d: `M${cx - 20},${cy} Q${cx - 10},${cy - 14} ${cx},${cy} Q${cx + 10},${cy + 14} ${cx + 20},${cy}`, fill: 'none', stroke: '#2fb8c9', 'stroke-width': 3 }));
      break;
    case 'twocycle':
      svg.append(el('path', { d: `M${cx - 20},${cy} Q${cx - 14},${cy - 16} ${cx - 8},${cy} Q${cx - 2},${cy + 16} ${cx + 4},${cy} Q${cx + 10},${cy - 16} ${cx + 16},${cy}`, fill: 'none', stroke: '#2fb8c9', 'stroke-width': 3 }));
      break;
    case 'current':
      svg.append(el('path', { d: `M${cx - 16},${cy} L${cx + 16},${cy}`, fill: 'none', stroke: '#2fb8c9', 'stroke-width': 3 }));
      svg.append(el('path', { d: `M${cx + 16},${cy} l-8,-5 M${cx + 16},${cy} l-8,5`, fill: 'none', stroke: '#2fb8c9', 'stroke-width': 3 }));
      break;
    case 'slack':
      svg.append(el('line', { x1: cx - 16, y1: cy, x2: cx + 16, y2: cy, stroke: '#cfd8dc', 'stroke-width': 3, 'stroke-dasharray': '3 4' }));
      break;
    case 'anchorwx':
      svg.append(el('circle', { cx, cy: cy - 18, r: 5, fill: 'none', stroke: '#cfd8dc', 'stroke-width': 3 }));
      svg.append(el('line', { x1: cx, y1: cy - 13, x2: cx, y2: cy + 14, stroke: '#cfd8dc', 'stroke-width': 3 }));
      svg.append(el('line', { x1: cx - 16, y1: cy, x2: cx + 16, y2: cy, stroke: '#cfd8dc', 'stroke-width': 3 }));
      svg.append(el('line', { x1: cx - 20, y1: cy + 20, x2: cx + 20, y2: cy + 20, stroke: '#2fb8c9', 'stroke-width': 2, 'stroke-dasharray': '2 3' }));
      break;
    case 'dockcurrent':
      svg.append(el('rect', { x: cx - 26, y: cy + 10, width: 14, height: 10, fill: '#4a6d80' }));
      svg.append(el('path', { d: `M${cx - 4},${cy + 4} L${cx + 20},${cy + 4}`, fill: 'none', stroke: '#2fb8c9', 'stroke-width': 3 }));
      svg.append(el('path', { d: `M${cx + 20},${cy + 4} l-6,-4 M${cx + 20},${cy + 4} l-6,4`, fill: 'none', stroke: '#2fb8c9', 'stroke-width': 2 }));
      break;
    case 'sky':
      svg.append(el('ellipse', { cx, cy: cy - 6, rx: 20, ry: 10, fill: '#1b1b1f' }));
      svg.append(el('line', { x1: cx - 4, y1: cy + 6, x2: cx - 10, y2: cy + 20, stroke: '#f1c40f', 'stroke-width': 2 }));
      break;
  }
}

function renderScene(container, scene, { size = 240, thumb = false } = {}) {
  container.innerHTML = '';
  if (!scene) return;
  const s = thumb ? Math.min(size, 110) : size;
  const svg = el('svg', { viewBox: '0 0 100 160', width: s * 0.72, height: s, role: 'img', 'aria-label': 'A weather or tide fact' });
  svg.append(el('rect', { x: 0, y: 140, width: 100, height: 20, fill: '#0d3a52' })); // water
  drawIcon(svg, scene.icon, 50, 76);
  container.append(svg);
}

// ---- the course -----------------------------------------------------------
export default {
  id: 'weather-tides',
  kind: 'visual',
  title: 'Weather and tides',
  summary: 'Read a marine forecast, know a small craft advisory from a gale warning, and understand how tides and tidal currents affect anchoring, docking and passage planning.',
  items: ITEMS,
  pools: { all: ITEMS.map((i) => i.id) },
  startSet: { all: 3 },
  levels: [{ id: 'all', title: 'Weather and tides', pool: 'all', single: true, make: (ctx) => makePrompt(ctx.pick('all'), ctx.rng) }],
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
    { title: 'NWS: NOAA Weather Radio Marine Frequencies and Information (WX channel mapping)', url: 'https://www.weather.gov/marine/wxradio' },
    { title: 'NWS: National Weather Service Marine Forecasts FAQ (small craft advisory)', url: 'https://www.weather.gov/marine/faq' },
    { title: 'NWS: Safeboating Marine Forecast (forecast elements, gale/storm warnings)', url: 'https://www.weather.gov/safety/safeboating-marine' },
    { title: 'NOAA: What are Tides (NOAA Ocean Service education)', url: 'https://oceanservice.noaa.gov/education/tutorial_tides/tides01_intro.html' },
    { title: 'NOAA Tides and Currents: Tides and Tidal Datums (semidiurnal/mixed/diurnal, slack water)', url: 'https://tidesandcurrents.noaa.gov/publications/Understanding_Tides_by_Steacy_finalFINAL11_30.pdf' }
  ]
};
