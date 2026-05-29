"use client";

import { useEffect, useRef } from "react";

type MeshPoint = { x: number; y: number; v: number; scale: number };
type Ripple = { x: number; y: number; t: number; amp: number };

const COLS = 60;
const ROWS = 28;
const PURPLE = "127, 48, 217";
const PURPLE_LIGHT = "168, 85, 247";
const RIPPLE_MAX_AGE = 1600;
const RIPPLE_MAX = 8;
const RIPPLE_SPEED = 320;
const RIPPLE_SIGMA = 70;

/**
 * Interactive perspective wave mesh (from Odin accelerator / alternatives pages).
 * Pointer movement creates ripples across the grid.
 */
export default function AcceleratorHeroMesh() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let prefersReduced = reducedMotion.matches;
    let rafId = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let isVisible = true;
    let lastRippleTime = 0;

    const grid: MeshPoint[][] = Array.from({ length: ROWS + 1 }, () =>
      Array.from({ length: COLS + 1 }, () => ({ x: 0, y: 0, v: 0, scale: 1 })),
    );
    const ripples: Ripple[] = [];

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
    }, { threshold: 0 });
    intersectionObserver.observe(canvas);

    const onReducedChange = (event: MediaQueryListEvent) => {
      prefersReduced = event.matches;
    };
    reducedMotion.addEventListener("change", onReducedChange);

    const addRipple = (x: number, y: number, amp: number) => {
      if (prefersReduced) return;
      ripples.push({ x, y, t: performance.now(), amp });
      if (ripples.length > RIPPLE_MAX) ripples.shift();
    };

    const getPointerPos = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      if (x < 0 || y < 0 || x > rect.width || y > rect.height) return null;
      return { x, y };
    };

    const onPointerMove = (event: PointerEvent) => {
      const pos = getPointerPos(event);
      if (!pos) return;
      const now = performance.now();
      if (now - lastRippleTime < 110) return;
      lastRippleTime = now;
      addRipple(pos.x, pos.y, 7);
    };

    const onPointerDown = (event: PointerEvent) => {
      const pos = getPointerPos(event);
      if (pos) addRipple(pos.x, pos.y, 22);
    };

    const pointerTarget = canvas.parentElement ?? canvas;
    pointerTarget.addEventListener("pointermove", onPointerMove, { passive: true });
    pointerTarget.addEventListener("pointerdown", onPointerDown, { passive: true });

    const updateGrid = (time: number) => {
      const centerX = width / 2;
      const isMobile = width < 640;
      const near = Math.max(width, 720) * (isMobile ? 0.95 : 0.78);
      const far = Math.max(width, 720) * (isMobile ? 0.72 : 1.25);
      const perspRatio = near / (near + far);
      const horizonY = height / (1 + perspRatio);
      const depthSpan = horizonY * perspRatio;
      const spanX = width * (isMobile ? 1.15 : 0.86);

      for (let row = 0; row <= ROWS; row++) {
        const rowT = row / ROWS;
        const depthOffset = (1 - rowT) * far;
        const persp = near / (near + depthOffset);

        for (let col = 0; col <= COLS; col++) {
          const colT = col / COLS;
          const baseX = (colT - 0.5) * spanX * 2;
          const baseY = (rowT - 0.5) * depthSpan * 2;
          const waveX = Math.sin(colT * 4.6 + rowT * 2.8 - time * 0.85) * 18;
          const waveY = Math.cos(colT * 2.2 - rowT * 2.4 + time * 0.6) * 24;
          const waveMix = Math.sin((colT + rowT) * 6.2 + time * 0.4) * 8;
          const offset = waveX + waveY + waveMix;

          const point = grid[row][col];
          point.x = centerX + baseX * persp;
          point.y = horizonY + (baseY + offset) * persp;
          point.v = rowT;
          point.scale = persp;
        }
      }
    };

    const applyRipples = () => {
      const now = performance.now();
      for (let i = ripples.length - 1; i >= 0; i--) {
        if (now - ripples[i].t > RIPPLE_MAX_AGE) ripples.splice(i, 1);
      }
      if (ripples.length === 0) return;

      for (let row = 0; row <= ROWS; row++) {
        for (let col = 0; col <= COLS; col++) {
          const point = grid[row][col];
          let dy = 0;
          for (const ripple of ripples) {
            const age = (now - ripple.t) / 1000;
            const dx = point.x - ripple.x;
            const dyDist = point.y - ripple.y;
            const dist = Math.sqrt(dx * dx + dyDist * dyDist);
            const front = age * RIPPLE_SPEED;
            const g = dist - front;
            const falloff = Math.exp(-(g * g) / (RIPPLE_SIGMA * RIPPLE_SIGMA));
            const fade = 1 - age / (RIPPLE_MAX_AGE / 1000);
            dy -= ripple.amp * falloff * Math.max(0, fade) * Math.max(0, fade);
          }
          point.y += dy;
        }
      }
    };

    const draw = (timestamp: number) => {
      rafId = requestAnimationFrame(draw);
      if (!isVisible) return;

      ctx.clearRect(0, 0, width, height);
      const animTime = prefersReduced ? 0 : timestamp * 0.000026;
      updateGrid(animTime);
      if (!prefersReduced) applyRipples();

      const isMobile = width < 640;
      const lineAlphaBoost = isMobile ? 0.48 : 1;

      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      for (let row = 0; row <= ROWS; row++) {
        const rowPoints = grid[row];
        const rowT = row / ROWS;
        ctx.lineWidth = (isMobile ? 0.32 : 0.45) + rowPoints[0].scale * (isMobile ? 0.45 : 0.85);
        const alpha = (0.16 + Math.pow(rowT, 1.05) * 0.34) * lineAlphaBoost;
        ctx.beginPath();
        ctx.moveTo(rowPoints[0].x, rowPoints[0].y);
        for (let col = 1; col <= COLS; col++) {
          ctx.lineTo(rowPoints[col].x, rowPoints[col].y);
        }
        ctx.strokeStyle = `rgba(${PURPLE}, ${alpha})`;
        ctx.stroke();
      }

      for (let col = 0; col <= COLS; col++) {
        if (isMobile && col % 2 !== 0) continue;
        const colT = col / COLS;
        const edgeFade = 1 - Math.pow(Math.abs(colT - 0.5) * 2, 1.4);
        ctx.lineWidth = (isMobile ? 0.18 : 0.25) + Math.max(0, edgeFade) * (isMobile ? 0.18 : 0.4);
        ctx.beginPath();
        ctx.moveTo(grid[0][col].x, grid[0][col].y);
        for (let row = 1; row <= ROWS; row++) {
          ctx.lineTo(grid[row][col].x, grid[row][col].y);
        }
        const alpha = (0.04 + Math.max(0, edgeFade) * 0.16) * lineAlphaBoost;
        ctx.strokeStyle = `rgba(${PURPLE}, ${alpha})`;
        ctx.stroke();
      }

      for (let row = 0; row <= ROWS; row++) {
        for (let col = 0; col <= COLS; col++) {
          if (isMobile && (row % 2 !== 0 || col % 2 !== 0)) continue;
          const point = grid[row][col];
          const colT = col / COLS;
          const edgeFade = 1 - Math.pow(Math.abs(colT - 0.5) * 2, 1.5);
          const intensity = Math.max(0, edgeFade) * (0.35 + point.scale * 0.95);
          const radius = (isMobile ? 0.38 : 0.5) + intensity * (isMobile ? 0.7 : 1.5);
          const alpha = (0.18 + intensity * 0.55) * lineAlphaBoost;
          ctx.beginPath();
          ctx.arc(point.x, point.y, radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${PURPLE_LIGHT}, ${alpha})`;
          ctx.fill();
        }
      }
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      reducedMotion.removeEventListener("change", onReducedChange);
      pointerTarget.removeEventListener("pointermove", onPointerMove);
      pointerTarget.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="accelerator-hero-mesh pointer-events-none absolute inset-0 z-0 h-full w-full"
    />
  );
}
