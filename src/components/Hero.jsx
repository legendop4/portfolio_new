import React, { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { playClickFx, playHoverFx } from '../utils/audio';

export default function Hero({ openResumeModal }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const mouse = { x: null, y: null, radius: 180 };

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const particleCount = 140;
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      radius: Math.random() * 1.5 + 0.5,
      opacity: Math.random() * 0.5 + 0.25,
      baseRadius: Math.random() * 1.5 + 0.5,
    }));

    const grainCanvas = document.createElement('canvas');
    grainCanvas.width = 256;
    grainCanvas.height = 256;
    const grainCtx = grainCanvas.getContext('2d');

    const generateGrain = () => {
      const imageData = grainCtx.createImageData(256, 256);
      for (let i = 0; i < imageData.data.length; i += 4) {
        const v = Math.random() * 255;
        imageData.data[i] = v;
        imageData.data[i + 1] = v;
        imageData.data[i + 2] = v;
        imageData.data[i + 3] = 16;
      }
      grainCtx.putImageData(imageData, 0, 0);
    };
    generateGrain();

    let frameCount = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Deep obsidian base
      ctx.fillStyle = '#060b11';
      ctx.fillRect(0, 0, width, height);

      // Electric Teal Radial Gradient
      const gradient1 = ctx.createRadialGradient(width * 0.75, height * 0.2, 0, width * 0.75, height * 0.2, width * 0.55);
      gradient1.addColorStop(0, 'rgba(0, 245, 212, 0.12)');
      gradient1.addColorStop(1, 'transparent');
      ctx.fillStyle = gradient1;
      ctx.fillRect(0, 0, width, height);

      // Azure Blue Radial Gradient
      const gradient2 = ctx.createRadialGradient(width * 0.2, height * 0.75, 0, width * 0.2, height * 0.75, width * 0.5);
      gradient2.addColorStop(0, 'rgba(0, 180, 216, 0.1)');
      gradient2.addColorStop(1, 'transparent');
      ctx.fillStyle = gradient2;
      ctx.fillRect(0, 0, width, height);

      // Update & draw particles
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        let pRadius = p.baseRadius;
        if (mouse.x !== null && mouse.y !== null) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < mouse.radius) {
            pRadius = p.baseRadius + (1 - dist / mouse.radius) * 3;

            ctx.beginPath();
            ctx.moveTo(mouse.x, mouse.y);
            ctx.lineTo(p.x, p.y);
            const lineOpacity = (1 - dist / mouse.radius) * 0.55;
            ctx.strokeStyle = `rgba(0, 245, 212, ${lineOpacity})`;
            ctx.lineWidth = 1.2;
            ctx.stroke();
          }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, pRadius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 245, 212, ${p.opacity})`;
        ctx.fill();
      }

      // Inter-particle connection lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          let maxDist = 90;
          if (mouse.x !== null && mouse.y !== null) {
            const mDist1 = Math.hypot(mouse.x - particles[i].x, mouse.y - particles[i].y);
            if (mDist1 < mouse.radius) maxDist = 140;
          }

          if (dist < maxDist) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            const opacity = 0.08 * (1 - dist / maxDist);
            ctx.strokeStyle = `rgba(0, 245, 212, ${opacity})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      if (frameCount % 6 === 0) generateGrain();
      const pattern = ctx.createPattern(grainCanvas, 'repeat');
      if (pattern) {
        ctx.fillStyle = pattern;
        ctx.fillRect(0, 0, width, height);
      }

      frameCount++;
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section id="top" aria-label="Intro" className="relative flex min-h-[85vh] items-center overflow-hidden py-24 md:py-32">
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-0" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-[#060b11] z-[1] pointer-events-none" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 md:px-8 pointer-events-none">
        <div className="pointer-events-auto inline-block">
          <span className="glass-panel inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-[13px] font-medium text-foreground/90">
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00f5d4]/50"></span>
              <span className="relative inline-flex size-2 rounded-full bg-[#00f5d4]"></span>
            </span>
            {portfolioData.personal.status} 👋
          </span>
        </div>

        <h1 className="mt-6 font-display text-[clamp(2.75rem,8.5vw,7rem)] font-extrabold leading-[1.04] tracking-[-0.03em] pointer-events-auto">
          Shivam Sharma
          <span className="text-gradient block pb-1 pl-[0.04em]">
            {portfolioData.personal.title}
          </span>
        </h1>

        <p className="mt-5 max-w-[48ch] text-base leading-relaxed text-muted-foreground md:text-lg pointer-events-auto">
          I build enterprise security labs, tune real-time intrusion detection systems, and automate threat triage pipelines. Then I make the dashboard feel alive.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4 pointer-events-auto">
          <div className="inline-flex">
            <a
              href="#contact"
              onMouseEnter={playHoverFx}
              onClick={playClickFx}
              className="group inline-flex h-12 items-center gap-3 rounded-full bg-white px-6 pr-2 text-[15px] font-semibold text-black transition-transform duration-150 active:scale-[0.97] hover:bg-white/90"
            >
              Get in touch
              <span className="flex size-8 items-center justify-center rounded-full bg-black/10 transition-transform duration-200 group-hover:-translate-y-px group-hover:translate-x-0.5">
                <ArrowUpRight className="size-4" />
              </span>
            </a>
          </div>

          <span className="conic-border-glow">
            <button
              onClick={() => {
                playClickFx();
                openResumeModal();
              }}
              onMouseEnter={playHoverFx}
              className="relative h-12 rounded-full px-6 text-[15px] font-semibold text-foreground hover:opacity-90 active:scale-[0.97] transition-all duration-150"
            >
              Resume
            </button>
          </span>
        </div>
      </div>
    </section>
  );
}
