"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number; y: number;
  homeX: number; homeY: number;
  vx: number; vy: number;
  radius: number;
  depth: number;
  phase: number;
  r: number; g: number; b: number;
  hoverBoost: number;
};

type IntensityPreset = "subtle" | "balanced" | "bold";

const BRAND_COLORS = [
  [127, 48,  217], // odin-purple
  [54,  107, 255], // odin-blue
  [106, 77,  233], // odin-purple-mid
];

function clamp(v: number, lo: number, hi: number) {
  return Math.min(hi, Math.max(lo, v));
}

const PRESETS = {
  subtle:   { countFactor: 0.65, connectDist: 85,  cursorDist: 110, interactionForce: 0.022, maxRadius: 2.1 },
  balanced: { countFactor: 1,    connectDist: 110, cursorDist: 145, interactionForce: 0.034, maxRadius: 2.9 },
  bold:     { countFactor: 1.25, connectDist: 130, cursorDist: 175, interactionForce: 0.044, maxRadius: 3.8 },
} as const;

export default function HeroParticles({ intensity = "balanced" }: { intensity?: IntensityPreset }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stateRef  = useRef({
    particles: [] as Particle[],
    raf:  0,
    t0:   0,
    env:  { w: 0, h: 0, dpr: 1, count: 0, reduced: false, mobile: false },
    mouse: { x: -9999, y: -9999, tx: -9999, ty: -9999, active: false },
    lastMouseAt: 0,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const media  = window.matchMedia("(prefers-reduced-motion: reduce)");
    const s      = stateRef.current;
    const preset = PRESETS[intensity];

    /* ── build particles ─────────────────────────────────────────────────── */
    const build = (w: number, h: number, count: number) => {
      s.particles = Array.from({ length: count }, () => {
        const x = Math.random() * w;
        const y = Math.random() * h;
        const [r, g, b] = BRAND_COLORS[Math.floor(Math.random() * BRAND_COLORS.length)];
        return {
          x, y, homeX: x, homeY: y,
          vx: (Math.random() - 0.5) * 0.06,
          vy: (Math.random() - 0.5) * 0.06,
          radius: 0.4 + Math.random() * preset.maxRadius,
          depth:  0.5 + Math.random() * 1.0,
          phase:  Math.random() * Math.PI * 2,
          r, g, b, hoverBoost: 0,
        };
      });
    };

    /* ── configure / resize ──────────────────────────────────────────────── */
    const configure = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const reduced = media.matches;
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      const mobile = w < 768;
      const dpr = clamp(window.devicePixelRatio || 1, 1, 2);
      const base = reduced ? 18 : mobile ? 22 : w < 1024 ? 40 : 60;
      const count = Math.round(base * preset.countFactor);
      s.env = { w, h, dpr, count, reduced, mobile };
      canvas.width  = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width  = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      build(w, h, count);
    };

    /* ── draw loop ───────────────────────────────────────────────────────── */
    const draw = (time: number) => {
      const { w, h, reduced, mobile } = s.env;
      if (!w || !h) { s.raf = requestAnimationFrame(draw); return; }

      if (!s.t0) s.t0 = time;
      const dt = Math.min(32, time - s.t0);
      s.t0 = time;

      const m = s.mouse;
      m.x += (m.tx - m.x) * 0.11;
      m.y += (m.ty - m.y) * 0.11;

      ctx.clearRect(0, 0, w, h);

      const { connectDist, cursorDist, interactionForce } = preset;
      const cxRings = w * 0.5;
      const cyRings = h * 0.44;
      const particles = s.particles;

      /* physics */
      for (const p of particles) {
        p.hoverBoost = 0;
        const drift  = time * 0.00017;
        const driftX = Math.sin(drift + p.phase) * (0.55 + p.depth * 0.75);
        const driftY = Math.cos(drift * 0.96 + p.phase) * (0.45 + p.depth * 0.65);
        const spring = 0.0045 / p.depth;
        p.vx += (p.homeX + driftX - p.x) * spring;
        p.vy += (p.homeY + driftY - p.y) * spring;

        if (!reduced && m.active && !mobile) {
          const dx = p.x - m.x, dy = p.y - m.y;
          const dist = Math.hypot(dx, dy);
          if (dist < cursorDist && dist > 1) {
            const force = (1 - dist / cursorDist) * interactionForce;
            p.vx += (dx / dist) * force;
            p.vy += (dy / dist) * force;
            p.hoverBoost = 1 - dist / cursorDist;
          }
        }

        const damp = reduced ? 0.88 : 0.935;
        p.vx *= damp; p.vy *= damp;
        p.x  += p.vx * dt * 0.06;
        p.y  += p.vy * dt * 0.06;

        if (p.x < 0 || p.x > w || p.y < 0 || p.y > h) {
          p.vx *= -0.4; p.vy *= -0.4;
          p.x = clamp(p.x, 0, w); p.y = clamp(p.y, 0, h);
        }
      }

      /* node ↔ node connection lines */
      if (!reduced) {
        ctx.lineWidth = 0.65;
        for (let i = 0; i < particles.length; i++) {
          for (let j = i + 1; j < particles.length; j++) {
            const a = particles[i], b = particles[j];
            const d = Math.hypot(a.x - b.x, a.y - b.y);
            if (d < connectDist) {
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.strokeStyle = `rgba(127,48,217,${(1 - d / connectDist) * 0.09})`;
              ctx.stroke();
            }
          }
        }
      }

      /* cursor → node lines */
      if (!reduced && m.active && !mobile) {
        ctx.lineWidth = 0.85;
        for (const p of particles) {
          const d = Math.hypot(p.x - m.x, p.y - m.y);
          if (d < cursorDist) {
            ctx.beginPath();
            ctx.moveTo(m.x, m.y);
            ctx.lineTo(p.x, p.y);
            ctx.strokeStyle = `rgba(127,48,217,${(1 - d / cursorDist) * 0.28})`;
            ctx.stroke();
          }
        }
      }

      /* center → nearest-node spokes */
      if (!reduced) {
        [...particles]
          .map((p) => ({ p, d: Math.hypot(p.x - cxRings, p.y - cyRings) }))
          .sort((a, b) => a.d - b.d)
          .slice(0, 4)
          .forEach(({ p, d }) => {
            if (d > 400) return;
            ctx.beginPath();
            ctx.moveTo(cxRings, cyRings);
            ctx.lineTo(p.x, p.y);
            ctx.strokeStyle = `rgba(127,48,217,${(1 - d / 400) * 0.13})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          });
      }

      /* draw particles */
      for (const p of particles) {
        const pulse  = 0.88 + 0.12 * Math.sin(time * 0.0009 + p.phase);
        const radius = p.radius * pulse * (1 + p.hoverBoost * 0.45);
        const alpha  = clamp(0.13 + p.depth * 0.19 + p.hoverBoost * 0.30, 0.07, 0.62);

        /* soft glow for larger or hovered nodes */
        if (p.radius > 1.5 || p.hoverBoost > 0.15) {
          const gr = radius * 5;
          const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, gr);
          glow.addColorStop(0, `rgba(${p.r},${p.g},${p.b},${alpha * 0.35})`);
          glow.addColorStop(1, `rgba(${p.r},${p.g},${p.b},0)`);
          ctx.beginPath();
          ctx.arc(p.x, p.y, gr, 0, Math.PI * 2);
          ctx.fillStyle = glow;
          ctx.fill();
        }

        /* core dot */
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.r},${p.g},${p.b},${clamp(alpha * 1.75, 0.07, 0.72)})`;
        ctx.fill();
      }

      /* center pulse rings */
      if (!reduced) {
        [1, 1.78, 2.65].forEach((scale, i) => {
          const r = 66 * scale + Math.sin(time * 0.0009 + i) * 2.5;
          const a = (0.08 - i * 0.022) * (0.5 + 0.5 * Math.sin(time * 0.0006 + i * 1.6));
          ctx.beginPath();
          ctx.arc(cxRings, cyRings, r, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(127,48,217,${a})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        });
      }

      /* cursor aura (purple) */
      if (!reduced && m.active && !mobile) {
        const ripple = 42 + Math.sin(time * 0.008) * 4;
        ctx.beginPath();
        ctx.arc(m.x, m.y, ripple, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(127,48,217,0.16)";
        ctx.lineWidth = 1;
        ctx.stroke();

        const aura = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, ripple * 1.6);
        aura.addColorStop(0, "rgba(127,48,217,0.09)");
        aura.addColorStop(1, "rgba(127,48,217,0)");
        ctx.beginPath();
        ctx.arc(m.x, m.y, ripple * 1.6, 0, Math.PI * 2);
        ctx.fillStyle = aura;
        ctx.fill();
      }

      s.raf = requestAnimationFrame(draw);
    };

    /* ── event handlers ──────────────────────────────────────────────────── */
    const onMove = (e: MouseEvent) => {
      const now = performance.now();
      if (now - s.lastMouseAt < 18) return;
      s.lastMouseAt = now;
      const rect = canvas.getBoundingClientRect();
      s.mouse.tx = e.clientX - rect.left;
      s.mouse.ty = e.clientY - rect.top;
      s.mouse.active = true;
    };
    const onLeave = () => {
      s.mouse.active = false;
      s.mouse.tx = s.mouse.ty = -9999;
    };

    configure();
    const ro = new ResizeObserver(configure);
    if (canvas.parentElement) ro.observe(canvas.parentElement);
    media.addEventListener("change", configure);
    window.addEventListener("mousemove", onMove,  { passive: true });
    window.addEventListener("mouseleave", onLeave, { passive: true });
    s.raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(s.raf);
      ro.disconnect();
      media.removeEventListener("change", configure);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
    };
  }, [intensity]);

  return <canvas ref={canvasRef} className="hero-canvas" aria-hidden />;
}
