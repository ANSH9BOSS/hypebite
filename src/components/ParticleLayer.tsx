import { memo, useEffect, useRef } from 'react';
import type { ParticleConfig } from '../config/services';

export interface ParticleLayerProps {
  config: ParticleConfig;
  serviceKey: string;
  paused: boolean;
  reducedMotion: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  phase: number;
  length: number;
  useSecondary: boolean;
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const value = parseInt(clean.length === 3 ? clean.replace(/(.)/g, '$1$1') : clean, 16);
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255];
}

export const ParticleLayer = memo(function ParticleLayer({
  config,
  serviceKey,
  paused,
  reducedMotion,
}: ParticleLayerProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const visibleRef = useRef(true);
  const pausedRef = useRef(paused);
  const loopControlRef = useRef<{ sync: () => void } | null>(null);

  useEffect(() => {
    pausedRef.current = paused;
    loopControlRef.current?.sync();
  }, [paused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        visibleRef.current = entries[0]?.isIntersecting ?? true;
        loopControlRef.current?.sync();
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || reducedMotion) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const isLowPower =
      window.innerWidth < 768 ||
      (typeof navigator !== 'undefined' &&
        typeof navigator.hardwareConcurrency === 'number' &&
        navigator.hardwareConcurrency <= 4);

    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, isLowPower ? 1.25 : 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const count = Math.max(
      12,
      Math.round(config.density * (isLowPower ? 0.42 : 1))
    );
    const primaryRgb = hexToRgb(config.primaryColor);
    const secondaryRgb = hexToRgb(config.secondaryColor);

    const createParticle = (initial = true): Particle => {
      const useSecondary = Math.random() > 0.56;
      if (config.mode === 'dataflow') {
        return {
          x: initial ? Math.random() * width : -60 - Math.random() * 140,
          y: height * 0.14 + Math.random() * height * 0.72,
          vx: (0.85 + Math.random() * 1.45) * config.speed,
          vy: (Math.random() - 0.5) * 0.08,
          size: 1.2 + Math.random() * 1.3,
          alpha: 0.16 + Math.random() * 0.42,
          phase: Math.random() * Math.PI * 2,
          length: 28 + Math.random() * 68,
          useSecondary,
        };
      }

      if (config.mode === 'network') {
        const angle = Math.random() * Math.PI * 2;
        const speed = (0.18 + Math.random() * 0.34) * config.speed;
        return {
          x: width * 0.22 + Math.random() * width * 0.78,
          y: height * 0.08 + Math.random() * height * 0.84,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: 1.5 + Math.random() * 1.8,
          alpha: 0.24 + Math.random() * 0.48,
          phase: Math.random() * Math.PI * 2,
          length: 0,
          useSecondary,
        };
      }

      return {
        x: Math.random() * width,
        y: initial ? Math.random() * height : height + 14,
        vx: (Math.random() - 0.5) * 0.28 * config.speed,
        vy: -(0.16 + Math.random() * 0.38) * config.speed,
        size: 1.3 + Math.random() * 2.2,
        alpha: 0.2 + Math.random() * 0.5,
        phase: Math.random() * Math.PI * 2,
        length: 0,
        useSecondary,
      };
    };

    const particles: Particle[] = Array.from({ length: count }, () =>
      createParticle(true)
    );

    let rafId = 0;
    let fadeIn = 0;
    let lastTs = performance.now();

    const render = (now: number) => {
      rafId = 0;
      if (pausedRef.current || !visibleRef.current) {
        return;
      }

      const dt = Math.min((now - lastTs) / 16.667, 2.2);
      lastTs = now;
      fadeIn = Math.min(1, fadeIn + 0.025 * dt);

      ctx.clearRect(0, 0, width, height);

      if (config.mode === 'network' && !isLowPower) {
        const maxDist = 135;
        ctx.lineWidth = 0.85;
        for (let i = 0; i < particles.length; i++) {
          const a = particles[i];
          for (let j = i + 1; j < particles.length; j++) {
            const b = particles[j];
            const dx = a.x - b.x;
            const dy = a.y - b.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < maxDist * maxDist) {
              const dist = Math.sqrt(distSq);
              const strength = (1 - dist / maxDist) * 0.22 * fadeIn;
              ctx.strokeStyle = `rgba(${primaryRgb[0]}, ${primaryRgb[1]}, ${primaryRgb[2]}, ${strength.toFixed(3)})`;
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.stroke();
            }
          }
        }
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.phase += 0.022 * dt;

        if (config.mode === 'environmental') {
          p.x += (p.vx + Math.sin(p.phase) * 0.24) * dt;
          p.y += p.vy * dt;
          if (p.y < -20 || p.x < -30 || p.x > width + 30) {
            particles[i] = createParticle(false);
            continue;
          }
        } else if (config.mode === 'network') {
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          if (p.x < width * 0.12 || p.x > width - 12) p.vx *= -1;
          if (p.y < 16 || p.y > height - 16) p.vy *= -1;
        } else if (config.mode === 'dataflow') {
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          if (p.x - p.length > width + 20) {
            particles[i] = createParticle(false);
            continue;
          }
        }

        const rgb = p.useSecondary ? secondaryRgb : primaryRgb;
        const pulse = 0.65 + 0.35 * Math.sin(p.phase * 1.4);
        const alpha = p.alpha * pulse * fadeIn;

        if (config.mode === 'dataflow') {
          const grad = ctx.createLinearGradient(p.x - p.length, p.y, p.x, p.y);
          grad.addColorStop(0, `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, 0)`);
          grad.addColorStop(1, `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${alpha.toFixed(3)})`);
          ctx.strokeStyle = grad;
          ctx.lineWidth = p.size;
          ctx.beginPath();
          ctx.moveTo(p.x - p.length, p.y);
          ctx.lineTo(p.x, p.y);
          ctx.stroke();

          ctx.fillStyle = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${Math.min(1, alpha * 1.4).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 0.95, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${(alpha * 0.24).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 3.1, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      rafId = window.requestAnimationFrame(render);
    };

    const syncLoop = () => {
      if (pausedRef.current || !visibleRef.current) {
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
        return;
      }
      if (!rafId) {
        lastTs = performance.now();
        rafId = window.requestAnimationFrame(render);
      }
    };

    loopControlRef.current = { sync: syncLoop };
    syncLoop();

    return () => {
      loopControlRef.current = null;
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('resize', resize);
      ctx.clearRect(0, 0, width, height);
    };
  }, [config, serviceKey, reducedMotion]);

  if (reducedMotion) {
    return null;
  }

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    />
  );
});
