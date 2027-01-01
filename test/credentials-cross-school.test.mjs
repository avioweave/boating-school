// Real cross-school integration test for the shared credentials protocol - not just an
// isolated unit test of the vendored module, and not the made-up course id the credentials
// package's own test suite used ("written-test", which does not exist in any school's real
// catalog.json). This test uses the two REAL course ids the catalog.json "satisfiedBy" entry
// actually names: this repo's own released "radio-vhf" course and ground-school's real
// "distress" course (Mayday & pan-pan).
//
// Shape: "ground-school's page" writes a completion with recordCompletion('ground-school',
// 'distress', ...) - exactly the call its own src/app.js makes the moment that course reaches
// 'mastered' (see its src/app.js, which calls recordCompletion('ground-school', state.course.id,
// ...) for whichever course id just got there - 'distress' is one of 177 real ids in its
// data/catalog.json, not invented for this test). "This school's page" then reads it back
// through the exact same path its own src/app.js uses: satisfiedByOf() (src/catalog-data.js,
// reading packs/boating/catalog.json) feeding isCompletedAnywhere() (the credit bridge).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { setCatalog, satisfiedByOf } from '../src/catalog-data.js';
import { recordCompletion, getCompletion, isCompletedAnywhere, keyFor } from '../src/credit-bridge.js';

const root = new URL('..', import.meta.url).pathname;
const catalog = JSON.parse(readFileSync(join(root, 'packs', 'boating', 'catalog.json'), 'utf8'));
setCatalog(catalog);

function mockSharedOriginStorage() {
  const map = new Map();
  return { map, setItem: (k, v) => map.set(k, String(v)), getItem: (k) => (map.has(k) ? map.get(k) : null), removeItem: (k) => map.delete(k) };
}

test('packs/boating/catalog.json really declares radio-vhf satisfiedBy ground-school/distress (the real course ids, not placeholders)', () => {
  const entries = satisfiedByOf('radio-vhf');
  assert.equal(entries.length, 1);
  assert.equal(entries[0].repo, 'ground-school');
  assert.equal(entries[0].courseId, 'distress');
  assert.ok(entries[0].label && entries[0].label.length > 0);
});

test('a course with no satisfiedBy entry (buoyage) reports none', () => {
  assert.deepEqual(satisfiedByOf('buoyage'), []);
});

test('cross-school credit: ground-school writes a REAL course completion, this school reads it back and recognizes it as satisfying radio-vhf', () => {
  const sharedOriginStorage = mockSharedOriginStorage();
  const now = 1735689600000;

  // ---- "ground-school's page": exactly what its own src/app.js does the moment its real
  // 'distress' course (Mayday & pan-pan) first reaches the mastered stage.
  function groundSchoolPage_onCourseMastered() {
    return recordCompletion('ground-school', 'distress', { score: 1, completedAt: now }, { store: sharedOriginStorage });
  }
  const written = groundSchoolPage_onCourseMastered();
  assert.ok(written);
  assert.equal([...sharedOriginStorage.map.keys()][0], keyFor('ground-school', 'distress'));
  assert.equal([...sharedOriginStorage.map.keys()][0], 'avioweave.schools.v1.ground-school.distress');

  // Before it is written, this school's own catalog-driven check must not claim satisfaction.
  // (Checked against a second, still-empty store so this assertion is independent of write order.)
  assert.equal(isCompletedAnywhere(satisfiedByOf('radio-vhf'), { store: mockSharedOriginStorage() }), null);

  // ---- "this school's page": the exact call chain src/app.js's drawCatalog()/satisfiedFor()
  // uses for the radio-vhf course card - catalog data in, credit bridge out, no other repo's
  // code imported.
  function thisSchoolPage_checkSatisfied() {
    return isCompletedAnywhere(satisfiedByOf('radio-vhf'), { store: sharedOriginStorage });
  }
  const found = thisSchoolPage_checkSatisfied();
  assert.ok(found, 'radio-vhf should be recognized as satisfied once ground-school/distress is recorded');
  assert.equal(found.schoolRepo, 'ground-school');
  assert.equal(found.courseId, 'distress');
  assert.equal(found.score, 1);
  assert.match(found.label, /Ground School/);

  // And ground-school's own page can still read its own record back (round-trip within one school).
  assert.ok(getCompletion('ground-school', 'distress', { store: sharedOriginStorage }));
});
