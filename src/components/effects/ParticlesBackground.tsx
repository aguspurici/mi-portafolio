"use client";

import React, { useEffect, useRef } from "react";

/* ─── Tipos ─────────────────────────────────────────────── */

type Point = { x: number; y: number; t: number }; // t = instante en segundos

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  depth: number; // 0 = lejos, 1 = cerca
  life: number;
  maxLife: number;
  trail: Point[];
};

type Ripple = { x: number; y: number; r: number; max: number };

/* ─── Ajustes ───────────────────────────────────────────── */

const TRAIL_SECONDS = 1.5; // cuánto dura una estela antes de desaparecer
const TRAIL_SAMPLE = 0.04; // cada cuánto se guarda un punto (s)
const CURSOR_RADIUS = 170;
const LINK_DIST = 110;
const RIPPLE_SPEED = 460; // px/s
const RIPPLE_BAND = 38;

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

/** Ángulo de la corriente en cada punto y en cada instante. */
const fieldAngle = (x: number, y: number, t: number) =>
  Math.sin(x * 0.0031 + t * 0.21) * 1.7 +
  Math.cos(y * 0.0044 - t * 0.17) * 1.7 +
  Math.sin((x * 0.6 + y * 0.8) * 0.0019 + t * 0.09) * 3.1;

/** Fade in al nacer y fade out antes de morir. */
const envelope = (p: Particle) =>
  clamp01(Math.min(1, p.life / 1.2, (p.maxLife - p.life) / 1.5));

/* ─── Componente ────────────────────────────────────────── */

export function ParticlesBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduced = motionQuery.matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let accent = "#3b82f6";
    let isDark = false;
    let sprite: HTMLCanvasElement | null = null;
    let particles: Particle[] = [];
    const ripples: Ripple[] = [];
    const pointer = { x: 0, y: 0, active: false };
    let time = 0;
    let raf = 0;
    let last = 0;
    let running = false;
    let resizeTimer = 0;

    /* Tema ─────────────────────────────────────────────── */

    // Halo prerenderizado y tintado con el acento (evita shadowBlur por frame).
    const buildSprite = () => {
      const s = document.createElement("canvas");
      s.width = 48;
      s.height = 48;
      const g = s.getContext("2d");
      if (!g) return null;
      const grad = g.createRadialGradient(24, 24, 0, 24, 24, 24);
      grad.addColorStop(0, "rgba(255,255,255,1)");
      grad.addColorStop(0.35, "rgba(255,255,255,0.35)");
      grad.addColorStop(1, "rgba(255,255,255,0)");
      g.fillStyle = grad;
      g.fillRect(0, 0, 48, 48);
      g.globalCompositeOperation = "source-in";
      g.fillStyle = accent;
      g.fillRect(0, 0, 48, 48);
      return s;
    };

    const readTheme = () => {
      const cs = getComputedStyle(document.documentElement);
      accent = cs.getPropertyValue("--accent").trim() || "#3b82f6";
      isDark = document.documentElement.classList.contains("dark");
      sprite = buildSprite();
    };

    /* Tamaño ───────────────────────────────────────────── */

    const setSize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.5 : 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      // Asignar width/height resetea el contexto, así que la escala va después.
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    /* Partículas ───────────────────────────────────────── */

    const spawn = (p: Particle) => {
      p.x = Math.random() * width;
      p.y = Math.random() * height;
      p.vx = 0;
      p.vy = 0;
      p.depth = Math.random();
      p.life = 0;
      p.maxLife = 7 + Math.random() * 9;
      p.trail.length = 0;
      return p;
    };

    const seed = () => {
      const count = window.innerWidth < 768 ? 40 : 110;
      particles = Array.from({ length: count }, () =>
        spawn({
          x: 0,
          y: 0,
          vx: 0,
          vy: 0,
          depth: 0,
          life: 0,
          maxLife: 1,
          trail: [],
        }),
      );
    };

    /* Simulación ───────────────────────────────────────── */

    const step = (dt: number) => {
      time += dt;

      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.r += RIPPLE_SPEED * dt;
        if (r.r >= r.max) ripples.splice(i, 1);
      }

      for (const p of particles) {
        // Velocidad objetivo: la corriente del campo
        const speed = 16 + p.depth * 44;
        const a = fieldAngle(p.x, p.y, time);
        let tvx = Math.cos(a) * speed;
        let tvy = Math.sin(a) * speed;

        // Cursor: remolino que atrae levemente
        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < CURSOR_RADIUS * CURSOR_RADIUS && d2 > 4) {
            const d = Math.sqrt(d2);
            const f = 1 - d / CURSOR_RADIUS;
            const nx = dx / d;
            const ny = dy / d;
            tvx += (-ny * 170 - nx * 35) * f;
            tvy += (nx * 170 - ny * 35) * f;
          }
        }

        // Ondas de choque: impulso hacia afuera al cruzar el anillo
        for (const r of ripples) {
          const dx = p.x - r.x;
          const dy = p.y - r.y;
          const d = Math.sqrt(dx * dx + dy * dy) || 1;
          const band = Math.abs(d - r.r);
          if (band < RIPPLE_BAND) {
            const f = (1 - band / RIPPLE_BAND) * (1 - r.r / r.max);
            p.vx += (dx / d) * f * 1100 * dt;
            p.vy += (dy / d) * f * 1100 * dt;
          }
        }

        // Suaviza la velocidad hacia el objetivo
        const k = 1 - Math.exp(-dt * 2.2);
        p.vx += (tvx - p.vx) * k;
        p.vy += (tvy - p.vy) * k;

        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.life += dt;

        // Registro de la estela con marca de tiempo
        const head = p.trail[p.trail.length - 1];
        if (!head || time - head.t >= TRAIL_SAMPLE) {
          p.trail.push({ x: p.x, y: p.y, t: time });
        }
        // Descarta los puntos más viejos que TRAIL_SECONDS
        while (p.trail.length && time - p.trail[0].t > TRAIL_SECONDS) {
          p.trail.shift();
        }

        if (
          p.x < -60 ||
          p.x > width + 60 ||
          p.y < -60 ||
          p.y > height + 60 ||
          p.life > p.maxLife
        ) {
          spawn(p);
        }
      }
    };

    /* Dibujo ───────────────────────────────────────────── */

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.lineCap = "round";
      ctx.strokeStyle = accent;

      // 1. Estelas: los segmentos se agrupan por edad y se dibujan directamente
    // 1. Estelas: cada segmento tiene su propio alfa según su edad, sin escalones
for (const p of particles) {
  const e = envelope(p);
  const n = p.trail.length;
  if (e <= 0 || n < 2) continue;

  ctx.lineWidth = 0.6 + p.depth * 1.8;
  ctx.lineCap = "butt";
  const base = e * (0.2 + p.depth * 0.5);

  for (let k = 1; k < n; k++) {
    const a = p.trail[k - 1];
    const b = p.trail[k];
    const age = time - b.t;
    const fade = 1 - age / TRAIL_SECONDS;
    if (fade <= 0) continue;

    ctx.globalAlpha = base * fade;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  }
}
ctx.lineCap = "round";
ctx.globalAlpha = 1;

      // 2. Ondas de choque
      ctx.lineWidth = 1;
      for (const r of ripples) {
        ctx.globalAlpha = (1 - r.r / r.max) * 0.35;
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.r, 0, Math.PI * 2);
        ctx.stroke();
      }

      // 3. Enlaces entre partículas cercanas
      ctx.lineWidth = 0.7;
      const linkMax = LINK_DIST * LINK_DIST;
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        const ea = envelope(a);
        if (ea <= 0) continue;
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 > linkMax) continue;
          const eb = envelope(b);
          ctx.globalAlpha =
            (1 - d2 / linkMax) * Math.min(ea, eb) * (isDark ? 0.22 : 0.13);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      // 4. Cabezas con halo
      ctx.globalCompositeOperation = isDark ? "lighter" : "source-over";
      for (const p of particles) {
        const e = envelope(p);
        if (e <= 0) continue;
        const r = 4 + p.depth * 9;
        if (sprite) {
          ctx.globalAlpha = e * (isDark ? 0.5 : 0.35) * (0.6 + p.depth * 0.4);
          ctx.drawImage(sprite, p.x - r, p.y - r, r * 2, r * 2);
        }
        ctx.globalAlpha = e * (0.5 + p.depth * 0.5);
        ctx.fillStyle = accent;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 0.8 + p.depth * 1.4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
    };

    /* Bucle ────────────────────────────────────────────── */

    const frame = (now: number) => {
      if (now - last < (width < 768 ? 32 : 15)) {
        raf = requestAnimationFrame(frame);
        return;
      }
      const dt = Math.min((now - last) / 1000, 1 / 30);
      last = now;
      step(dt);
      draw();
      raf = requestAnimationFrame(frame);
    };

    const start = () => {
      if (running || reduced) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };

    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    // Reconstruye todo (montaje, resize, cambio de preferencia de movimiento)
    const build = () => {
      stop();
      setSize();
      seed();
      ripples.length = 0;
      if (reduced) {
        // Sin animación: simula un rato y dibuja un único cuadro estático
        for (let i = 0; i < 300; i++) step(1 / 60);
        draw();
      } else if (!document.hidden) {
        start();
      }
    };

    /* Eventos ──────────────────────────────────────────── */

    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(build, 180);
    };

    const onMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const onLeave = (e: PointerEvent) => {
      if (!e.relatedTarget) pointer.active = false;
    };

    const onDown = (e: PointerEvent) => {
      ripples.push({
        x: e.clientX,
        y: e.clientY,
        r: 0,
        max: Math.hypot(width, height) * 0.5,
      });
    };

    const onVisibility = () => {
      if (document.hidden) stop();
      else if (!reduced) start();
    };

    const onMotionChange = () => {
      reduced = motionQuery.matches;
      build();
    };

    readTheme();
    const observer = new MutationObserver(() => readTheme());
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "style"],
    });

    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerout", onLeave);
    window.addEventListener("pointerdown", onDown, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    motionQuery.addEventListener("change", onMotionChange);

    build();

    return () => {
      stop();
      clearTimeout(resizeTimer);
      observer.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerout", onLeave);
      window.removeEventListener("pointerdown", onDown);
      document.removeEventListener("visibilitychange", onVisibility);
      motionQuery.removeEventListener("change", onMotionChange);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-0 h-[100dvh] w-screen overflow-hidden opacity-40 md:opacity-80 md:[mask-image:linear-gradient(to_right,black,rgba(0,0,0,.4)_25%,rgba(0,0,0,.4)_75%,black)]"
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 block h-full w-full"
      />
    </div>
  );
}