import React from 'react';
import { OC_LOGO_GEOMETRY } from '../utils/logoGeometry';

interface OCLogoProps {
  variant: 'hero' | 'nav';
  className?: string;
}

/**
 * Single source of truth for the opcydu "OC" monogram mark.
 * Used identically in both the hero centerpiece and the top navigation bar
 * with normalized pathLength="100" so the draw animation never truncates the C arc.
 */
export const OCLogo: React.FC<OCLogoProps> = ({ variant, className }) => {
  const g = OC_LOGO_GEOMETRY;
  const isHero = variant === 'hero';

  return (
    <svg
      className={className}
      viewBox={g.viewBox}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      data-testid={`oc-logo-${variant}`}
    >
      <circle
        className={isHero ? 'oc-o' : 'oc-nav-o'}
        cx={g.oCx}
        cy={g.cy}
        r={g.radius}
        strokeWidth={g.strokeWidth}
        pathLength={isHero ? 100 : undefined}
      />
      <path
        className={isHero ? 'oc-c' : 'oc-nav-c'}
        d={g.cPath}
        strokeWidth={g.strokeWidth}
        pathLength={isHero ? 100 : undefined}
      />
    </svg>
  );
};
