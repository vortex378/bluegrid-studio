"use client";

import { useEffect, useRef } from "react";

/**
 * Element dekorativ "3D" — një globe wireframe i ndërtuar me projeksion real 3D
 * mbi Canvas 2D (pa three.js, për performancë maksimale). Rrotullohet vetë dhe
 * reagon te lëvizja e mouse-it. Çaktivizohet në prefers-reduced-motion.
 */
export default function WireGlobe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    // Ndërto polyline-t e globit (paralele + meridiane).
    type P = [number, number, number];
    const R = 1;
    const lines: P[][] = [];
    const seg = 48;
    for (let i = 1; i < 8; i++) {
      const phi = -Math.PI / 2 + (Math.PI * i) / 8;
      const ring: P[] = [];
      for (let j = 0; j <= seg; j++) {
        const theta = (2 * Math.PI * j) / seg;
        ring.push([
          R * Math.cos(phi) * Math.cos(theta),
          R * Math.sin(phi),
          R * Math.cos(phi) * Math.sin(theta),
        ]);
      }
      lines.push(ring);
    }
    for (let k = 0; k < 12; k++) {
      const theta = (2 * Math.PI * k) / 12;
      const mer: P[] = [];
      for (let j = 0; j <= seg; j++) {
        const phi = -Math.PI / 2 + (Math.PI * j) / seg;
        mer.push([
          R * Math.cos(phi) * Math.cos(theta),
          R * Math.sin(phi),
          R * Math.cos(phi) * Math.sin(theta),
        ]);
      }
      lines.push(mer);
    }

    let angleY = 0;
    let targetRX = 0;
    let targetRY = 0;
    let rx = 0;
    let ry = 0;

    const onMove = (e: MouseEvent) => {
      targetRY = (e.clientX / window.innerWidth - 0.5) * 0.9;
      targetRX = (e.clientY / window.innerHeight - 0.5) * 0.9;
    };
    window.addEventListener("mousemove", onMove);

    let raf = 0;
    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const cx = width / 2;
      const cy = height / 2;
      const radius = Math.min(width, height) * 0.42;

      if (!reduced) angleY += 0.0032;
      rx += (targetRX - rx) * 0.06;
      ry += (targetRY - ry) * 0.06;

      const ax = rx * 0.6;
      const ay = angleY + ry;
      const cosX = Math.cos(ax);
      const sinX = Math.sin(ax);
      const cosY = Math.cos(ay);
      const sinY = Math.sin(ay);

      for (const line of lines) {
        ctx.beginPath();
        let depthSum = 0;
        for (let i = 0; i < line.length; i++) {
          const [x0, y0, z0] = line[i];
          // roto Y pastaj X
          const x1 = x0 * cosY - z0 * sinY;
          const z1 = x0 * sinY + z0 * cosY;
          const y1 = y0 * cosX - z1 * sinX;
          const z2 = y0 * sinX + z1 * cosX;
          depthSum += z2;
          const persp = 3 / (3 + z2);
          const sx = cx + x1 * radius * persp;
          const sy = cy + y1 * radius * persp;
          if (i === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        const depth = depthSum / line.length; // -1 (prapa) .. 1 (para)
        const alpha = 0.08 + (depth + 1) * 0.16;
        // ngjyrë blu→rozë sipas thellësisë
        const blue = "110,140,255";
        const pink = "255,119,172";
        ctx.strokeStyle = depth > 0 ? `rgba(${pink},${alpha})` : `rgba(${blue},${alpha})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      raf = requestAnimationFrame(render);
    };
    render();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="h-full w-full" aria-hidden="true" />;
}
