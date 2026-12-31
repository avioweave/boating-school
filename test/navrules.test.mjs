// Unit tests for the navrules course (packs/boating/courses/navrules):
// facts, the drill contract (teach before test, accepts its own solution,
// rejects a wrong one) and the "no question answers itself" rule.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import course, { ITEMS } from '../packs/boating/courses/navrules/index.js';
import { makeRng, nextPrompt } from '../src/drill.js';
import { newCard, review, introduce, needsIntro } from '../src/scheduler.js';
import { promptInfo, promptView, leaksInView } from './leak-rule.mjs';

const by = (id) => course.itemById(id);

test('facts: give-way/stand-on duties (33 CFR 83.16, 83.17)', () => {
  assert.match(by('giveway').fact, /early and substantial action/);
  assert.match(by('standon').fact, /course and speed/);
});

test('facts: meeting, crossing, overtaking (33 CFR 83.13-15)', () => {
  assert.match(by('headon').fact, /starboard.*port-to-port|port side of the other/i);
  assert.match(by('crossing').fact, /starboard side/);
  assert.match(by('overtaking').fact, /always the give-way vessel/);
});

test('facts: sound signals (33 CFR 83.34)', () => {
  assert.match(by('blast1').fact, /port side/);
  assert.match(by('blast2').fact, /starboard side/);
  assert.match(by('blast3').fact, /astern propulsion/);
  assert.match(by('overtake1').fact, /overtake you on your starboard side/);
  assert.match(by('overtake2').fact, /overtake you on your port side/);
  assert.match(by('danger5').fact, /danger signal/);
});

test('facts: fog signals in restricted visibility (33 CFR 83.35)', () => {
  assert.match(by('fog-making-way').fact, /One prolonged blast/);
  assert.match(by('fog-stopped').fact, /Two prolonged blasts/);
  assert.match(by('fog-sailing').fact, /one prolonged blast followed by two short/i);
});

test('facts: lights (33 CFR 83.25, 83.30) and duties (83.05, 83.09, 83.19)', () => {
  assert.match(by('sailing-lights').fact, /Sidelights and a sternlight/);
  assert.match(by('sailing-lights').fact, /never a masthead light/);
  assert.match(by('anchor-light').fact, /all-round white light/);
  assert.match(by('lookout').fact, /lookout|sight and hearing/);
  assert.match(by('narrow-channel').fact, /starboard side/);
  assert.match(by('restricted-vis').fact, /safe speed/);
});

test('the course module: required fields, unique item ids, an intro and grid label for every item', () => {
  assert.equal(course.id, 'navrules');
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
  const src = readFileSync(new URL('../packs/boating/courses/navrules/index.js', import.meta.url), 'utf8');
  assert.doesNotMatch(src, /^\s*import\s/m);
});

test('400 drills from a fresh profile: teach before test, accepts its own solution, rejects a wrong one, no leaks', () => {
  const rng = makeRng(5);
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
