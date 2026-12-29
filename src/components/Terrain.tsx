import { useEffect, useRef } from "react";

export type Peak = { id: string; x: number; y: number; h: number; s: number; tone?: "saas" | "open" };

const COLS = 112;
const ROWS = 84;
const LEVELS = Array.from({ length: 17 }, (_, i) => 0.02 + i * 0.062);

function peakField(p: Peak) {
  const out = new Float32Array(COLS * ROWS);
  for (let j = 0; j < ROWS; j++) {
    for (let i = 0; i < COLS; i++) {
      const dx = (i / (COLS - 1) - p.x) * 1.1;
      const dy = j / (ROWS - 1) - p.y;
      const spread = p.s * (1 + 0.16 * Math.sin(Math.atan2(dy, dx) * 3 + p.x * 9));
      out[j * COLS + i] = p.h * Math.exp(-(dx * dx + dy * dy) / (2 * spread * spread));
    }
  }
  return out;
}

/** Trace one contour level through the grid (marching squares with linear interpolation). */
function trace(ctx: CanvasRenderingContext2D, f: Float32Array, level: number, sx: number, sy: number) {
  for (let j = 0; j < ROWS - 1; j++) {
    for (let i = 0; i < COLS - 1; i++) {
      const k = j * COLS + i;
      const a = f[k], b = f[k + 1], c = f[k + COLS + 1], d = f[k + COLS];
      const code = (a > level ? 8 : 0) | (b > level ? 4 : 0) | (c > level ? 2 : 0) | (d > level ? 1 : 0);
      if (code === 0 || code === 15) continue;
      const top = () => [(i + (level - a) / (b - a)) * sx, j * sy] as const;
      const right = () => [(i + 1) * sx, (j + (level - b) / (c - b)) * sy] as const;
      const bottom = () => [(i + (level - d) / (c - d)) * sx, (j + 1) * sy] as const;
      const left = () => [i * sx, (j + (level - a) / (d - a)) * sy] as const;
      const line = (p: readonly [number, number], q: readonly [number, number]) => {
        ctx.moveTo(p[0], p[1]);
        ctx.lineTo(q[0], q[1]);
      };
      switch (code) {
        case 1: case 14: line(left(), bottom()); break;
        case 2: case 13: line(bottom(), right()); break;
        case 3: case 12: line(left(), right()); break;
        case 4: case 11: line(top(), right()); break;
        case 6: case 9: line(top(), bottom()); break;
        case 7: case 8: line(left(), top()); break;
        case 5: line(left(), top()); line(bottom(), right()); break;
        case 10: line(left(), bottom()); line(top(), right()); break;
      }
    }
  }
}

/**
 * Contour map drawn on a canvas. It rises on first view, follows a mouse, and then comes to rest:
 * no frames are drawn while nothing changes, the canvas is off screen or reduced motion is on.
 */
export function Terrain({ peaks, active = null }: { peaks: Peak[]; active?: string | null }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const activeRef = useRef(active);
  const wakeRef = useRef<() => void>(() => {});

  useEffect(() => {
    activeRef.current = active;
    wakeRef.current();
  }, [active]);

  useEffect(() => {
    const canvas = ref.current!;
    const area = canvas.parentElement!;
    const ctx = canvas.getContext("2d")!;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const dark = window.matchMedia("(prefers-color-scheme: dark)");
    const fields = peaks.map(peakField);
    const lift = peaks.map(() => 0);
    const field = new Float32Array(COLS * ROWS);
    const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5, on: 0, target: 0 };
    let frame = 0, last = 0, clock = 0, rise = calm.matches ? 1 : 0, energy = 1, visible = false;

    const draw = () => {
      const w = canvas.width, h = canvas.height;
      if (!w || !h) return;
      const waveA = new Float32Array(COLS), waveB = new Float32Array(ROWS);
      for (let i = 0; i < COLS; i++) waveA[i] = i / (COLS - 1);
      for (let j = 0; j < ROWS; j++) waveB[j] = j / (ROWS - 1);
      for (let j = 0, k = 0; j < ROWS; j++) {
        const y = waveB[j];
        for (let i = 0; i < COLS; i++, k++) {
          const x = waveA[i];
          let v = 0.07 * Math.sin(x * 9 + y * 4 + clock) + 0.06 * Math.cos(y * 11 - x * 5 + clock * 0.8);
          for (let p = 0; p < fields.length; p++) v += fields[p][k] * (1 + lift[p] * 0.3);
          if (mouse.on > 0.01) {
            const dx = (x - mouse.x) * 1.1, dy = y - mouse.y;
            v += mouse.on * 0.24 * Math.exp(-(dx * dx + dy * dy) / 0.016);
          }
          field[k] = v;
        }
      }
      const style = getComputedStyle(canvas);
      const tones = { saas: style.outlineColor, open: style.textDecorationColor };
      const ratio = w / canvas.clientWidth;
      const sx = w / (COLS - 1), sy = h / (ROWS - 1);
      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = style.color;
      LEVELS.forEach((level, n) => {
        const shown = Math.min(1, Math.max(0, rise * (LEVELS.length + 5) - n) / 5);
        if (!shown) return;
        ctx.globalAlpha = shown;
        ctx.lineWidth = (n % 4 === 0 ? 1.8 : 0.9) * ratio;
        ctx.beginPath();
        trace(ctx, field, level, sx, sy);
        ctx.stroke();
      });
      // Tint only the lines already drawn around a highlighted summit.
      ctx.globalCompositeOperation = "source-atop";
      peaks.forEach((p, n) => {
        if (lift[n] < 0.01 || !p.tone) return;
        const r = Math.min(w, h * 1.3) * 0.3;
        const glow = ctx.createRadialGradient(p.x * w, p.y * h, r * 0.35, p.x * w, p.y * h, r);
        glow.addColorStop(0, tones[p.tone]);
        // Same colour at zero alpha: "transparent" would fade through black.
        glow.addColorStop(1, tones[p.tone].replace(/^rgb\((.+)\)$/, "rgba($1, 0)"));
        ctx.globalAlpha = lift[n];
        ctx.fillStyle = glow;
        ctx.fillRect(p.x * w - r, p.y * h - r, r * 2, r * 2);
      });
      ctx.globalAlpha = 1;
    };

    const step = (now: number) => {
      frame = 0;
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
      last = now;
      const ease = 1 - Math.exp(-dt * 7);
      let moving = energy > 0.02 || rise < 1;
      clock += dt * 0.42 * energy;
      energy *= Math.exp(-dt * 0.55);
      rise = Math.min(1, rise + dt / 1.5);
      peaks.forEach((p, n) => {
        const goal = activeRef.current === p.id ? 1 : 0;
        lift[n] += (goal - lift[n]) * ease;
        if (Math.abs(goal - lift[n]) > 0.005) moving = true;
      });
      mouse.x += (mouse.tx - mouse.x) * ease;
      mouse.y += (mouse.ty - mouse.y) * ease;
      mouse.on += (mouse.target - mouse.on) * ease * 0.6;
      if (Math.abs(mouse.target - mouse.on) > 0.01) moving = true;
      draw();
      if (moving && visible) frame = requestAnimationFrame(step);
    };

    const wake = () => {
      if (calm.matches) {
        rise = 1;
        peaks.forEach((p, n) => (lift[n] = activeRef.current === p.id ? 1 : 0));
        draw();
      } else if (visible && !frame) {
        last = performance.now();
        frame = requestAnimationFrame(step);
      }
    };
    wakeRef.current = wake;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || calm.matches) return;
      const box = canvas.getBoundingClientRect();
      mouse.tx = (e.clientX - box.left) / box.width;
      mouse.ty = (e.clientY - box.top) / box.height;
      if (mouse.target === 0 && mouse.on < 0.05) { mouse.x = mouse.tx; mouse.y = mouse.ty; }
      mouse.target = 1;
      energy = Math.max(energy, 0.5);
      wake();
    };
    const onLeave = () => { mouse.target = 0; wake(); };
    const redraw = () => requestAnimationFrame(draw);

    const resize = new ResizeObserver(() => {
      const ratio = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(canvas.clientWidth * ratio);
      canvas.height = Math.round(canvas.clientHeight * ratio);
      draw();
    });
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) wake();
    });
    resize.observe(canvas);
    seen.observe(canvas);
    area.addEventListener("pointermove", onMove);
    area.addEventListener("pointerleave", onLeave);
    window.addEventListener("themechange", redraw);
    dark.addEventListener("change", redraw);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      seen.disconnect();
      area.removeEventListener("pointermove", onMove);
      area.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("themechange", redraw);
      dark.removeEventListener("change", redraw);
    };
  }, [peaks]);

  return <canvas ref={ref} className="terrain" aria-hidden="true" />;
}
