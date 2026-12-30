import { useEffect, useRef } from "react";
import styles from "./DotGrid.module.scss";

const SPACING = 26;
const DASH_LEN = 12;
const DASH_THICK = 2;
const INFLUENCE = 190;
const BASE_ALPHA = 0.14;
const PEAK_ALPHA = 0.95;

type Dash = {
  x: number;
  y: number;
  angle: number;
  alpha: number;
  scale: number;
};

export const DotGrid = () => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let dashes: Dash[] = [];
    let width = 0;
    let height = 0;
    let raf = 0;
    let running = true;

    // Pointer lives in canvas space. Starts far away so the field rests.
    const pointer = { x: -9999, y: -9999, active: false };

    const brand = getComputedStyle(document.documentElement)
      .getPropertyValue("--brand")
      .trim();

    const layout = () => {
      const rect = wrap.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      if (width === 0 || height === 0) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const cols = Math.max(1, Math.floor(width / SPACING));
      const rows = Math.max(1, Math.floor(height / SPACING));
      const offsetX = (width - (cols - 1) * SPACING) / 2;
      const offsetY = (height - (rows - 1) * SPACING) / 2;

      dashes = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          dashes.push({
            x: offsetX + c * SPACING,
            y: offsetY + r * SPACING,
            angle: 0,
            alpha: BASE_ALPHA,
            scale: 1,
          });
        }
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (const d of dashes) {
        const dx = pointer.x - d.x;
        const dy = pointer.y - d.y;
        const dist = Math.hypot(dx, dy);

        let targetAngle = 0;
        let targetAlpha = BASE_ALPHA;
        let targetScale = 1;

        if (pointer.active && dist < INFLUENCE) {
          // 1 at the cursor, 0 at the edge of its influence, eased.
          const t = 1 - dist / INFLUENCE;
          const eased = t * t;
          targetAngle = Math.atan2(dy, dx);
          targetAlpha = BASE_ALPHA + (PEAK_ALPHA - BASE_ALPHA) * eased;
          targetScale = 1 + eased * 0.75;
        }

        // Rotate the short way round so dashes never spin through a full turn.
        let delta = targetAngle - d.angle;
        while (delta > Math.PI) delta -= Math.PI * 2;
        while (delta < -Math.PI) delta += Math.PI * 2;

        d.angle += delta * 0.18;
        d.alpha += (targetAlpha - d.alpha) * 0.12;
        d.scale += (targetScale - d.scale) * 0.12;

        const half = (DASH_LEN * d.scale) / 2;
        const cos = Math.cos(d.angle);
        const sin = Math.sin(d.angle);

        ctx.globalAlpha = d.alpha;
        ctx.strokeStyle = brand || "rgb(0, 150, 255)";
        ctx.lineWidth = DASH_THICK;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(d.x - cos * half, d.y - sin * half);
        ctx.lineTo(d.x + cos * half, d.y + sin * half);
        ctx.stroke();
      }

      ctx.globalAlpha = 1;
    };

    const tick = () => {
      if (!running) return;
      draw();
      raf = requestAnimationFrame(tick);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onVisibility = () => {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(raf);
      } else if (!running) {
        running = true;
        raf = requestAnimationFrame(tick);
      }
    };

    layout();

    if (reduced) {
      draw();
    } else {
      raf = requestAnimationFrame(tick);
      // Listen on the window so the field reacts while the cursor is over
      // the copy sitting on top of it.
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      document.addEventListener("pointerleave", onPointerLeave);
      document.addEventListener("visibilitychange", onVisibility);
    }

    const ro = new ResizeObserver(() => {
      layout();
      if (reduced) draw();
    });
    ro.observe(wrap);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <div ref={wrapRef} className={styles.dotGrid} aria-hidden="true">
      <canvas ref={canvasRef} className={styles.canvas} />
    </div>
  );
};
