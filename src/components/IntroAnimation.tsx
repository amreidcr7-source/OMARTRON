import {useEffect, useRef, useState} from 'react';
import {AnimatePresence, motion} from 'framer-motion';
import {CpuEmblem} from './CpuEmblem';
import {portfolioConfig} from '../config/portfolio';
import {useLanguage} from '../context/LanguageContext';

interface IntroAnimationProps {
  isOpen: boolean;
  onComplete: () => void;
}

const TOTAL_DURATION_MS = 4200;

export function IntroAnimation({isOpen, onComplete}: IntroAnimationProps) {
  const {language, isRTL} = useLanguage();
  const copy = portfolioConfig.locales[language];
  const typingPhrase = copy.introInitText;

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [phase, setPhase] = useState<'boot' | 'reveal' | 'exit'>('boot');

  // Lock body scroll while intro overlay is active
  useEffect(() => {
    if (!isOpen) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen]);

  // Ambient red particles & thin circuit lines emerging from darkness
  useEffect(() => {
    if (!isOpen) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animFrame = 0;
    const resize = () => {
      canvas.width = window.innerWidth * Math.min(window.devicePixelRatio || 1, 2);
      canvas.height = window.innerHeight * Math.min(window.devicePixelRatio || 1, 2);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
    };
    resize();
    window.addEventListener('resize', resize);

    const particles = Array.from({length: 48}, () => ({
      angle: Math.random() * Math.PI * 2,
      radius: 40 + Math.random() * Math.max(window.innerWidth, window.innerHeight) * 0.48,
      speed: 0.35 + Math.random() * 0.8,
      size: 1 + Math.random() * 2,
      alpha: 0.18 + Math.random() * 0.55,
    }));

    const startTime = performance.now();

    const draw = (now: number) => {
      const elapsed = (now - startTime) / 1000;
      const w = canvas.width;
      const h = canvas.height;
      const cx = w / 2;
      const cy = h / 2;

      ctx.clearRect(0, 0, w, h);

      const traceProgress = Math.min(1, elapsed / 1.4);
      const branches = 12;
      ctx.save();
      ctx.lineWidth = Math.max(1, window.devicePixelRatio ? 1.2 : 1);
      for (let i = 0; i < branches; i++) {
        const angle = (i / branches) * Math.PI * 2 + Math.PI / 12;
        const maxLen = Math.min(w, h) * (i % 2 === 0 ? 0.48 : 0.34);
        const len = maxLen * traceProgress;
        const midLen = len * 0.52;
        const bendAngle = angle + (i % 2 === 0 ? 0.12 : -0.12);

        const x1 = cx + Math.cos(angle) * 48;
        const y1 = cy + Math.sin(angle) * 48;
        const xm = cx + Math.cos(angle) * midLen;
        const ym = cy + Math.sin(angle) * midLen;
        const x2 = cx + Math.cos(bendAngle) * len;
        const y2 = cy + Math.sin(bendAngle) * len;

        ctx.strokeStyle = `rgba(229, 9, 20, ${0.22 * traceProgress})`;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(xm, ym);
        ctx.lineTo(x2, y2);
        ctx.stroke();

        const pulseT = (elapsed * 0.85 + i * 0.17) % 1;
        const px =
          pulseT < 0.5
            ? x1 + (xm - x1) * (pulseT * 2)
            : xm + (x2 - xm) * ((pulseT - 0.5) * 2);
        const py =
          pulseT < 0.5
            ? y1 + (ym - y1) * (pulseT * 2)
            : ym + (y2 - ym) * ((pulseT - 0.5) * 2);

        ctx.fillStyle = `rgba(255, 42, 42, ${0.85 * traceProgress})`;
        ctx.beginPath();
        ctx.arc(px, py, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      for (const p of particles) {
        const curRadius = p.radius + Math.sin(elapsed * 0.6 + p.angle) * 14;
        const curAngle = p.angle + elapsed * 0.04 * p.speed;
        const px = cx + Math.cos(curAngle) * curRadius;
        const py = cy + Math.sin(curAngle) * curRadius;

        ctx.fillStyle = `rgba(255, 42, 42, ${p.alpha * Math.min(1, elapsed / 0.9)})`;
        ctx.beginPath();
        ctx.arc(px, py, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      animFrame = requestAnimationFrame(draw);
    };

    animFrame = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animFrame);
      window.removeEventListener('resize', resize);
    };
  }, [isOpen]);

  // Sequenced timeline: 0 -> 100%, bilingual typing text, name reveal, curtain exit
  useEffect(() => {
    if (!isOpen) return;

    setProgress(0);
    setTypedText('');
    setPhase('boot');

    const start = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / 2100) * 100));
      setProgress(pct);

      const chars = Math.min(
        typingPhrase.length,
        Math.floor((elapsed / 1200) * typingPhrase.length),
      );
      setTypedText(typingPhrase.slice(0, chars));

      if (elapsed < 2250) {
        frameId = requestAnimationFrame(tick);
      } else {
        setProgress(100);
        setTypedText(typingPhrase);
      }
    };

    frameId = requestAnimationFrame(tick);

    const revealTimer = window.setTimeout(() => {
      setPhase('reveal');
    }, 2150);

    const exitTimer = window.setTimeout(() => {
      setPhase('exit');
    }, TOTAL_DURATION_MS - 500);

    const doneTimer = window.setTimeout(() => {
      onComplete();
    }, TOTAL_DURATION_MS);

    return () => {
      cancelAnimationFrame(frameId);
      window.clearTimeout(revealTimer);
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [isOpen, onComplete, typingPhrase]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={copy.introAriaLabel}
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#080808]"
          initial={{opacity: 1}}
          exit={{opacity: 0, transition: {duration: 0.45, ease: [0.16, 1, 0.3, 1]}}}
        >
          {/* Curtain reveal panels */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-[#080808]"
            animate={phase === 'exit' ? {y: '-100%'} : {y: '0%'}}
            transition={{duration: 0.65, ease: [0.76, 0, 0.24, 1]}}
          />
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-[#080808]"
            animate={phase === 'exit' ? {y: '100%'} : {y: '0%'}}
            transition={{duration: 0.65, ease: [0.76, 0, 0.24, 1]}}
          />

          {/* Radial crimson core light */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            initial={{opacity: 0}}
            animate={phase === 'exit' ? {opacity: 0} : {opacity: 1}}
            transition={{duration: 1.0}}
            style={{
              background:
                'radial-gradient(circle at center, rgba(229,9,20,0.20) 0%, rgba(229,9,20,0.05) 30%, rgba(8,8,8,0) 68%)',
            }}
          />

          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
          />

          {/* Skip Intro button (logical end corner for LTR/RTL) */}
          <button
            type="button"
            onClick={onComplete}
            className="rtl-reset-tracking absolute end-6 top-6 z-20 rounded-sm border border-white/15 bg-black/40 px-4 py-2 font-mono text-[11px] tracking-[0.18em] text-[#A1A1AA] backdrop-blur-md transition-colors hover:border-[#E50914] hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copy.skipIntro}
          </button>

          {/* Center cinematic sequence */}
          <motion.div
            className="relative z-10 flex w-full max-w-3xl flex-col items-center px-6 text-center"
            animate={phase === 'exit' ? {opacity: 0, scale: 1.04} : {opacity: 1, scale: 1}}
            transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
          >
            <motion.div
              className="relative mb-8 flex items-center justify-center"
              animate={phase === 'reveal' ? {scale: 0.82, y: -6} : {scale: 1, y: 0}}
              transition={{duration: 0.7, ease: [0.16, 1, 0.3, 1]}}
            >
              <div
                aria-hidden="true"
                className="absolute h-36 w-36 rounded-full bg-[#E50914]/15 blur-2xl"
              />
              <CpuEmblem className="relative h-24 w-24 sm:h-28 sm:w-28" animated />
            </motion.div>

            <div className="min-h-[140px] flex flex-col items-center justify-center">
              {phase === 'boot' ? (
                <motion.div
                  key="boot-text"
                  initial={{opacity: 0, y: 8}}
                  animate={{opacity: 1, y: 0}}
                  exit={{opacity: 0, y: -10}}
                  className="flex flex-col items-center gap-5"
                >
                  <p className="rtl-reset-tracking font-mono text-xs tracking-[0.32em] text-white/90 sm:text-sm">
                    {typedText}
                    <span className="ms-1 inline-block h-3.5 w-[2px] animate-pulse bg-[#FF2A2A] align-middle" />
                  </p>

                  <div className="flex w-60 flex-col items-center gap-2.5 sm:w-72">
                    <div className="relative h-[2px] w-full overflow-hidden bg-white/10">
                      <motion.div
                        className={`absolute inset-y-0 bg-gradient-to-r from-[#E50914] to-[#FF2A2A] ${
                          isRTL ? 'right-0' : 'left-0'
                        }`}
                        style={{width: `${progress}%`}}
                      />
                    </div>
                    <span className="font-mono text-xs tracking-[0.22em] text-[#A1A1AA] tabular-nums">
                      {String(progress).padStart(2, '0')}%
                    </span>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="reveal-text"
                  initial={{opacity: 0, y: 18}}
                  animate={{opacity: 1, y: 0}}
                  transition={{duration: 0.75, ease: [0.16, 1, 0.3, 1]}}
                  className="relative overflow-hidden px-4 py-2"
                >
                  <div
                    aria-hidden="true"
                    className="animate-light-sweep pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-transparent via-[#FF2A2A]/35 to-transparent"
                  />

                  <h1 className="rtl-reset-tracking font-display text-4xl font-bold tracking-[0.26em] text-white sm:text-6xl md:text-7xl">
                    {copy.shortName}
                  </h1>

                  <motion.div
                    initial={{scaleX: 0, opacity: 0}}
                    animate={{scaleX: 1, opacity: 1}}
                    transition={{duration: 0.65, delay: 0.18, ease: [0.16, 1, 0.3, 1]}}
                    className="mx-auto my-4 h-[1px] w-28 bg-gradient-to-r from-transparent via-[#E50914] to-transparent"
                  />

                  <motion.p
                    initial={{opacity: 0, y: 6}}
                    animate={{opacity: 1, y: 0}}
                    transition={{duration: 0.65, delay: 0.28, ease: [0.16, 1, 0.3, 1]}}
                    className="rtl-reset-tracking font-mono text-[12px] font-medium tracking-[0.26em] text-[#A1A1AA] sm:text-xs"
                  >
                    {copy.introSubtitle}
                  </motion.p>
                </motion.div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
