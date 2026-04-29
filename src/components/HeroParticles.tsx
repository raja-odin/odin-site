"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  homeX: number;
  homeY: number;
  vx: number;
  vy: number;
  radius: number;
  depth: number;
  phase: number;
  hover: number;
};

type IntensityPreset = "subtle" | "balanced" | "bold";

const PRESETS = {
  subtle: { countFactor: 0.85, cursorDist: 120, force: 0.03, maxRadius: 2.4 },
  balanced: { countFactor: 1, cursorDist: 150, force: 0.045, maxRadius: 3.2 },
  bold: { countFactor: 1.18, cursorDist: 180, force: 0.058, maxRadius: 4 },
} as const;

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export default function HeroParticles({ intensity = "balanced" }: { intensity?: IntensityPreset }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stateRef = useRef({
    particles: [] as Particle[],
    raf: 0,
    lastTime: 0,
    lastMouseAt: 0,
    env: { width: 0, height: 0, dpr: 1, reduced: false, mobile: false },
    mouse: { x: -9999, y: -9999, tx: -9999, ty: -9999, active: false },
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const state = stateRef.current;
    const preset = PRESETS[intensity];
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");

    const buildParticles = (width: number, height: number, count: number) => {
      const baseY = height * 0.78;
      const radiusX = width * 0.49;
      const radiusY = height * 0.5;
      const centerX = width * 0.5;
      const particles: Particle[] = [];

      while (particles.length < count) {
        const x = Math.random() * width;
        const y = Math.random() * baseY;
        const nx = (x - centerX) / radiusX;
        const ny = (y - baseY) / radiusY;
        if (nx * nx + ny * ny > 1 || y > baseY) continue;

        const radial = Math.sqrt(nx * nx + ny * ny);
        const edgeWeight = clamp(1 - Math.abs(radial - 0.8), 0, 1);
        const tiny = Math.random() < 0.82;
        const radius = tiny
          ? 0.38 + Math.random() * 1.1
          : 1.2 + Math.random() * preset.maxRadius + edgeWeight * 0.45;

        particles.push({
          x,
          y,
          homeX: x,
          homeY: y,
          vx: (Math.random() - 0.5) * 0.08,
          vy: (Math.random() - 0.5) * 0.08,
          radius,
          depth: 0.65 + Math.random() * 1.1,
          phase: Math.random() * Math.PI * 2,
          hover: 0,
        });
      }

      state.particles = particles;
    };

    const configure = () => {
      const parent = canvas.parentElement;
      if (!parent) return;

      const width = parent.clientWidth;
      const height = parent.clientHeight;
      const dpr = clamp(window.devicePixelRatio || 1, 1, 2);
      const reduced = media.matches;
      const mobile = width < 768;
      const baseCount = reduced ? 26 : mobile ? 38 : width < 1024 ? 70 : 112;
      const count = Math.round(baseCount * preset.countFactor);

      state.env = { width, height, dpr, reduced, mobile };
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildParticles(width, height, count);
    };

    const draw = (time: number) => {
      const { width, height, reduced, mobile } = state.env;
      if (!width || !height) {
        state.raf = requestAnimationFrame(draw);
        return;
      }

      if (!state.lastTime) state.lastTime = time;
      const delta = Math.min(34, time - state.lastTime);
      state.lastTime = time;

      const mouse = state.mouse;
      mouse.x += (mouse.tx - mouse.x) * 0.13;
      mouse.y += (mouse.ty - mouse.y) * 0.13;

      ctx.clearRect(0, 0, width, height);

      const baseY = height * 0.78;
      const centerX = width * 0.5;
      const radiusX = width * 0.49;
      const radiusY = height * 0.5;
      const cursorDist = mobile ? 0 : preset.cursorDist;

      for (const particle of state.particles) {
        particle.hover = 0;

        const driftSpeed = reduced ? 0.00012 : 0.00042;
        const driftX = Math.sin(time * driftSpeed + particle.phase) * (2.2 + particle.depth * 2.8);
        const driftY = Math.cos(time * driftSpeed * 1.18 + particle.phase) * (1.8 + particle.depth * 2.4);
        const spring = reduced ? 0.003 : 0.008 / particle.depth;

        particle.vx += (particle.homeX + driftX - particle.x) * spring;
        particle.vy += (particle.homeY + driftY - particle.y) * spring;

        if (!reduced && mouse.active && cursorDist > 0) {
          const dx = particle.x - mouse.x;
          const dy = particle.y - mouse.y;
          const distance = Math.hypot(dx, dy);

          if (distance < cursorDist && distance > 1) {
            const strength = 1 - distance / cursorDist;
            const force = strength * preset.force;
            particle.vx += (dx / distance) * force;
            particle.vy += (dy / distance) * force;
            particle.hover = strength;
          }
        }

        particle.vx *= reduced ? 0.9 : 0.92;
        particle.vy *= reduced ? 0.9 : 0.92;
        particle.x += particle.vx * delta * 0.06;
        particle.y += particle.vy * delta * 0.06;

        const nx = (particle.x - centerX) / radiusX;
        const ny = (particle.y - baseY) / radiusY;
        const outside = nx * nx + ny * ny > 1 || particle.y > baseY;
        if (outside) {
          particle.vx *= -0.35;
          particle.vy *= -0.35;
          particle.x += (particle.homeX - particle.x) * 0.18;
          particle.y += (particle.homeY - particle.y) * 0.18;
        }

        const pulse = 0.9 + Math.sin(time * 0.0014 + particle.phase) * 0.1;
        const radius = particle.radius * pulse * (1 + particle.hover * 0.5);
        const alpha = clamp(0.22 + particle.depth * 0.22 + particle.hover * 0.4, 0.16, 0.95);

        ctx.beginPath();
        ctx.arc(particle.x, particle.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(8, 8, 10, ${alpha})`;
        ctx.fill();
      }

      if (!reduced && mouse.active && !mobile) {
        const ripple = 46 + Math.sin(time * 0.008) * 5;
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, ripple, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(8,8,10,0.16)";
        ctx.lineWidth = 1;
        ctx.stroke();

        const aura = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, ripple * 1.7);
        aura.addColorStop(0, "rgba(8,8,10,0.09)");
        aura.addColorStop(1, "rgba(8,8,10,0)");
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, ripple * 1.7, 0, Math.PI * 2);
        ctx.fillStyle = aura;
        ctx.fill();
      }

      ctx.beginPath();
      ctx.ellipse(centerX, baseY, radiusX * 0.98, radiusY * 0.68, 0, Math.PI, Math.PI * 2);
      ctx.strokeStyle = "rgba(8,8,10,0.045)";
      ctx.lineWidth = 1;
      ctx.stroke();

      state.raf = requestAnimationFrame(draw);
    };

    const onMove = (event: MouseEvent) => {
      const now = performance.now();
      if (now - state.lastMouseAt < 18) return;
      state.lastMouseAt = now;

      const rect = canvas.getBoundingClientRect();
      state.mouse.tx = event.clientX - rect.left;
      state.mouse.ty = event.clientY - rect.top;
      state.mouse.active = true;
    };

    const onLeave = () => {
      state.mouse.active = false;
      state.mouse.tx = -9999;
      state.mouse.ty = -9999;
    };

    configure();

    const resizeObserver = new ResizeObserver(configure);
    if (canvas.parentElement) resizeObserver.observe(canvas.parentElement);

    media.addEventListener("change", configure);
    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseleave", onLeave, { passive: true });
    state.raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(state.raf);
      resizeObserver.disconnect();
      media.removeEventListener("change", configure);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
    };
  }, [intensity]);

  return <canvas ref={canvasRef} className="hero-canvas" aria-hidden />;
}
