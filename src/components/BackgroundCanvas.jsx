import { useEffect, useRef } from 'react';

/**
 * Fixed, full-screen animated background.
 * - Particle field with drift + faint connecting lines
 * - Scrolls with the page: scrolling down scales particles up slightly and
 *   shifts the field, giving a subtle "camera moving forward" feel
 * - Respects prefers-reduced-motion (renders a static field)
 * - Pauses when tab is hidden
 * - pointer-events: none — never blocks interaction
 */
export default function BackgroundCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles = [];
    let rafId = null;
    let running = true;
    let scrollProgress = 0;
    let targetScrollProgress = 0;

    const COLORS = {
      dot: '57, 208, 216', // accent2 cyan #39d0d8
      line: '57, 208, 216',
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // fewer particles on small screens
      const density = width < 640 ? 14000 : 10000;
      const count = Math.min(110, Math.max(30, Math.floor((width * height) / density)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.12,
        vy: (Math.random() - 0.5) * 0.12,
        r: 0.6 + Math.random() * 1.4,
        phase: Math.random() * Math.PI * 2,
      }));
    };

    const onScroll = () => {
      const doc = document.documentElement;
      const max = (doc.scrollHeight - window.innerHeight) || 1;
      targetScrollProgress = Math.min(1, Math.max(0, window.scrollY / max));
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${COLORS.dot}, 0.35)`;
        ctx.fill();
      }
    };

    const tick = () => {
      if (!running) return;

      // ease scroll progress toward target so the camera move feels smooth
      scrollProgress += (targetScrollProgress - scrollProgress) * 0.06;

      ctx.clearRect(0, 0, width, height);

      // scroll makes particles drift/scale — subtle "forward" motion
      const scale = 1 + scrollProgress * 0.6;
      const offsetY = scrollProgress * -120;

      for (const p of particles) {
        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          if (p.y > height + 10) p.y = -10;
        }

        // parallax: back-half of the field moves less than front-half
        const depth = 0.5 + (p.r - 0.6) / 2.5; // 0.5 – 1.5
        const px = p.x + (scale - 1) * (p.x - width / 2) * 0.15 * depth;
        const py = p.y + offsetY * (0.3 + depth * 0.4);

        const alpha = 0.22 + depth * 0.16;
        ctx.beginPath();
        ctx.arc(px, py, p.r * (0.8 + depth * 0.4), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${COLORS.dot}, ${alpha})`;
        ctx.fill();
      }

      // connecting lines (subtle)
      const maxDist = width < 640 ? 90 : 120;
      ctx.lineWidth = 0.6;
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist2 = dx * dx + dy * dy;
          if (dist2 < maxDist * maxDist) {
            const dist = Math.sqrt(dist2);
            const opacity = (1 - dist / maxDist) * 0.12;
            ctx.strokeStyle = `rgba(${COLORS.line}, ${opacity})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    resize();
    onScroll();

    // Static frame when reduced-motion is on
    if (prefersReducedMotion) {
      drawStatic();
    } else {
      rafId = requestAnimationFrame(tick);
    }

    window.addEventListener('resize', resize);
    window.addEventListener('scroll', onScroll, { passive: true });

    const onVisibility = () => {
      running = !document.hidden;
      if (running && !prefersReducedMotion) {
        rafId = requestAnimationFrame(tick);
      } else if (!running && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      running = false;
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
    />
  );
}