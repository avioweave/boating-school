// Unit tests for the radio-vhf course (packs/boating/courses/radio-vhf):
// facts, the drill contract (teach before test, accepts its own solution,
// rejects a wrong one) and the "no question answers itself" rule.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import course, { ITEMS } from '../packs/boating/courses/radio-vhf/index.js';
import { makeRng, nextPrompt } from '../src/drill.js';
import { newCard, review, introduce, needsIntro } from '../src/scheduler.js';
import { promptInfo, promptView, leaksInView } from './leak-rule.mjs';

const by = (id) => course.itemById(id);

test('facts: channels (47 CFR Part 80)', () => {
  assert.match(by('ch16').fact, /distress, safety and calling/);
  assert.match(by('ch70').fact, /digital selective calling|DSC/);
  assert.match(by('ch9').fact, /alternate hailing channel/);
});

test('facts: etiquette and priority words', () => {
  assert.match(by('radio-check').fact, /working channel/);
  assert.match(by('hail-switch').fact, /working channel/);
  assert.match(by('mayday-use').fact, /grave and imminent danger/);
  assert.match(by('panpan-use').fact, /urgent message/);
  assert.match(by('securite-use').fact, /safety message/);
});

test('facts: the Mayday format and DSC', () => {
  assert.match(by('mayday-format').fact, /Mayday said three times/);
  assert.match(by('dsc-button').fact, /MMSI and GPS position on Channel 70/);
  assert.match(by('mmsi').fact, /nine-digit/);
  assert.match(by('false-distress').fact, /federal crime/);
});

test('the course module: required fields, unique item ids, an intro and grid label for every item', () => {
  assert.equal(course.id, 'radio-vhf');
  assert.ok(course.title && course.summary && course.items.length >= 8);
  const ids = course.items.map((i) => i.id);
  assert.equal(new Set(ids).size, ids.length, 'unique item ids');
  for (const item of course.items) {
    const intro = course.intro(item.id);
    assert.ok(intro.title && intro.text && intro.scene, `${item.id} intro`);
    const grid = course.gridLabel(item);
    assert.ok(grid.big && grid.small, `${item.id} grid label`);
  }
  assert.ok(course.sources.length >= 1);
});

test('the course imports nothing (copy it as-is into another pack)', () => {
  const src = readFileSync(new URL('../packs/boating/courses/radio-vhf/index.js', import.meta.url), 'utf8');
  assert.doesNotMatch(src, /^\s*import\s/m);
});

test('400 drills from a fresh profile: teach before test, accepts its own solution, rejects a wrong one, no leaks', () => {
  const rng = makeRng(9);
  const cards = {};
  let now = 1_800_000_000_000;
  const modes = new Set();
  for (let i = 0; i < 400; i++) {
    now += 2000;
    const p = nextPrompt(course, cards, { rng, now });
    const id = p.items[0];
    if (p.intro) { cards[id] = introduce(cards[id] || newCard(id), now); continue; }
    assert.ok(!needsIntro(cards[id]), 'teach before test');
    modes.add(p.answer.type);
    assert.equal(p.check(p.solution).correct, true, `${id} accepts its own solution`);
    const wrong = (p.solution + 1) % p.answer.options.length;
    assert.equal(p.check(wrong).correct, false, `${id} rejects a wrong answer`);
    const info = promptInfo(course, p);
    assert.deepEqual(leaksInView(info, promptView(p, info)), [], `${id}: no question answers itself`);
    cards[id] = review(cards[id], { correct: true, ms: 1500, now });
  }
  assert.deepEqual([...modes].sort(), ['choose']);
  assert.ok(ITEMS.every((it) => cards[it.id]), 'every item comes up over 400 drills');
});
