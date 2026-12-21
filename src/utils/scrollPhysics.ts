/**
 * Smooth, deliberately slow easing curve for cinematic section page-flipping.
 * Starts gently, glides cleanly through the middle, and settles with zero snap.
 */
export function easeInOutQuint(t: number): number {
  const x = Math.max(0, Math.min(1, t));
  return x < 0.5 ? 16 * x * x * x * x * x : 1 - Math.pow(-2 * x + 2, 5) / 2;
}

/**
 * Given the current vertical offset and section centers, finds the index of the
 * section closest to the center of the viewport.
 */
export function findClosestSectionIndex(
  sectionRects: ReadonlyArray<{ top: number; bottom: number }>,
  viewportHeight: number
): number {
  if (sectionRects.length === 0) return 0;
  const mid = viewportHeight / 2;
  let best = 0;
  let bestDist = Infinity;
  for (let i = 0; i < sectionRects.length; i++) {
    const center = (sectionRects[i].top + sectionRects[i].bottom) / 2;
    const dist = Math.abs(center - mid);
    if (dist < bestDist) {
      bestDist = dist;
      best = i;
    }
  }
  return best;
}

/**
 * Global animation slow-down factor (1.5x slower across scroll flips and motion).
 */
export const ANIM_SPEED_SCALE = 1.5;

/**
 * Clamps the next section index when stepping up (-1) or down (+1).
 */
export function computeNextSectionIndex(
  currentIndex: number,
  direction: -1 | 1,
  totalSections: number
): number | null {
  if (totalSections <= 0) return null;
  const next = currentIndex + direction;
  if (next < 0 || next >= totalSections) return null;
  return next;
}

/**
 * On compact/mobile viewports where a section can be taller than the screen,
 * returns the next scrollY inside that section before flipping to the neighbor.
 * Returns null if the viewport is already at (or within tolerance of) the edge.
 */
export function computeInnerSectionScrollTarget(
  sectionRect: { top: number; bottom: number },
  currentScrollY: number,
  viewportHeight: number,
  direction: -1 | 1,
  tolerancePx = 40
): number | null {
  const maxStep = Math.max(viewportHeight * 0.82, 320);

  if (direction === 1 && sectionRect.bottom > viewportHeight + tolerancePx) {
    const remaining = sectionRect.bottom - viewportHeight;
    return currentScrollY + Math.min(remaining, maxStep);
  }

  if (direction === -1 && sectionRect.top < -tolerancePx) {
    const remaining = Math.abs(sectionRect.top);
    return Math.max(0, currentScrollY - Math.min(remaining, maxStep));
  }

  return null;
}

