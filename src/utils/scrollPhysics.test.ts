import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ANIM_SPEED_SCALE,
  computeInnerSectionScrollTarget,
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

test('ANIM_SPEED_SCALE slows animations by 1.5x', () => {
  assert.equal(ANIM_SPEED_SCALE, 1.5);
});

test('computeInnerSectionScrollTarget steps inside tall mobile sections and returns null at edges', () => {
  // Fits in viewport -> flip directly
  assert.equal(computeInnerSectionScrollTarget({ top: 0, bottom: 800 }, 1000, 800, 1), null);
  assert.equal(computeInnerSectionScrollTarget({ top: 0, bottom: 800 }, 1000, 800, -1), null);

  // Tall section overflowing below -> glide to its bottom
  assert.equal(computeInnerSectionScrollTarget({ top: 0, bottom: 1200 }, 1000, 800, 1), 1400);
  // Already at bottom of tall section -> flip to next section
  assert.equal(computeInnerSectionScrollTarget({ top: -400, bottom: 800 }, 1400, 800, 1), null);

  // Tall section overflowing above -> glide back to its top
  assert.equal(computeInnerSectionScrollTarget({ top: -400, bottom: 800 }, 1400, 800, -1), 1000);
  // Already at top of tall section -> flip to previous section
  assert.equal(computeInnerSectionScrollTarget({ top: 0, bottom: 1200 }, 1000, 800, -1), null);

  // Very tall section caps step size
  const stepDown = computeInnerSectionScrollTarget({ top: 0, bottom: 3000 }, 1000, 800, 1);
  assert.equal(stepDown, 1000 + 800 * 0.82);
});

