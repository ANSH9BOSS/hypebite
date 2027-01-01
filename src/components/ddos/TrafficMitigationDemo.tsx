import { useEffect, useRef, useState } from 'react';
import { Pause, Play, Shield, Zap } from 'lucide-react';
import { motion } from 'motion/react';

export interface TrafficMitigationDemoProps {
  isDark: boolean;
  reducedMotion: boolean;
}

type TrafficMode = 'normal' | 'flood';

interface PacketParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  malicious: boolean;
  blocked: boolean;
  alpha: number;
}

interface BlockRipple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

const REVEAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function TrafficMitigationDemo({
  isDark,
  reducedMotion,
}: TrafficMitigationDemoProps) {
  const [mode, setMode] = useState<TrafficMode>('flood');
  const [isPaused, setIsPaused] = useState<boolean>(reducedMotion);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const modeRef = useRef<TrafficMode>(mode);
  const isDarkRef = useRef<boolean>(isDark);
  const isPausedRef = useRef<boolean>(isPaused);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    isDarkRef.current = isDark;
  }, [isDark]);

  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 800;
    let height = 300;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const syncSize = () => {
      const rect = wrap.getBoundingClientRect();
      width = Math.max(300, Math.floor(rect.width));
      height = Math.max(240, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    syncSize();

    const ro = new ResizeObserver(syncSize);
    ro.observe(wrap);

    const particles: PacketParticle[] = [];
    const ripples: BlockRipple[] = [];

    const spawnPacket = (prewarm = false) => {
      const currentMode = modeRef.current;
      const maliciousProb = currentMode === 'flood' ? 0.56 : 0.22;
      const malicious = Math.random() < maliciousProb;
      const shieldX = width * 0.5;
      const startX = prewarm
        ? Math.random() * (malicious ? shieldX - 24 : width - 32)
        : -10;
      const centerY = height * 0.5;
      const spreadY = height * 0.36;
      const y = centerY + (Math.random() - 0.5) * 2 * spreadY;
      const speed = malicious
        ? 115 + Math.random() * 85
        : 95 + Math.random() * 55;

      particles.push({
        x: startX,
        y,
        vx: speed,
        vy: (centerY - y) * 0.08 + (Math.random() - 0.5) * 14,
        radius: malicious ? 3.2 + Math.random() * 1.4 : 2.8 + Math.random() * 1.2,
        malicious,
        blocked: false,
        alpha: 1,
      });
    };

    for (let i = 0; i < 36; i++) {
      spawnPacket(true);
    }

    let isInView = true;
    let isTabVisible = !document.hidden;
    let frameId = 0;
    let lastTime = performance.now();
    let spawnAccumulator = 0;
    let scanPhase = 0;

    const drawFrame = (dt: number) => {
      const dark = isDarkRef.current;
      const shieldX = width * 0.5;
      const serverX = width * 0.87;
      const centerY = height * 0.5;

      ctx.clearRect(0, 0, width, height);

      ctx.strokeStyle = dark
        ? 'rgba(255, 255, 255, 0.055)'
        : 'rgba(9, 9, 9, 0.06)';
      ctx.lineWidth = 1;
      for (let i = -2; i <= 2; i++) {
        const laneY = centerY + i * (height * 0.14);
        ctx.beginPath();
        ctx.moveTo(24, laneY);
        ctx.lineTo(serverX - 26, centerY + i * (height * 0.07));
        ctx.stroke();
      }

      const shieldGrad = ctx.createLinearGradient(
        shieldX - 42,
        0,
        shieldX + 42,
        0
      );
      if (dark) {
        shieldGrad.addColorStop(0, 'rgba(255,255,255,0)');
        shieldGrad.addColorStop(0.5, 'rgba(255,255,255,0.08)');
        shieldGrad.addColorStop(1, 'rgba(255,255,255,0)');
      } else {
        shieldGrad.addColorStop(0, 'rgba(9,9,9,0)');
        shieldGrad.addColorStop(0.5, 'rgba(9,9,9,0.06)');
        shieldGrad.addColorStop(1, 'rgba(9,9,9,0)');
      }
      ctx.fillStyle = shieldGrad;
      ctx.fillRect(shieldX - 42, 18, 84, height - 36);

      ctx.save();
      ctx.strokeStyle = dark
        ? 'rgba(255, 255, 255, 0.42)'
        : 'rgba(9, 9, 9, 0.36)';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.moveTo(shieldX, 24);
      ctx.lineTo(shieldX, height - 24);
      ctx.stroke();
      ctx.restore();

      const scanY = 34 + ((Math.sin(scanPhase) + 1) * 0.5) * (height - 68);
      const scanGrad = ctx.createRadialGradient(
        shieldX,
        scanY,
        2,
        shieldX,
        scanY,
        28
      );
      scanGrad.addColorStop(
        0,
        dark ? 'rgba(255,255,255,0.6)' : 'rgba(9,9,9,0.45)'
      );
      scanGrad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = scanGrad;
      ctx.beginPath();
      ctx.arc(shieldX, scanY, 28, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.fillStyle = dark ? '#171717' : '#ffffff';
      ctx.strokeStyle = dark
        ? 'rgba(255, 255, 255, 0.32)'
        : 'rgba(9, 9, 9, 0.28)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(serverX - 24, centerY - 28, 48, 56, 10);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = dark
        ? 'rgba(255, 255, 255, 0.78)'
        : 'rgba(9, 9, 9, 0.78)';
      for (let r = -1; r <= 1; r++) {
        ctx.fillRect(serverX - 13, centerY + r * 12 - 2, 26, 4);
      }
      ctx.restore();

      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        if (!isPausedRef.current) {
          rp.radius += dt * 44;
          rp.alpha -= dt * 1.9;
        }
        if (rp.alpha <= 0 || rp.radius >= rp.maxRadius) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.strokeStyle = `rgba(239, 68, 68, ${Math.max(0, rp.alpha * 0.65)})`;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.radius, 0, Math.PI * 2);
        ctx.stroke();
      }

      if (!isPausedRef.current) {
        scanPhase += dt * 1.65;
        const rate = modeRef.current === 'flood' ? 28 : 13;
        spawnAccumulator += dt * rate;
        while (spawnAccumulator >= 1 && particles.length < 78) {
          spawnPacket(false);
          spawnAccumulator -= 1;
        }
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        if (!isPausedRef.current) {
          if (!p.blocked) {
            p.x += p.vx * dt;
            if (!p.malicious && p.x > shieldX) {
              p.y += (centerY - p.y) * Math.min(1, dt * 2.4);
            } else {
              p.y += p.vy * dt;
            }

            if (p.malicious && p.x >= shieldX - 4) {
              p.blocked = true;
              p.vx = -22 - Math.random() * 24;
              p.vy = (Math.random() - 0.5) * 65;
              if (ripples.length < 18) {
                ripples.push({
                  x: shieldX,
                  y: p.y,
                  radius: 3,
                  maxRadius: 20 + Math.random() * 10,
                  alpha: 0.9,
                });
              }
            }
          } else {
            p.x += p.vx * dt;
            p.y += p.vy * dt;
            p.alpha -= dt * 2.6;
          }

          if (!p.malicious && p.x >= serverX - 18) {
            p.alpha -= dt * 4.5;
          }
        }

        if (p.alpha <= 0.02 || p.x > width + 20 || p.y < -20 || p.y > height + 20) {
          particles.splice(i, 1);
          continue;
        }

        const fill = p.malicious
          ? `rgba(239, 68, 68, ${Math.min(1, p.alpha * 0.9)})`
          : dark
            ? `rgba(244, 244, 245, ${Math.min(1, p.alpha * 0.92)})`
            : `rgba(20, 20, 24, ${Math.min(1, p.alpha * 0.88)})`;

        ctx.strokeStyle = p.malicious
          ? `rgba(239, 68, 68, ${Math.max(0, p.alpha * 0.35)})`
          : dark
            ? `rgba(255, 255, 255, ${Math.max(0, p.alpha * 0.25)})`
            : `rgba(9, 9, 9, ${Math.max(0, p.alpha * 0.22)})`;
        ctx.lineWidth = p.radius * 0.85;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x - (p.blocked ? -6 : 14), p.y);
        ctx.stroke();

        ctx.fillStyle = fill;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = () => {
      if (!isInView || !isTabVisible) return;
      const now = performance.now();
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      drawFrame(dt);
      frameId = window.requestAnimationFrame(tick);
    };

    const start = () => {
      window.cancelAnimationFrame(frameId);
      lastTime = performance.now();
      tick();
    };
    const stop = () => {
      window.cancelAnimationFrame(frameId);
    };

    const io = new IntersectionObserver(
      (entries) => {
        const visible = Boolean(entries[0]?.isIntersecting);
        if (visible !== isInView) {
          isInView = visible;
          if (isInView && isTabVisible) start();
          else stop();
        }
      },
      { threshold: 0.05 }
    );
    io.observe(wrap);

    const onVis = () => {
      isTabVisible = !document.hidden;
      if (isTabVisible && isInView) start();
      else stop();
    };
    document.addEventListener('visibilitychange', onVis);

    start();

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  return (
    <section
      aria-labelledby="traffic-visualization-heading"
      className="relative border-t border-[var(--border-color)] bg-[var(--bg-secondary)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: reducedMotion ? 0.16 : 0.5, ease: REVEAL_EASE }}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[var(--text-secondary)]">
              ILLUSTRATIVE DEMONSTRATION
            </p>
            <h2
              id="traffic-visualization-heading"
              className="font-display mt-2.5 text-[clamp(1.75rem,3.2vw,2.45rem)] font-extrabold tracking-tight text-[var(--text-primary)] [text-wrap:balance]"
            >
              How Malicious Traffic Is Filtered
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[var(--text-secondary)]">
              Watch how incoming traffic approaches the protection layer:
              legitimate requests continue cleanly toward your server while
              malicious packets are intercepted and dropped.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div
              role="group"
              aria-label="Simulated traffic level"
              className="inline-flex items-center rounded-lg border border-[var(--border-color)] bg-[var(--bg-card)] p-1"
            >
              <button
                type="button"
                onClick={() => setMode('normal')}
                className={`accent-focus-ring cursor-pointer whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                  mode === 'normal'
                    ? 'bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                Normal Load
              </button>
              <button
                type="button"
                onClick={() => setMode('flood')}
                className={`accent-focus-ring inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                  mode === 'flood'
                    ? 'bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Zap className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Simulated Flood</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              aria-label={
                isPaused ? 'Resume demonstration' : 'Pause demonstration'
              }
              className="accent-focus-ring inline-flex h-9 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-[var(--border-color)] bg-[var(--bg-card)] px-3 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-elevated)]"
            >
              {isPaused ? (
                <>
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Play</span>
                </>
              ) : (
                <>
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Pause</span>
                </>
              )}
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: reducedMotion ? 0.16 : 0.55,
            delay: reducedMotion ? 0 : 0.08,
            ease: REVEAL_EASE,
          }}
          className="mt-8 overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--bg-main)] shadow-[var(--shadow-card)]"
        >
          <div className="grid grid-cols-3 border-b border-[var(--border-color)] bg-[var(--bg-card)] px-4 py-3 text-[11px] font-semibold tracking-[0.08em] text-[var(--text-secondary)] sm:px-6">
            <span>INCOMING TRAFFIC</span>
            <span className="flex items-center justify-center gap-1.5 text-[var(--text-primary)]">
              <Shield className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>PROTECTION LAYER</span>
            </span>
            <span className="text-right">PROTECTED SERVER</span>
          </div>

          <div
            ref={wrapRef}
            className="relative h-[250px] w-full sm:h-[290px]"
          >
            <canvas
              ref={canvasRef}
              className="block h-full w-full"
              aria-label="Illustrative animation showing legitimate neutral traffic passing through the protection layer while malicious red traffic is filtered out."
            />
          </div>

          <div className="flex flex-col items-start justify-between gap-3 border-t border-[var(--border-color)] bg-[var(--bg-card)] px-4 py-3.5 text-xs text-[var(--text-secondary)] sm:flex-row sm:items-center sm:px-6">
            <div className="flex flex-wrap items-center gap-5">
              <span className="inline-flex items-center gap-2 font-medium text-[var(--text-primary)]">
                <span
                  aria-hidden="true"
                  className="inline-block h-2.5 w-2.5 rounded-full bg-[var(--text-primary)]"
                />
                Legitimate Traffic (Forwarded)
              </span>
              <span className="inline-flex items-center gap-2 font-medium text-[var(--text-primary)]">
                <span
                  aria-hidden="true"
                  className="inline-block h-2.5 w-2.5 rounded-full bg-[#ef4444]"
                />
                Malicious Traffic (Filtered)
              </span>
            </div>
            <p className="text-[11.5px] text-[var(--text-muted)]">
              Illustrative visualization only — does not reflect live network
              activity.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
