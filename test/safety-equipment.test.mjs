// Unit tests for the safety-equipment course (packs/boating/courses/safety-equipment):
// facts, the drill contract (teach before test, accepts its own solution,
// rejects a wrong one) and the "no question answers itself" rule.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import course, { ITEMS } from '../packs/boating/courses/safety-equipment/index.js';
import { makeRng, nextPrompt } from '../src/drill.js';
import { newCard, review, introduce, needsIntro } from '../src/scheduler.js';
import { promptInfo, promptView, leaksInView } from './leak-rule.mjs';

const by = (id) => course.itemById(id);

test('facts: PFDs (33 CFR 175.15)', () => {
  assert.equal(by('pfd-wearable').fact, 'One wearable PFD (life jacket) for every person on board');
  assert.deepEqual(by('pfd-throwable').range, { min: 16, max: 65, unit: 'ft' });
  assert.match(by('pfd-children').fact, /under 13/);
});

test('facts: fire extinguishers by length (46 CFR 25.30-20(a))', () => {
  assert.deepEqual(by('fire-small').range, { min: 0, max: 26, unit: 'ft' });
  assert.match(by('fire-small').fact, /One B-I/);
  assert.deepEqual(by('fire-medium').range, { min: 26, max: 40, unit: 'ft' });
  assert.match(by('fire-medium').fact, /Two B-I/);
  assert.deepEqual(by('fire-large').range, { min: 40, max: 65, unit: 'ft' });
  assert.match(by('fire-large').fact, /Three B-I/);
});

test('facts: visual distress signals (33 CFR 175.110, 175.130)', () => {
  assert.deepEqual(by('vds-16plus').range, { min: 16, max: 65, unit: 'ft' });
  assert.match(by('vds-16plus').fact, /day and night/);
  assert.deepEqual(by('vds-under16').range, { min: 0, max: 16, unit: 'ft' });
  assert.match(by('vds-under16').fact, /Night signals only/);
  assert.match(by('vds-devices').fact, /flares/);
});

test('facts: sound signals and navigation lights (33 CFR 83.33, 83.23)', () => {
  assert.deepEqual(by('sound-small').range, { min: 0, max: 12, unit: 'm' });
  assert.deepEqual(by('sound-large').range, { min: 12, max: 100, unit: 'm' });
  assert.match(by('sound-large').fact, /bell/);
  assert.deepEqual(by('lights-small').range, { min: 0, max: 12, unit: 'm' });
  assert.match(by('lights-small').fact, /all-round white/);
  assert.match(by('lights-standard').fact, /masthead light/);
});

test('facts: engine cut-off switch and boating under the influence (46 U.S.C. 4312, 33 CFR 95.020)', () => {
  assert.match(by('ecos').fact, /engine cut-off switch link/);
  assert.match(by('bui').fact, /0\.08%/);
});

test('the course module: required fields, unique item ids, an intro and grid label for every item', () => {
  assert.equal(course.id, 'safety-equipment');
  assert.ok(course.title && course.summary && course.items.length >= 10);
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
  const src = readFileSync(new URL('../packs/boating/courses/safety-equipment/index.js', import.meta.url), 'utf8');
  assert.doesNotMatch(src, /^\s*import\s/m);
});

test('scenario lengths stay inside the item\'s own real-world range', () => {
  const rng = makeRng(3);
  const cards = {};
  let now = 1_800_000_000_000;
  for (let i = 0; i < 300; i++) {
    now += 2000;
    const p = nextPrompt(course, cards, { rng, now });
    const id = p.items[0];
    if (p.intro) { cards[id] = introduce(cards[id] || newCard(id), now); continue; }
    const item = by(id);
    const m = /A boat is ([\d.]+) (feet|meters) long/.exec(p.question);
    if (m) {
      const len = Number(m[1]);
      assert.ok(len > item.range.min && len < item.range.max, `${id}: ${len} inside (${item.range.min}, ${item.range.max})`);
    }
    cards[id] = review(cards[id], { correct: true, ms: 1500, now });
  }
});

test('400 drills from a fresh profile: teach before test, accepts its own solution, rejects a wrong one, no leaks', () => {
  const rng = makeRng(7);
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
