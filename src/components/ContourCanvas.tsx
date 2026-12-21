import React, { useEffect, useRef } from 'react';

export const ContourCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const root = document.documentElement;
    if (!canvas || !canvas.getContext || !window.requestAnimationFrame) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let viewW = 0;
    let viewH = 0;
    let cols = 0;
    let rows = 0;
    let stepX = 0;
    let stepY = 0;
    let baseField: Float32Array | null = null;
    let field: Float32Array | null = null;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let targetStrength = 0;
    let currentStrength = 0;
    let raf = 0;
    let resizeRaf = 0;
    let lastDraw = 0;
    const maxFrameGap = 1000 / 24;
    let gridW = 0;
    let gridH = 0;
    let mobilePhase = 0;
    let lastAmbientTime = 0;
    let ambientActive = false;
    const mobileMq = window.matchMedia?.('(hover: none) and (pointer: coarse)');
    const reduceMq = window.matchMedia?.('(prefers-reduced-motion: reduce)');

    function shouldAnimateAmbient(): boolean {
      return Boolean(mobileMq?.matches) && !reduceMq?.matches && !document.hidden;
    }

    function baseValue(nx: number, ny: number, phase = 0): number {
      const x = nx * 6.0;
      const y = ny * 3.35;
      const u = x + 0.19 * Math.sin(y * 2.8 + phase) + 0.07 * Math.sin(y * 7.1 + x * 1.8 - phase * 0.6);
      const v = y + 0.17 * Math.sin(x * 2.1 - phase * 0.8) + 0.06 * Math.cos(x * 6.1 - y * 1.7 + phase * 0.5);
      return (
        0.7 * Math.sin(u * 2.15 + 0.66 * Math.sin(v * 1.55)) +
        0.57 * Math.cos(v * 2.75 - 0.43 * Math.sin(u * 1.75)) +
        0.25 * Math.sin((u + v) * 3.0) +
        0.12 * Math.cos((u - v) * 4.4)
      );
    }

    function buildField(phase = 0) {
      if (!baseField || baseField.length !== (cols + 1) * (rows + 1)) {
        baseField = new Float32Array((cols + 1) * (rows + 1));
        field = new Float32Array(baseField.length);
      }
      for (let y = 0; y <= rows; y++) {
        const ny = y / rows;
        for (let x = 0; x <= cols; x++) {
          baseField[y * (cols + 1) + x] = baseValue(x / cols, ny, phase);
        }
      }
      field!.set(baseField);
    }

    function drawContours() {
      if (!baseField || !field || !ctx) return;
      const active = currentStrength > 0.005;
      if (active) {
        const radius = ambientActive ? Math.max(viewW, viewH) * 0.42 : 245;
        const radius2 = radius * radius;
        const rippleScale = (ambientActive ? 0.3 : 0.34) * currentStrength;
        const centerScale = (ambientActive ? 0.18 : 0.22) * currentStrength;
        for (let gy = 0; gy < gridH; gy++) {
          const py = gy * stepY - currentY;
          for (let gx = 0; gx < gridW; gx++) {
            const px = gx * stepX - currentX;
            const d2 = px * px + py * py;
            const index = gy * gridW + gx;
            if (d2 > radius2 * 4) {
              field[index] = baseField[index];
              continue;
            }
            const dist = Math.sqrt(d2);
            const envelope = Math.exp(-dist / (ambientActive ? 210 : 185));
            const rings = Math.sin(dist * 0.047 - (ambientActive ? mobilePhase * 1.4 : 0)) * envelope;
            const centralLift = Math.exp(-d2 / (2 * 92 * 92));
            field[index] = baseField[index] + rings * rippleScale + centralLift * centerScale;
          }
        }
      } else {
        field.set(baseField);
      }

      ctx.clearRect(0, 0, viewW, viewH);
      ctx.lineWidth = 0.85;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      const light = root.dataset.theme === 'light';
      ctx.lineWidth = light ? 1.05 : 0.85;
      const levelCount = 16;
      const minLevel = -1.24;
      const levelStep = 2.48 / (levelCount - 1);

      for (let li = 0; li < levelCount; li++) {
        const level = minLevel + li * levelStep;
        const strongLine = li % 4 === 0;
        ctx.strokeStyle = light
          ? strongLine
            ? 'rgba(62, 70, 86, 0.34)'
            : 'rgba(82, 92, 110, 0.21)'
          : strongLine
          ? 'rgba(79, 139, 169, 0.28)'
          : 'rgba(79, 139, 169, 0.17)';
        ctx.beginPath();

        for (let y = 0; y < rows; y++) {
          const y0 = y * stepY;
          const y1 = y0 + stepY;
          const row0 = y * gridW;
          const row1 = (y + 1) * gridW;

          for (let x = 0; x < cols; x++) {
            const x0 = x * stepX;
            const x1 = x0 + stepX;
            const a = field[row0 + x];
            const b = field[row0 + x + 1];
            const c = field[row1 + x + 1];
            const d = field[row1 + x];

            let crossings = 0;
            let sx1 = 0,
              sy1 = 0,
              sx2 = 0,
              sy2 = 0,
              sx3 = 0,
              sy3 = 0,
              sx4 = 0,
              sy4 = 0;
            let t = 0;

            if (a < level !== b < level) {
              t = (level - a) / (b - a);
              if (crossings === 0) {
                sx1 = x0 + stepX * t;
                sy1 = y0;
              } else if (crossings === 1) {
                sx2 = x0 + stepX * t;
                sy2 = y0;
              } else if (crossings === 2) {
                sx3 = x0 + stepX * t;
                sy3 = y0;
              } else {
                sx4 = x0 + stepX * t;
                sy4 = y0;
              }
              crossings++;
            }
            if (b < level !== c < level) {
              t = (level - b) / (c - b);
              if (crossings === 0) {
                sx1 = x1;
                sy1 = y0 + stepY * t;
              } else if (crossings === 1) {
                sx2 = x1;
                sy2 = y0 + stepY * t;
              } else if (crossings === 2) {
                sx3 = x1;
                sy3 = y0 + stepY * t;
              } else {
                sx4 = x1;
                sy4 = y0 + stepY * t;
              }
              crossings++;
            }
            if (c < level !== d < level) {
              t = (level - c) / (d - c);
              if (crossings === 0) {
                sx1 = x1 - stepX * t;
                sy1 = y1;
              } else if (crossings === 1) {
                sx2 = x1 - stepX * t;
                sy2 = y1;
              } else if (crossings === 2) {
                sx3 = x1 - stepX * t;
                sy3 = y1;
              } else {
                sx4 = x1 - stepX * t;
                sy4 = y1;
              }
              crossings++;
            }
            if (d < level !== a < level) {
              t = (level - d) / (a - d);
              if (crossings === 0) {
                sx1 = x0;
                sy1 = y1 - stepY * t;
              } else if (crossings === 1) {
                sx2 = x0;
                sy2 = y1 - stepY * t;
              } else if (crossings === 2) {
                sx3 = x0;
                sy3 = y1 - stepY * t;
              } else {
                sx4 = x0;
                sy4 = y1 - stepY * t;
              }
              crossings++;
            }

            if (crossings === 2) {
              ctx.moveTo(sx1, sy1);
              ctx.lineTo(sx2, sy2);
            } else if (crossings === 4) {
              const centerHigh = (a + b + c + d) * 0.25 >= level;
              ctx.moveTo(sx1, sy1);
              ctx.lineTo(centerHigh ? sx2 : sx4, centerHigh ? sy2 : sy4);
              ctx.moveTo(centerHigh ? sx3 : sx2, centerHigh ? sy3 : sy2);
              ctx.lineTo(centerHigh ? sx4 : sx3, centerHigh ? sy4 : sy3);
            }
          }
        }
        ctx.stroke();
      }
    }

    function resizeCanvas() {
      if (!canvas || !ctx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1);
      viewW = Math.max(1, window.innerWidth);
      viewH = Math.max(1, window.innerHeight);
      const cap = Math.min(1, 1000 / viewW, 680 / viewH);
      const scale = Math.min(dpr, cap);
      canvas.width = Math.max(1, Math.round(viewW * scale));
      canvas.height = Math.max(1, Math.round(viewH * scale));
      ctx.setTransform(canvas.width / viewW, 0, 0, canvas.height / viewH, 0, 0);

      cols = Math.max(54, Math.min(124, Math.round(canvas.width / 8.1)));
      rows = Math.max(34, Math.min(78, Math.round(canvas.height / 8.1)));
      stepX = viewW / cols;
      stepY = viewH / rows;
      gridW = cols + 1;
      gridH = rows + 1;

      targetX = Math.min(targetX || viewW * 0.5, viewW);
      targetY = Math.min(targetY || viewH * 0.5, viewH);
      currentX = targetX;
      currentY = targetY;
      buildField(ambientActive ? mobilePhase : 0);
      drawContours();
    }

    function animate(now: number) {
      raf = 0;
      const frameGap = ambientActive ? 1000 / 20 : maxFrameGap;
      if (now - lastDraw < frameGap) {
        raf = requestAnimationFrame(animate);
        return;
      }
      lastDraw = now;

      if (ambientActive) {
        const dt = lastAmbientTime ? Math.min((now - lastAmbientTime) / 1000, 0.1) : 0.05;
        lastAmbientTime = now;
        // Slow, hypnotic autonomous contour drift strictly on mobile
        mobilePhase += dt * 0.36;
        targetX = viewW * (0.5 + 0.34 * Math.sin(mobilePhase * 0.85));
        targetY = viewH * (0.5 + 0.28 * Math.sin(mobilePhase * 1.32 + 0.8));
        targetStrength = 0.72 + 0.22 * Math.sin(mobilePhase * 1.05);
        buildField(mobilePhase);
      }

      currentX += (targetX - currentX) * 0.16;
      currentY += (targetY - currentY) * 0.16;
      currentStrength += (targetStrength - currentStrength) * 0.133;
      drawContours();

      const moving =
        ambientActive ||
        Math.abs(targetX - currentX) > 0.65 ||
        Math.abs(targetY - currentY) > 0.65 ||
        Math.abs(targetStrength - currentStrength) > 0.012;
      if (moving) raf = requestAnimationFrame(animate);
    }

    function requestDraw() {
      if (!raf) raf = requestAnimationFrame(animate);
    }

    function syncAmbientMode() {
      const next = shouldAnimateAmbient();
      if (next === ambientActive) return;
      ambientActive = next;
      lastAmbientTime = 0;
      if (ambientActive) {
        requestDraw();
      } else {
        targetStrength = 0;
        buildField(0);
        requestDraw();
      }
    }

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch' || ambientActive) return;
      targetX = e.clientX;
      targetY = e.clientY;
      targetStrength = 1;
      requestDraw();
    };
    const onPointerLeave = (e: PointerEvent) => {
      if (e.pointerType === 'touch' || ambientActive) return;
      targetStrength = 0;
      requestDraw();
    };
    const onBlur = () => {
      if (ambientActive) return;
      targetStrength = 0;
      requestDraw();
    };
    const onResize = () => {
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => {
        resizeRaf = 0;
        resizeCanvas();
        syncAmbientMode();
      });
    };

    document.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave, { passive: true });
    window.addEventListener('blur', onBlur);
    window.addEventListener('resize', onResize, { passive: true });
    document.addEventListener('visibilitychange', syncAmbientMode);
    mobileMq?.addEventListener?.('change', syncAmbientMode);
    reduceMq?.addEventListener?.('change', syncAmbientMode);

    let spotRaf = 0;
    let spotX = -9999;
    let spotY = -9999;
    const onMouseSpot = (e: MouseEvent) => {
      spotX = e.clientX;
      spotY = e.clientY;
      if (spotRaf) return;
      spotRaf = requestAnimationFrame(() => {
        root.style.setProperty('--mx', `${spotX}px`);
        root.style.setProperty('--my', `${spotY}px`);
        spotRaf = 0;
      });
    };
    const onMouseLeaveSpot = () => {
      root.style.setProperty('--mx', '-9999px');
      root.style.setProperty('--my', '-9999px');
    };
    document.addEventListener('mousemove', onMouseSpot, { passive: true });
    document.addEventListener('mouseleave', onMouseLeaveSpot);

    resizeCanvas();
    syncAmbientMode();

    const themeObserver =
      typeof MutationObserver !== 'undefined'
        ? new MutationObserver(() => drawContours())
        : null;
    themeObserver?.observe(root, { attributes: true, attributeFilter: ['data-theme'] });

    return () => {
      if (raf) cancelAnimationFrame(raf);
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
      if (spotRaf) cancelAnimationFrame(spotRaf);
      document.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('blur', onBlur);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', syncAmbientMode);
      mobileMq?.removeEventListener?.('change', syncAmbientMode);
      reduceMq?.removeEventListener?.('change', syncAmbientMode);
      document.removeEventListener('mousemove', onMouseSpot);
      document.removeEventListener('mouseleave', onMouseLeaveSpot);
      themeObserver?.disconnect();
    };
  }, []);

  return <canvas className="contour-canvas" ref={canvasRef} aria-hidden="true" />;
};
