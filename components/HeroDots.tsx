"use client";

import { useEffect, useRef } from "react";

// The dot grid from the old site, behind the hero. Dots near the mouse light up and lean away.
// It only draws while something is changing, and it is a still pattern on touch screens
// and for people who turn motion off.
const GRID = {
  gap: 28, // space between dots, in pixels
  size: 2, // dot size
  base: 0.1, // how visible a resting dot is
  lit: 0.75, // how visible a dot right under the mouse is
  reach: 160, // how far from the mouse dots react
  push: 8, // how far dots lean away from the mouse
};

export default function HeroDots() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches || !matchMedia("(hover: hover)").matches;
    const dpr = Math.min(devicePixelRatio, 2);
    let w = 0, h = 0, cols = 0, rows = 0;
    let glow = new Float32Array(0), ox = new Float32Array(0), oy = new Float32Array(0);
    const pointer = { x: -1e4, y: -1e4 };
    let frame = 0, visible = true;

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = getComputedStyle(canvas).color; // the hero's text colour
      const half = GRID.size / 2;
      for (let r = 0, i = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++, i++) {
          ctx.globalAlpha = GRID.base + glow[i] * (GRID.lit - GRID.base);
          ctx.fillRect(c * GRID.gap + ox[i] - half, r * GRID.gap + oy[i] - half, GRID.size, GRID.size);
        }
      }
      ctx.globalAlpha = 1;
    };

    const layout = () => {
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(w / GRID.gap) + 1; rows = Math.ceil(h / GRID.gap) + 1;
      glow = new Float32Array(cols * rows); ox = new Float32Array(cols * rows); oy = new Float32Array(cols * rows);
      draw();
    };

    // One step towards where every dot wants to be. Stops itself once everything has settled.
    const step = () => {
      frame = 0;
      const rect = canvas.getBoundingClientRect();
      const px = pointer.x - rect.left, py = pointer.y - rect.top;
      let moving = false;
      for (let r = 0, i = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++, i++) {
          const dx = c * GRID.gap - px, dy = r * GRID.gap - py;
          const d = Math.hypot(dx, dy) || 1;
          const f = Math.max(0, 1 - d / GRID.reach);
          const tg = f * f, tx = (dx / d) * f * GRID.push, ty = (dy / d) * f * GRID.push;
          glow[i] += (tg - glow[i]) * 0.16;
          ox[i] += (tx - ox[i]) * 0.16;
          oy[i] += (ty - oy[i]) * 0.16;
          if (Math.abs(tg - glow[i]) > 0.003 || Math.abs(tx - ox[i]) > 0.05 || Math.abs(ty - oy[i]) > 0.05) moving = true;
        }
      }
      draw();
      if (moving && visible) frame = requestAnimationFrame(step);
    };
    const kick = () => { if (!frame && visible) frame = requestAnimationFrame(step); };

    const sizeWatch = new ResizeObserver(layout);
    sizeWatch.observe(canvas);
    layout();
    if (still) return () => sizeWatch.disconnect();

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointer.x = e.clientX; pointer.y = e.clientY;
      kick();
    };
    const onLeave = () => { pointer.x = pointer.y = -1e4; kick(); };
    addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    const viewWatch = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) kick(); });
    viewWatch.observe(canvas);

    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      sizeWatch.disconnect();
      viewWatch.disconnect();
    };
  }, []);

  return <canvas ref={ref} className="dots" aria-hidden="true" />;
}
