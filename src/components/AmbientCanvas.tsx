"use client";

import React, { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
  phase: number;
}

export function AmbientCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = (canvas.width = canvas.offsetWidth * (window.devicePixelRatio || 1));
    let height = (canvas.height = canvas.offsetHeight * (window.devicePixelRatio || 1));
    const dpr = window.devicePixelRatio || 1;
    ctx.scale(dpr, dpr);

    let cssW = canvas.offsetWidth;
    let cssH = canvas.offsetHeight;

    const pointer = { x: cssW * 0.35, y: cssH * 0.45, tx: cssW * 0.35, ty: cssH * 0.45 };

    const count = 42;
    const particles: Particle[] = Array.from({ length: count }, () => ({
      x: Math.random() * cssW,
      y: Math.random() * cssH,
      vx: (Math.random() - 0.5) * 0.28,
      vy: -0.1 - Math.random() * 0.22,
      r: 0.9 + Math.random() * 1.9,
      alpha: 0.14 + Math.random() * 0.45,
      phase: Math.random() * Math.PI * 2,
    }));

    const onResize = () => {
      if (!canvas) return;
      cssW = canvas.offsetWidth;
      cssH = canvas.offsetHeight;
      width = canvas.width = cssW * dpr;
      height = canvas.height = cssH * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.tx = e.clientX - rect.left;
      pointer.ty = e.clientY - rect.top;
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("mousemove", onMouseMove, { passive: true });

    let rafId = 0;
    let t = 0;

    const draw = () => {
      t += 0.008;
      pointer.x += (pointer.tx - pointer.x) * 0.04;
      pointer.y += (pointer.ty - pointer.y) * 0.04;

      ctx.clearRect(0, 0, width, height);

      // Soft volumetric warm champagne aurora following pointer subtly
      const grad1 = ctx.createRadialGradient(
        pointer.x,
        pointer.y,
        10,
        pointer.x,
        pointer.y,
        Math.max(cssW, cssH) * 0.48
      );
      grad1.addColorStop(0, "rgba(212, 168, 83, 0.13)");
      grad1.addColorStop(0.45, "rgba(184, 137, 56, 0.045)");
      grad1.addColorStop(1, "rgba(7, 8, 11, 0)");
      ctx.fillStyle = grad1;
      ctx.fillRect(0, 0, cssW, cssH);

      // Secondary deep cool slate highlight for optical depth
      const gx2 = cssW * 0.78 + Math.sin(t * 0.9) * 50;
      const gy2 = cssH * 0.22 + Math.cos(t * 0.7) * 35;
      const grad2 = ctx.createRadialGradient(gx2, gy2, 0, gx2, gy2, cssW * 0.35);
      grad2.addColorStop(0, "rgba(56, 189, 248, 0.055)");
      grad2.addColorStop(1, "rgba(7, 8, 11, 0)");
      ctx.fillStyle = grad2;
      ctx.fillRect(0, 0, cssW, cssH);

      // Sweeping silky golden light waves
      for (let w = 0; w < 2; w++) {
        ctx.beginPath();
        const baseY = cssH * (0.58 + w * 0.14);
        ctx.moveTo(0, baseY);
        for (let x = 0; x <= cssW; x += 28) {
          const y =
            baseY +
            Math.sin(x * 0.0032 + t * (1.1 + w * 0.35) + w * 2) * 38 +
            Math.cos(x * 0.006 - t * 0.6) * 14;
          ctx.lineTo(x, y);
        }
        ctx.strokeStyle =
          w === 0 ? "rgba(212, 168, 83, 0.12)" : "rgba(245, 243, 238, 0.05)";
        ctx.lineWidth = w === 0 ? 1.25 : 0.9;
        ctx.stroke();
      }

      // Delicate floating dust motes & subtle nearby constellation links
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!reducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.y < -10) {
            p.y = cssH + 10;
            p.x = Math.random() * cssW;
          }
          if (p.x < -10) p.x = cssW + 10;
          if (p.x > cssW + 10) p.x = -10;
        }

        const flicker = 0.65 + 0.35 * Math.sin(t * 2.4 + p.phase);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(232, 197, 123, ${p.alpha * flicker})`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 105) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(212, 168, 83, ${(1 - dist / 105) * 0.085})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
