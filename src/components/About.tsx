import {useRef} from 'react';
import {motion, useScroll, useTransform} from 'framer-motion';
import {portfolioConfig} from '../config/portfolio';
import {useLanguage} from '../context/LanguageContext';
import {ProfilePhoto} from './ProfilePhoto';

export function About() {
  const {language} = useLanguage();
  const copy = portfolioConfig.locales[language];

  const visualContainerRef = useRef<HTMLDivElement | null>(null);
  const {scrollYProgress} = useScroll({
    target: visualContainerRef,
    offset: ['start end', 'end start'],
  });
  // Subtle GPU-composited vertical parallax on portrait image
  const imageY = useTransform(scrollYProgress, [0, 1], ['-5%', '5%']);

  return (
    <section
      id="about"
      className="relative border-t border-white/[0.07] bg-[#111111] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        {/* Editorial divider marquee ribbon (always LTR track for smooth seamless loop) */}
        <div
          aria-hidden="true"
          dir="ltr"
          className="mb-16 overflow-hidden border-y border-white/[0.06] py-3.5"
        >
          <div className="animate-marquee flex w-max items-center gap-10 whitespace-nowrap font-mono text-[11px] tracking-[0.22em] text-[#A1A1AA]/75 uppercase">
            {Array.from({length: 6}).map((_, i) => (
              <span key={i} className="inline-flex items-center gap-10">
                <span className="rtl-reset-tracking">{copy.about.marquee[0]}</span>
                <span className="text-[#E50914]">·</span>
                <span className="rtl-reset-tracking">{copy.about.marquee[1]}</span>
                <span className="text-[#E50914]">·</span>
                <span className="rtl-reset-tracking">{copy.about.marquee[2]}</span>
                <span className="text-[#E50914]">·</span>
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Large Personal Portrait with subtle parallax & crimson rim lighting */}
          <motion.div
            ref={visualContainerRef}
            initial={{opacity: 0, y: 24}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.25}}
            transition={{duration: 0.8, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-5"
          >
            <div className="group relative h-full min-h-[380px] overflow-hidden rounded-xl border border-white/12 bg-[#080808] shadow-[0_28px_68px_-24px_rgba(0,0,0,0.92),0_0_48px_-26px_rgba(229,9,20,0.35)] transition-colors duration-300 hover:border-[#E50914]/60">
              <motion.div
                style={{y: imageY}}
                className="h-[112%] w-full -mt-[6%]"
              >
                <ProfilePhoto variant="about" />
              </motion.div>

              {/* Measured scrim & crimson rim lighting */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/90 via-[#080808]/15 to-[#E50914]/[0.06]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-[#E50914]/85 to-transparent"
              />

              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="rtl-reset-tracking font-mono text-[11px] tracking-[0.18em] text-white/90 uppercase">
                  {copy.about.badgeLine}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Editorial Narrative */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <motion.div
              key={`about-copy-${language}`}
              initial={{opacity: 0, y: 18}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, amount: 0.25}}
              transition={{duration: 0.7, ease: [0.16, 1, 0.3, 1]}}
            >
              <p className="rtl-reset-tracking mb-3 font-mono text-xs font-medium tracking-[0.22em] text-[#FF2A2A] uppercase">
                {copy.about.kicker}
              </p>
              <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.12] tracking-[-0.025em] text-white">
                {copy.about.title}
              </h2>

              <p className="mt-7 max-w-2xl text-lg leading-[1.78] font-medium text-white/95">
                {copy.about.lead}
              </p>
              <p className="mt-5 max-w-2xl text-[15px] leading-[1.82] text-[#A1A1AA]">
                {copy.about.biography}
              </p>
            </motion.div>

            {/* Hairline-separated engineering pillars */}
            <div className="mt-12 grid grid-cols-1 gap-8 border-t border-white/10 pt-9 sm:grid-cols-3">
              {copy.about.pillars.map((pillar, idx) => (
                <motion.div
                  key={`${language}-${pillar.index}`}
                  initial={{opacity: 0, y: 18}}
                  whileInView={{opacity: 1, y: 0}}
                  viewport={{once: true, amount: 0.25}}
                  transition={{
                    duration: 0.6,
                    delay: idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <span className="font-mono text-xs font-medium text-[#E50914] tabular-nums">
                    {pillar.index}.
                  </span>
                  <h3 className="mt-2 font-display text-base font-semibold text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-[1.7] text-[#A1A1AA]">
                    {pillar.body}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
