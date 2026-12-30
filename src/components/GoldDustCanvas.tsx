import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  radius: number;
  vx: number;
  vy: number;
  alpha: number;
  phase: number;
  speed: number;
  kind: 'mote' | 'sparkle' | 'petal';
  rotation: number;
  vRot: number;
}

export function GoldDustCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let particles: Particle[] = [];

    const setup = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(68, Math.max(30, Math.floor((width * height) / 26000)));
      particles = Array.from({ length: count }, (_, idx) => {
        const kind: Particle['kind'] =
          idx % 7 === 0 ? 'sparkle' : idx % 9 === 0 ? 'petal' : 'mote';
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          radius:
            kind === 'sparkle'
              ? 3.2 + Math.random() * 2.4
              : kind === 'petal'
                ? 4.2 + Math.random() * 2.5
                : 0.9 + Math.random() * 1.9,
          vx: (Math.random() - 0.5) * 0.28,
          vy: kind === 'petal' ? 0.14 + Math.random() * 0.24 : -0.14 - Math.random() * 0.3,
          alpha: kind === 'sparkle' ? 0.35 + Math.random() * 0.45 : 0.24 + Math.random() * 0.42,
          phase: Math.random() * Math.PI * 2,
          speed: 0.012 + Math.random() * 0.02,
          kind,
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.015,
        };
      });
    };

    const drawSparkle = (x: number, y: number, r: number, alpha: number, rot: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.fillStyle = `rgba(214, 176, 94, ${alpha})`;
      ctx.beginPath();
      for (let i = 0; i < 4; i++) {
        const angle = (i * Math.PI) / 2;
        const nextAngle = angle + Math.PI / 4;
        ctx.lineTo(Math.cos(angle) * r, Math.sin(angle) * r);
        ctx.lineTo(Math.cos(nextAngle) * (r * 0.22), Math.sin(nextAngle) * (r * 0.22));
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const drawPetal = (x: number, y: number, r: number, alpha: number, rot: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.fillStyle = `rgba(229, 198, 152, ${alpha * 0.55})`;
      ctx.strokeStyle = `rgba(198, 162, 89, ${alpha * 0.7})`;
      ctx.lineWidth = 0.65;
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 0.52, r, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    };

    const draw = () => {
      if (document.hidden) {
        animationId = window.requestAnimationFrame(draw);
        return;
      }

      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.phase += p.speed;
        p.rotation += p.vRot;
        p.x += p.vx + Math.sin(p.phase) * 0.2;
        p.y += p.vy;

        if (p.vy < 0 && p.y < -18) {
          p.y = height + 18;
          p.x = Math.random() * width;
        } else if (p.vy > 0 && p.y > height + 18) {
          p.y = -18;
          p.x = Math.random() * width;
        }
        if (p.x < -18) p.x = width + 18;
        if (p.x > width + 18) p.x = -18;

        const twinkle = p.alpha * (0.45 + 0.55 * Math.sin(p.phase * 1.8));

        if (p.kind === 'sparkle') {
          drawSparkle(p.x, p.y, p.radius, twinkle, p.rotation);
        } else if (p.kind === 'petal') {
          drawPetal(p.x, p.y, p.radius, twinkle, p.rotation);
        } else {
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 3.6);
          grad.addColorStop(0, `rgba(212, 174, 92, ${twinkle})`);
          grad.addColorStop(0.5, `rgba(232, 206, 146, ${twinkle * 0.45})`);
          grad.addColorStop(1, 'rgba(232, 206, 146, 0)');

          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius * 3.6, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      animationId = window.requestAnimationFrame(draw);
    };

    setup();
    draw();
    window.addEventListener('resize', setup, { passive: true });

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener('resize', setup);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 opacity-90 no-print"
    />
  );
}
