import test from 'node:test';
import assert from 'node:assert/strict';
import { computeOCLogoGeometry, OC_LOGO_GEOMETRY } from './logoGeometry';

test('OC logo C endpoints are perfectly vertically symmetric around centerline', () => {
  const g = OC_LOGO_GEOMETRY;
  assert.equal(g.cStart.x, g.cEnd.x);
  const topDist = g.cy - g.cStart.y;
  const botDist = g.cEnd.y - g.cy;
  assert.ok(Math.abs(topDist - botDist) < 0.002, `expected symmetry, got ${topDist} vs ${botDist}`);
});

test('OC logo C endpoints lie exactly on the circle of radius r centered at (cCx, cy)', () => {
  const g = OC_LOGO_GEOMETRY;
  const rStart = Math.hypot(g.cStart.x - g.cCx, g.cStart.y - g.cy);
  const rEnd = Math.hypot(g.cEnd.x - g.cCx, g.cEnd.y - g.cy);
  assert.ok(Math.abs(rStart - g.radius) < 0.01, `start radius ${rStart} != ${g.radius}`);
  assert.ok(Math.abs(rEnd - g.radius) < 0.01, `end radius ${rEnd} != ${g.radius}`);
});

test('OC logo maintains a clean positive gap between O and C strokes', () => {
  const g = OC_LOGO_GEOMETRY;
  assert.ok(g.outerGap >= 6, `expected clean gap >= 6, got ${g.outerGap}`);
  assert.ok(Math.abs(g.visualCenterX - g.width / 2) < 1.5, `expected near-centered mark, got ${g.visualCenterX}`);
});

test('OC logo arc length matches sweep angle without truncation', () => {
  const g = computeOCLogoGeometry(45);
  assert.equal(g.cArcDegrees, 270);
  const expected = 0.75 * 2 * Math.PI * g.radius;
  assert.ok(Math.abs(g.cArcLength - expected) < 0.05);
});
