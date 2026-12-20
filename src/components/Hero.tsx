import {useEffect, useRef} from 'react';
import {motion, useMotionValue, useSpring, useTransform} from 'framer-motion';
import {ArrowDown, ArrowLeft, ArrowRight} from 'lucide-react';
import {portfolioConfig} from '../config/portfolio';
import {useLanguage} from '../context/LanguageContext';
import {MagneticButton} from './MagneticButton';
import {ProfilePhoto} from './ProfilePhoto';

export function Hero() {
  const {language, isRTL} = useLanguage();
  const copy = portfolioConfig.locales[language];

  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-7, 7]), {
    stiffness: 160,
    damping: 20,
  });
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), {
    stiffness: 160,
    damping: 20,
  });

  const handleVisualMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set((event.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const handleVisualLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  // Ambient red particle network behind hero
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let frame = 0;
    const resize = () => {
      const parent = sectionRef.current;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = parent.clientWidth * dpr;
      canvas.height = parent.clientHeight * dpr;
      canvas.style.width = `${parent.clientWidth}px`;
      canvas.style.height = `${parent.clientHeight}px`;
    };
    resize();
    window.addEventListener('resize', resize);

    const nodes = Array.from({length: 28}, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.00018,
      vy: (Math.random() - 0.5) * 0.00018,
      r: 1 + Math.random() * 1.8,
      alpha: 0.2 + Math.random() * 0.45,
    }));

    const render = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > 1) n.vx *= -1;
        if (n.y < 0 || n.y > 1) n.vy *= -1;

        ctx.fillStyle = `rgba(229, 9, 20, ${n.alpha})`;
        ctx.beginPath();
        ctx.arc(n.x * w, n.y * h, n.r, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.lineWidth = 0.7;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = (nodes[i].x - nodes[j].x) * w;
          const dy = (nodes[i].y - nodes[j].y) * h;
          const dist = Math.hypot(dx, dy);
          if (dist < 170) {
            ctx.strokeStyle = `rgba(229, 9, 20, ${(1 - dist / 170) * 0.12})`;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x * w, nodes[i].y * h);
            ctx.lineTo(nodes[j].x * w, nodes[j].y * h);
            ctx.stroke();
          }
        }
      }

      frame = requestAnimationFrame(render);
    };
    frame = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const PrimaryArrow = isRTL ? ArrowLeft : ArrowRight;

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#080808] pt-24 pb-16"
    >
      {/* Subtle circuit grid and atmospheric radial glow */}
      <div
        aria-hidden="true"
        className="bg-circuit-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_78%)]"
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-[12%] h-[520px] w-[520px] rounded-full bg-[#E50914]/[0.13] blur-[120px] ${
          isRTL ? 'left-[-10%]' : 'right-[-10%]'
        }`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-[-8%] h-[380px] w-[380px] rounded-full bg-[#E50914]/[0.07] blur-[110px] ${
          isRTL ? 'right-[-6%]' : 'left-[-6%]'
        }`}
      />

      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-75"
      />

      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[26%] h-[1px] bg-gradient-to-r from-transparent via-[#E50914]/30 to-transparent"
        initial={{opacity: 0, scaleX: 0.4}}
        animate={{opacity: 1, scaleX: 1}}
        transition={{duration: 1.4, ease: [0.16, 1, 0.3, 1]}}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 md:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Typographic Column */}
          <div className="lg:col-span-6">
            <motion.p
              key={`name-${language}`}
              initial={{opacity: 0, y: 12}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.55, ease: [0.16, 1, 0.3, 1]}}
              className="rtl-reset-tracking mb-5 font-mono text-xs font-medium tracking-[0.22em] text-[#FF2A2A] uppercase sm:text-[13px]"
            >
              {copy.fullName}
            </motion.p>

            <motion.h1
              key={`headline-${language}`}
              initial={{opacity: 0, y: 18}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.65, delay: 0.06, ease: [0.16, 1, 0.3, 1]}}
              className={`font-display font-bold text-white ${
                isRTL
                  ? 'text-[clamp(2.9rem,6vw,4.9rem)] leading-[1.15] tracking-normal'
                  : 'text-[clamp(2.85rem,6vw,5.1rem)] leading-[0.98] tracking-[-0.03em]'
              }`}
            >
              <span className="block">{copy.hero.headlineLines[0]}</span>
              <span className="block bg-gradient-to-r from-white via-white to-[#FF2A2A] bg-clip-text text-transparent">
                {copy.hero.headlineLines[1]}
              </span>
            </motion.h1>

            <motion.p
              key={`summary-${language}`}
              initial={{opacity: 0, y: 14}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.65, delay: 0.14, ease: [0.16, 1, 0.3, 1]}}
              className="mt-6 max-w-xl text-base leading-[1.8] text-[#A1A1AA] sm:text-[17px]"
            >
              {copy.hero.summary}
            </motion.p>

            {/* Unboxed disciplines line */}
            <motion.div
              key={`disc-${language}`}
              initial={{opacity: 0, y: 12}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.6, delay: 0.22, ease: [0.16, 1, 0.3, 1]}}
              className="rtl-reset-tracking mt-7 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-white/10 pt-5 font-mono text-[11px] tracking-[0.16em] text-white/75 uppercase sm:text-xs"
            >
              {copy.hero.disciplines.map((item, idx) => (
                <span key={item} className="inline-flex items-center gap-3">
                  <span>{item}</span>
                  {idx < copy.hero.disciplines.length - 1 && (
                    <span aria-hidden="true" className="text-[#E50914]">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </motion.div>

            {/* Action buttons */}
            <motion.div
              initial={{opacity: 0, y: 14}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.65, delay: 0.3, ease: [0.16, 1, 0.3, 1]}}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <MagneticButton>
                <a
                  href="#projects"
                  className="rtl-reset-tracking group inline-flex h-12 items-center gap-2.5 rounded-sm bg-[#E50914] px-7 text-xs font-semibold tracking-[0.15em] uppercase text-white transition-all duration-200 hover:bg-[#FF2A2A] hover:shadow-[0_0_28px_-4px_rgba(229,9,20,0.65)] whitespace-nowrap shrink-0"
                >
                  <span>{copy.hero.exploreProjectsBtn}</span>
                  <PrimaryArrow
                    className={`h-4 w-4 transition-transform duration-200 ${
                      isRTL
                        ? 'group-hover:-translate-x-1'
                        : 'group-hover:translate-x-1'
                    }`}
                  />
                </a>
              </MagneticButton>

              <MagneticButton strength={0.16}>
                <a
                  href="#contact"
                  className="rtl-reset-tracking inline-flex h-12 items-center justify-center rounded-sm border border-white/20 bg-white/[0.02] px-7 text-xs font-semibold tracking-[0.15em] uppercase text-white transition-all duration-200 hover:border-[#E50914] hover:bg-[#E50914]/10 whitespace-nowrap shrink-0"
                >
                  {copy.hero.contactBtn}
                </a>
              </MagneticButton>
            </motion.div>
          </div>

          {/* Personal Portrait Frame Column */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{opacity: 0, scale: 0.94}}
              animate={{opacity: 1, scale: 1}}
              transition={{duration: 0.9, delay: 0.18, ease: [0.16, 1, 0.3, 1]}}
              onMouseMove={handleVisualMove}
              onMouseLeave={handleVisualLeave}
              className="relative mx-auto w-full max-w-[540px] [perspective:1200px]"
            >
              {/* Subtle rotating geometric technical ring behind portrait */}
              <motion.svg
                aria-hidden="true"
                viewBox="0 0 400 400"
                className="pointer-events-none absolute -inset-6 hidden h-[calc(100%+3rem)] w-[calc(100%+3rem)] opacity-35 sm:block"
                animate={{rotate: isRTL ? -360 : 360}}
                transition={{duration: 50, ease: 'linear', repeat: Infinity}}
              >
                <circle
                  cx="200"
                  cy="200"
                  r="188"
                  fill="none"
                  stroke="rgba(255,255,255,0.14)"
                  strokeWidth="0.7"
                  strokeDasharray="4 10"
                />
                <circle
                  cx="200"
                  cy="200"
                  r="174"
                  fill="none"
                  stroke="rgba(229,9,20,0.48)"
                  strokeWidth="1"
                  strokeDasharray="24 96"
                />
              </motion.svg>

              {/* 3D-tilting Personal Photo Frame */}
              <motion.div
                style={{
                  rotateX,
                  rotateY,
                  transformStyle: 'preserve-3d',
                }}
                className="group relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-white/15 bg-[#0e0e0e] shadow-[0_32px_80px_-20px_rgba(0,0,0,0.92),0_0_55px_-24px_rgba(229,9,20,0.4)] transition-colors duration-300 hover:border-[#E50914]/70 hover:shadow-[0_32px_80px_-20px_rgba(0,0,0,0.95),0_0_65px_-18px_rgba(229,9,20,0.55)] sm:aspect-[5/4]"
              >
                <ProfilePhoto variant="hero" />

                {/* Subtle crimson lighting tint & measured dark scrim */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/80 via-transparent to-[#E50914]/[0.08]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#080808]/35 via-transparent to-[#E50914]/[0.12]"
                />

                {/* Corner registration ticks */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 100 80"
                  className="pointer-events-none absolute inset-0 h-full w-full opacity-60"
                >
                  <path
                    d="M4 10V4H10 M90 4H96V10 M96 70V76H90 M10 76H4V70"
                    fill="none"
                    stroke="#E50914"
                    strokeWidth="0.4"
                  />
                </svg>

                {/* Crimson bottom accent line */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-[#E50914]/85 to-transparent"
                />

                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between px-5 pb-4">
                  <span className="rtl-reset-tracking font-mono text-[11px] font-medium tracking-[0.16em] text-white/90 uppercase">
                    {copy.hero.frameCaption}
                  </span>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Quiet scroll cue */}
        <motion.div
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          transition={{duration: 0.9, delay: 0.75}}
          className="mt-14 hidden items-center justify-between border-t border-white/[0.07] pt-6 sm:flex"
        >
          <span className="rtl-reset-tracking font-mono text-[11px] tracking-[0.16em] text-[#A1A1AA] uppercase">
            {copy.hero.location}
          </span>
          <a
            href="#about"
            aria-label={copy.hero.scroll}
            className="rtl-reset-tracking inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-[#A1A1AA] uppercase transition-colors hover:text-white"
          >
            <span>{copy.hero.scroll}</span>
            <ArrowDown className="h-3.5 w-3.5 text-[#E50914]" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
