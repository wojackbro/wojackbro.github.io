'use client';

import { useEffect, useRef } from 'react';

/** Rotating wireframe sculptpture + drifting particles, drawn on a 2D canvas. */
export default function CinematicBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    let width = 0;
    let height = 0;
    let raf = 0;

    /* ---- geometry: icosahedron ---- */
    const t = (1 + Math.sqrt(5)) / 2;
    const raw: [number, number, number][] = [
      [-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0],
      [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t],
      [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1],
    ];
    const verts = raw.map(([x, y, z]) => {
      const len = Math.hypot(x, y, z);
      return [x / len, y / len, z / len] as [number, number, number];
    });

    const edges: [number, number][] = [];
    let minDist = Infinity;
    for (let i = 0; i < verts.length; i++) {
      for (let j = i + 1; j < verts.length; j++) {
        const d = Math.hypot(
          verts[i][0] - verts[j][0],
          verts[i][1] - verts[j][1],
          verts[i][2] - verts[j][2],
        );
        if (d < minDist) minDist = d;
      }
    }
    for (let i = 0; i < verts.length; i++) {
      for (let j = i + 1; j < verts.length; j++) {
        const d = Math.hypot(
          verts[i][0] - verts[j][0],
          verts[i][1] - verts[j][1],
          verts[i][2] - verts[j][2],
        );
        if (d < minDist + 0.01) edges.push([i, j]);
      }
    }

    /* ---- dust ---- */
    type Dust = { x: number; y: number; z: number; r: number; a: number };
    let dust: Dust[] = [];

    const buildDust = (count: number) => {
      dust = Array.from({ length: count }, () => ({
        x: Math.random() * 2 - 1,
        y: Math.random() * 2 - 1,
        z: Math.random(),
        r: Math.random() * 1.1 + 0.25,
        a: Math.random() * 0.5 + 0.18,
      }));
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      /* Resizing the backing store clears the canvas; the dust field only needs
         rebuilding when the breakpoint changes, so the frame stays stable. */
      const count = width < 760 ? 34 : 96;
      if (dust.length !== count) buildDust(count);
    };

    resize();
    /* With reduced motion only one frame is ever drawn, so a resize would leave
       the cleared canvas permanently blank. Repaint once after each resize. */
    const onResize = () => {
      resize();
      if (reduced) draw(performance.now());
    };
    window.addEventListener('resize', onResize);

    const start = performance.now();

    const draw = (now: number) => {
      const elapsed = (now - start) / 1000;
      const ax = elapsed * 0.16;
      const ay = elapsed * 0.24;

      ctx.clearRect(0, 0, width, height);

      /* soft violet glow behind the object */
      const cx = width * 0.66;
      const cy = height * 0.5;
      const glowR = Math.min(width, height) * 0.55;
      const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, glowR);
      glow.addColorStop(0, 'rgba(120,88,200,0.20)');
      glow.addColorStop(0.45, 'rgba(90,66,150,0.07)');
      glow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      /* dust field */
      for (const p of dust) {
        const px = (p.x * 0.5 + 0.5) * width + Math.sin(elapsed * 0.25 + p.z * 6) * 6;
        const py = (p.y * 0.5 + 0.5) * height + Math.cos(elapsed * 0.2 + p.z * 4) * 5;
        ctx.beginPath();
        ctx.fillStyle = `rgba(215,210,235,${p.a})`;
        ctx.arc(px, py, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      /* wireframe sculptpture */
      const scale = Math.min(width, height) * 0.3;
      const cosA = Math.cos(ax), sinA = Math.sin(ax);
      const cosB = Math.cos(ay), sinB = Math.sin(ay);

      const projected = verts.map(([vx, vy, vz]) => {
        // rotate on X then Y
        const y1 = vy * cosA - vz * sinA;
        const z1 = vy * sinA + vz * cosA;
        const x2 = vx * cosB + z1 * sinB;
        const z2 = -vx * sinB + z1 * cosB;
        const depth = 1 / (1.75 - z2 * 0.55);
        return {
          x: cx + x2 * scale * depth,
          y: cy + y1 * scale * depth,
          d: depth,
        };
      });

      ctx.lineCap = 'round';
      for (const [i, j] of edges) {
        const a = projected[i];
        const b = projected[j];
        const alpha = 0.12 + Math.min(a.d, b.d) * 0.5;
        ctx.strokeStyle = `rgba(170,136,255,${alpha.toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      for (const p of projected) {
        ctx.beginPath();
        ctx.fillStyle = `rgba(238,232,255,${(0.25 + p.d * 0.6).toFixed(3)})`;
        ctx.arc(p.x, p.y, 1.5 * p.d, 0, Math.PI * 2);
        ctx.fill();
      }

      /* orbit ring */
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(elapsed * 0.1);
      ctx.beginPath();
      ctx.strokeStyle = 'rgba(255,255,255,0.07)';
      ctx.lineWidth = 1;
      ctx.ellipse(0, 0, scale * 1.32, scale * 0.42, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      if (!reduced) raf = requestAnimationFrame(draw);
    };

    if (reduced) {
      draw(performance.now());
    } else {
      raf = requestAnimationFrame(draw);
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="cine-canvas" aria-hidden="true" />;
}
