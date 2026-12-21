import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeNextSectionIndex,
  easeInOutQuint,
  findClosestSectionIndex,
} from './scrollPhysics';

test('easeInOutQuint is monotonic and bounded between 0 and 1', () => {
  assert.equal(easeInOutQuint(-0.5), 0);
  assert.equal(easeInOutQuint(0), 0);
  assert.equal(easeInOutQuint(0.5), 0.5);
  assert.equal(easeInOutQuint(1), 1);
  assert.equal(easeInOutQuint(1.5), 1);
  assert.ok(easeInOutQuint(0.25) < 0.25, 'start should be slow and gentle');
  assert.ok(easeInOutQuint(0.75) > 0.75, 'end should settle slowly');
});

test('findClosestSectionIndex returns section nearest viewport center', () => {
  const rects = [
    { top: -900, bottom: 0 },
    { top: 0, bottom: 900 },
    { top: 900, bottom: 1800 },
  ];
  assert.equal(findClosestSectionIndex(rects, 900), 1);
  assert.equal(findClosestSectionIndex([{ top: -200, bottom: 700 }, { top: 700, bottom: 1600 }], 900), 0);
});

test('computeNextSectionIndex clamps safely at start and end', () => {
  assert.equal(computeNextSectionIndex(0, -1, 5), null);
  assert.equal(computeNextSectionIndex(0, 1, 5), 1);
  assert.equal(computeNextSectionIndex(4, 1, 5), null);
  assert.equal(computeNextSectionIndex(4, -1, 5), 3);
});
