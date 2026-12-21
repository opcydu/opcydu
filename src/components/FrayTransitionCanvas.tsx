import React, { useImperativeHandle, useRef, forwardRef } from 'react';
import {
  WAVE_GRID_STEP,
  computeEchoWaveY,
  computeWakeDotStrength,
  computeWaveCrestY,
} from '../utils/frayEffect';

export interface FrayRenderParams {
  /** Viewport Y position of the sweeping topographic wave crest in CSS px */
  edgeY: number;
  /** Scroll direction: 1 = scrolling down, -1 = scrolling up */
  dir: 1 | -1;
  /** Overall visibility envelope [0..1] */
  intensity: number;
  /** Signed spring-damped arch bow magnitude in CSS px */
  bow: number;
  /** Unused legacy option retained for interface compatibility */
  cornerRadius?: number;
}

export interface FrayTransitionHandle {
  render: (params: FrayRenderParams) => void;
  clear: () => void;
}

/**
 * Fullscreen pointer-events-none canvas that renders opcydu's original
 * topographic silk wave + twinkling indigo/violet dot matrix during slow
 * section transitions — cohesive with the site's ContourCanvas & OC palette.
 */
export const FrayTransitionCanvas = forwardRef<FrayTransitionHandle>(
  function FrayTransitionCanvas(_props, ref) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const activeRef = useRef(false);

    useImperativeHandle(ref, () => ({
      clear() {
        const canvas = canvasRef.current;
        if (!canvas || !activeRef.current) return;
        const ctx = canvas.getContext('2d');
        ctx?.clearRect(0, 0, canvas.width, canvas.height);
        activeRef.current = false;
      },

      render({ edgeY, dir, intensity, bow }) {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        if (intensity <= 0.004) {
          if (activeRef.current) {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            activeRef.current = false;
          }
          return;
        }

        const w = window.innerWidth;
        const h = window.innerHeight;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const pw = Math.round(w * dpr);
        const ph = Math.round(h * dpr);

        if (canvas.width !== pw || canvas.height !== ph) {
          canvas.width = pw;
          canvas.height = ph;
        }

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);
        activeRef.current = true;

        const isLight = document.documentElement.dataset.theme === 'light';
        const now = performance.now();
        const trailDir: 1 | -1 = dir === 1 ? -1 : 1;
        const phaseRad = now * 0.0018 * dir;
        const ampScale = 0.65 + intensity * 0.65;
        const wakeDepth = 150 + 110 * intensity;
        const stepX = 24;

        // Sample the primary organic contour crest once across width
        const crestPts: Array<{ x: number; y: number }> = [];
        for (let x = 0; x <= w + stepX; x += stepX) {
          const cx = Math.min(x, w);
          crestPts.push({
            x: cx,
            y: computeWaveCrestY(cx, w, edgeY, bow, phaseRad, ampScale),
          });
        }

        // 1) Soft atmospheric indigo→violet ribbon wash trailing the crest
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(crestPts[0].x, crestPts[0].y);
        for (let i = 1; i < crestPts.length; i++) {
          ctx.lineTo(crestPts[i].x, crestPts[i].y);
        }
        ctx.lineTo(w, edgeY + trailDir * wakeDepth);
        ctx.lineTo(0, edgeY + trailDir * wakeDepth);
        ctx.closePath();

        const washGrad = ctx.createLinearGradient(0, edgeY, 0, edgeY + trailDir * wakeDepth);
        if (isLight) {
          washGrad.addColorStop(0, `rgba(91, 140, 255, ${(0.16 * intensity).toFixed(3)})`);
          washGrad.addColorStop(0.45, `rgba(167, 139, 250, ${(0.09 * intensity).toFixed(3)})`);
          washGrad.addColorStop(1, 'rgba(167, 139, 250, 0)');
        } else {
          washGrad.addColorStop(0, `rgba(91, 140, 255, ${(0.19 * intensity).toFixed(3)})`);
          washGrad.addColorStop(0.4, `rgba(167, 139, 250, ${(0.1 * intensity).toFixed(3)})`);
          washGrad.addColorStop(1, 'rgba(7, 8, 11, 0)');
        }
        ctx.fillStyle = washGrad;
        ctx.fill();
        ctx.restore();

        // 2) Subtle secondary echo contour (echoes opcydu's topographic background lines)
        ctx.save();
        ctx.beginPath();
        for (let x = 0; x <= w + stepX; x += stepX) {
          const cx = Math.min(x, w);
          const ey = computeEchoWaveY(cx, w, edgeY, bow, phaseRad, trailDir);
          if (x === 0) ctx.moveTo(cx, ey);
          else ctx.lineTo(cx, ey);
        }
        const echoGrad = ctx.createLinearGradient(0, edgeY, w, edgeY);
        echoGrad.addColorStop(0, 'rgba(91, 140, 255, 0)');
        echoGrad.addColorStop(0.25, `rgba(167, 139, 250, ${(0.24 * intensity).toFixed(3)})`);
        echoGrad.addColorStop(0.75, `rgba(91, 140, 255, ${(0.22 * intensity).toFixed(3)})`);
        echoGrad.addColorStop(1, 'rgba(91, 140, 255, 0)');
        ctx.strokeStyle = echoGrad;
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.restore();

        // 3) Luminous primary topographic silk wave line matching O (#5B8CFF) → C (#A78BFA)
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(crestPts[0].x, crestPts[0].y);
        for (let i = 1; i < crestPts.length; i++) {
          ctx.lineTo(crestPts[i].x, crestPts[i].y);
        }
        const lineGrad = ctx.createLinearGradient(0, edgeY, w, edgeY);
        lineGrad.addColorStop(0, 'rgba(91, 140, 255, 0)');
        lineGrad.addColorStop(0.18, `rgba(91, 140, 255, ${(0.64 * intensity).toFixed(3)})`);
        lineGrad.addColorStop(0.5, `rgba(139, 138, 252, ${(0.82 * intensity).toFixed(3)})`);
        lineGrad.addColorStop(0.82, `rgba(167, 139, 250, ${(0.62 * intensity).toFixed(3)})`);
        lineGrad.addColorStop(1, 'rgba(167, 139, 250, 0)');
        ctx.strokeStyle = lineGrad;
        ctx.lineWidth = 1.6;
        ctx.stroke();
        ctx.restore();

        // 4) Original staggered diamond/dot halftone shimmer rising in the wave's wake
        // (inspired by opcydu's own dotted background grid — completely distinct from vertical pixel bars)
        const cols = Math.ceil(w / WAVE_GRID_STEP);
        const minRow = Math.max(
          0,
          Math.floor(Math.min(edgeY - 120, edgeY + trailDir * wakeDepth) / WAVE_GRID_STEP)
        );
        const maxRow = Math.min(
          Math.ceil(h / WAVE_GRID_STEP),
          Math.ceil(Math.max(edgeY + 120, edgeY + trailDir * wakeDepth) / WAVE_GRID_STEP)
        );

        for (let row = minRow; row <= maxRow; row++) {
          const staggerX = (row % 2) * (WAVE_GRID_STEP * 0.5);
          const y = row * WAVE_GRID_STEP;

          for (let col = 0; col < cols; col++) {
            const x = col * WAVE_GRID_STEP + staggerX;
            if (x > w) continue;

            const crestY = computeWaveCrestY(x, w, edgeY, bow, phaseRad, ampScale);
            const signedTrailDist = trailDir * (y - crestY);
            const strength = computeWakeDotStrength(signedTrailDist, wakeDepth, col, row, now);
            if (strength <= 0.04) continue;

            const alpha = strength * intensity * (isLight ? 0.56 : 0.72);
            if (alpha <= 0.02) continue;

            // Blend seamlessly between #5B8CFF (O) on left/base and #A78BFA (C) on right/tail
            const u = x / Math.max(w, 1);
            const tailT = Math.min(1, Math.max(0, signedTrailDist / wakeDepth));
            const mix = Math.min(1, u * 0.55 + tailT * 0.55);
            const rr = Math.round(91 + (167 - 91) * mix);
            const gg = Math.round(140 + (139 - 140) * mix);
            const bb = Math.round(255 + (250 - 255) * mix);

            const radius = 1.4 + strength * 2.5;
            ctx.fillStyle = `rgba(${rr}, ${gg}, ${bb}, ${alpha.toFixed(3)})`;

            // Draw crisp diamond micro-spark near the crest, soft square dot further into the wake
            if (strength > 0.48) {
              ctx.beginPath();
              ctx.moveTo(x, y - radius);
              ctx.lineTo(x + radius, y);
              ctx.lineTo(x, y + radius);
              ctx.lineTo(x - radius, y);
              ctx.closePath();
              ctx.fill();
            } else {
              const s = radius * 1.45;
              ctx.fillRect(x - s / 2, y - s / 2, s, s);
            }
          }
        }
      },
    }));

    return (
      <canvas
        ref={canvasRef}
        className="fray-canvas"
        data-testid="fray-canvas"
        aria-hidden="true"
      />
    );
  }
);
