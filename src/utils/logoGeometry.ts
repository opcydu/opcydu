export interface OCLogoGeometry {
  viewBox: string;
  width: number;
  height: number;
  strokeWidth: number;
  radius: number;
  cy: number;
  oCx: number;
  cCx: number;
  cStart: { x: number; y: number };
  cEnd: { x: number; y: number };
  cPath: string;
  cArcDegrees: number;
  cArcLength: number;
  outerGap: number;
  visualCenterX: number;
}

const round3 = (n: number): number => Math.round(n * 1000) / 1000;

/**
 * Computes exact symmetric geometry for the geometric "OC" monogram mark.
 * Both letters share identical radius, vertical centerline, and stroke weight,
 * while keeping a balanced optical gap and a symmetric right-facing C opening.
 */
export function computeOCLogoGeometry(openHalfAngleDeg = 46): OCLogoGeometry {
  const width = 220;
  const height = 120;
  const cy = height / 2;
  const radius = 39;
  const strokeWidth = 14;
  const oCx = 66;
  const cCx = 166;

  const alpha = (openHalfAngleDeg * Math.PI) / 180;
  const dx = radius * Math.cos(alpha);
  const dy = radius * Math.sin(alpha);

  const cStart = { x: round3(cCx + dx), y: round3(cy - dy) };
  const cEnd = { x: round3(cCx + dx), y: round3(cy + dy) };
  const cPath = `M ${cStart.x} ${cStart.y} A ${radius} ${radius} 0 1 0 ${cEnd.x} ${cEnd.y}`;

  const cArcDegrees = 360 - 2 * openHalfAngleDeg;
  const cArcLength = round3((cArcDegrees / 360) * 2 * Math.PI * radius);

  const halfStroke = strokeWidth / 2;
  const oLeftOuter = oCx - radius - halfStroke;
  const oRightOuter = oCx + radius + halfStroke;
  const cLeftOuter = cCx - radius - halfStroke;
  const cRightOuter = cEnd.x + halfStroke;

  const outerGap = round3(cLeftOuter - oRightOuter);
  const visualCenterX = round3((oLeftOuter + cRightOuter) / 2);

  return {
    viewBox: `0 0 ${width} ${height}`,
    width,
    height,
    strokeWidth,
    radius,
    cy,
    oCx,
    cCx,
    cStart,
    cEnd,
    cPath,
    cArcDegrees,
    cArcLength,
    outerGap,
    visualCenterX,
  };
}

export const OC_LOGO_GEOMETRY = computeOCLogoGeometry(46);
