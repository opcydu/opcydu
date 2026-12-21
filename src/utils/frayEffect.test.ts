import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeEchoWaveY,
  computeFrayEnvelope,
  computeWakeDotStrength,
  computeWaveCrestY,
  stepBowSpring,
} from './frayEffect';

test('computeWaveCrestY bows organically around baseY and stays finite', () => {
  const width = 1440;
  const baseY = 450;
  const left = computeWaveCrestY(0, width, baseY, 60, 0.5);
  const mid = computeWaveCrestY(width / 2, width, baseY, 60, 0.5);
  const right = computeWaveCrestY(width, width, baseY, 60, 0.5);
  assert.ok(Number.isFinite(left) && Number.isFinite(mid) && Number.isFinite(right));
  assert.ok(mid > baseY + 25);
});

test('computeEchoWaveY stays offset on the requested trailing side', () => {
  const width = 1440;
  const baseY = 450;
  const echoUp = computeEchoWaveY(width / 2, width, baseY, 0, 0, -1);
  const echoDown = computeEchoWaveY(width / 2, width, baseY, 0, 0, 1);
  assert.ok(echoUp < baseY);
  assert.ok(echoDown > baseY);
});

test('computeWakeDotStrength is zero outside wake bounds and bounded in [0, 1]', () => {
  assert.equal(computeWakeDotStrength(-25, 220, 4, 8, 500), 0);
  assert.equal(computeWakeDotStrength(260, 220, 4, 8, 500), 0);
  for (let col = 0; col < 20; col++) {
    const val = computeWakeDotStrength(20, 220, col, 3, 500);
    assert.ok(val >= 0 && val <= 1);
  }
});

test('computeFrayEnvelope starts and ends at 0 and peaks at 0.5', () => {
  assert.equal(computeFrayEnvelope(0), 0);
  assert.ok(computeFrayEnvelope(1) < 1e-6);
  assert.ok(Math.abs(computeFrayEnvelope(0.5) - 1) < 1e-6);
});

test('stepBowSpring moves smoothly toward target without overshoot blowup', () => {
  let state = { value: 0, velocity: 0 };
  for (let i = 0; i < 45; i++) {
    state = stepBowSpring(state.value, state.velocity, 55, 1 / 60, 0.4);
  }
  assert.ok(state.value > 20 && state.value < 80);
});
