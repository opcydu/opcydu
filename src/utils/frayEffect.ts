/**
 * Pure math helpers for opcydu's signature topographic wave & halftone dot
 * section transition — matched to the brand's indigo/violet contour aesthetic.
 */

export const WAVE_GRID_STEP = 16;
export const WAVE_PULSE_MS = 210;

export function hash2D(col: number, row: number, bucket: number): number {
  const s = Math.sin(col * 127.1 + row * 311.7 + bucket * 74.7) * 43758.5453123;
  return s - Math.floor(s);
}

/**
 * Dual-harmonic organic wave crest offset (asymmetric, flowing like a contour line).
 * Unlike a rigid parabolic bar, it undulates gently across the viewport width.
 */
export function computeWaveCrestY(
  x: number,
  viewportWidth: number,
  baseY: number,
  bow: number,
  phaseRad: number,
  amplitudeScale: number = 1
): number {
  const u = Math.min(Math.max(x / Math.max(viewportWidth, 1), 0), 1);
  const arch = Math.sin(u * Math.PI) * bow;
  const rippleA = Math.sin(u * Math.PI * 2.4 + phaseRad) * 18 * amplitudeScale;
  const rippleB = Math.cos(u * Math.PI * 4.2 - phaseRad * 0.7) * 7 * amplitudeScale;
  return baseY + arch + rippleA + rippleB;
}

/**
 * Secondary soft echo contour slightly offset behind the primary wave crest.
 */
export function computeEchoWaveY(
  x: number,
  viewportWidth: number,
  baseY: number,
  bow: number,
  phaseRad: number,
  trailDir: 1 | -1
): number {
  const u = Math.min(Math.max(x / Math.max(viewportWidth, 1), 0), 1);
  const arch = Math.sin(u * Math.PI) * bow * 0.72;
  const ripple = Math.sin(u * Math.PI * 1.9 - phaseRad * 0.85 + 1.1) * 14;
  return baseY + trailDir * 34 + arch + ripple;
}

/**
 * Computes shimmer dot intensity [0..1] based on signed distance into the trailing
 * wake behind the sweeping topographic wave crest.
 */
export function computeWakeDotStrength(
  signedTrailDist: number,
  maxReach: number,
  col: number,
  row: number,
  nowMs: number
): number {
  if (signedTrailDist < -10 || signedTrailDist > maxReach) return 0;
  const distNorm =
    signedTrailDist < 0
      ? Math.abs(signedTrailDist) / 10
      : signedTrailDist / Math.max(maxReach, 1);
  const falloff = Math.pow(Math.max(0, 1 - distNorm), 1.65);

  const cellPhase = hash2D(col, row, 0) * WAVE_PULSE_MS;
  const bucket = Math.floor((nowMs + cellPhase) / WAVE_PULSE_MS);
  const sparkle = hash2D(col, row, bucket);
  if (sparkle < 0.28) return 0;

  const twinkle = 0.35 + 0.65 * Math.pow((sparkle - 0.28) / 0.72, 1.2);
  return Math.min(1, falloff * twinkle);
}

/**
 * Smooth bell envelope that swells softly through mid-transition and fades cleanly to 0.
 */
export function computeFrayEnvelope(progress: number): number {
  const p = Math.min(Math.max(progress, 0), 1);
  return Math.pow(Math.sin(p * Math.PI), 0.78);
}

/**
 * Single-step damped spring update for organic wave arch driven by scroll speed.
 */
export function stepBowSpring(
  current: number,
  velocity: number,
  target: number,
  dtSec: number,
  speedNorm: number
): { value: number; velocity: number } {
  const stiffness = 140;
  const damping = 2 * (1 - 0.55 * Math.min(Math.abs(speedNorm), 1)) * Math.sqrt(stiffness);
  const dt = Math.min(Math.max(dtSec, 0), 1 / 20);
  const nextVel = velocity + ((target - current) * stiffness - velocity * damping) * dt;
  const nextVal = current + nextVel * dt;
  return { value: nextVal, velocity: nextVel };
}
