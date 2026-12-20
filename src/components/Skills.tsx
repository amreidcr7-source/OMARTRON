import {motion} from 'framer-motion';
import {
  Bot,
  CircuitBoard,
  Code2,
  Cpu,
  Layers,
  Microchip,
  Radar,
  Wifi,
  Wrench,
  Zap,
} from 'lucide-react';
import {portfolioConfig, type SkillItem} from '../config/portfolio';
import {useLanguage} from '../context/LanguageContext';

const SKILL_ICONS: Record<SkillItem['iconKey'], typeof Cpu> = {
  cpu: Cpu,
  code: Code2,
  circuit: CircuitBoard,
  zap: Zap,
  layers: Layers,
  radar: Radar,
  bot: Bot,
  wifi: Wifi,
  microchip: Microchip,
  wrench: Wrench,
};

export function Skills() {
  const {language, isRTL} = useLanguage();
  const copy = portfolioConfig.locales[language].skills;

  return (
    <section
      id="skills"
      className="relative border-t border-white/[0.07] bg-[#111111] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <motion.div
            key={`skills-head-${language}`}
            initial={{opacity: 0, y: 18}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.25}}
            transition={{duration: 0.7, ease: [0.16, 1, 0.3, 1]}}
          >
            <p className="rtl-reset-tracking mb-3 font-mono text-xs font-medium tracking-[0.22em] text-[#FF2A2A] uppercase">
              {copy.kicker}
            </p>
            <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.12] tracking-[-0.025em] text-white">
              {copy.title}
            </h2>
          </motion.div>

          <p className="max-w-md text-sm leading-[1.75] text-[#A1A1AA]">
            {copy.subtitlePrefix}{' '}
            <span dir="ltr" className="inline-block font-mono text-white/80">
              portfolio.ts
            </span>
            .
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {portfolioConfig.skills.map((skill, idx) => {
            const Icon = SKILL_ICONS[skill.iconKey];
            const hasProficiency =
              typeof skill.proficiency === 'number' &&
              skill.proficiency >= 0 &&
              skill.proficiency <= 100;

            return (
              <motion.div
                key={skill.id}
                initial={{opacity: 0, y: 20}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.2}}
                transition={{
                  duration: 0.55,
                  delay: (idx % 5) * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-lg border border-white/[0.08] bg-[#151515] p-5 transition-all duration-300 hover:border-[#E50914]/55 hover:bg-[#181818]"
              >
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 top-0 h-[1.5px] scale-x-0 bg-gradient-to-r from-[#E50914] to-[#FF2A2A] transition-transform duration-300 ease-out group-hover:scale-x-100 ${
                    isRTL ? 'origin-right' : 'origin-left'
                  }`}
                />

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <Icon className="h-5 w-5 text-[#E50914] transition-transform duration-200 group-hover:scale-110" />
                    <span className="rtl-reset-tracking font-mono text-[10px] tracking-[0.16em] text-[#A1A1AA] uppercase">
                      {skill.group[language]}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-base font-semibold text-white">
                    {skill.name[language]}
                  </h3>
                  <p className="mt-2 text-xs leading-[1.7] text-[#A1A1AA]">
                    {skill.description[language]}
                  </p>
                </div>

                <div className="mt-5 border-t border-white/[0.06] pt-3">
                  {hasProficiency ? (
                    <div className="space-y-2">
                      <div className="rtl-reset-tracking flex items-center justify-between font-mono text-[10px] tracking-[0.14em] text-[#A1A1AA]">
                        <span>{copy.configured}</span>
                        <span className="text-white tabular-nums">{skill.proficiency}%</span>
                      </div>
                      <div className="h-[2px] w-full overflow-hidden bg-white/10">
                        <motion.div
                          initial={{scaleX: 0}}
                          whileInView={{scaleX: (skill.proficiency ?? 0) / 100}}
                          viewport={{once: true}}
                          transition={{duration: 0.9, ease: [0.16, 1, 0.3, 1]}}
                          style={{transformOrigin: isRTL ? 'right' : 'left'}}
                          className="h-full w-full bg-gradient-to-r from-[#E50914] to-[#FF2A2A]"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between">
                      <span className="rtl-reset-tracking font-mono text-[10px] tracking-[0.14em] text-white/50 uppercase">
                        {copy.coreStack}
                      </span>
                      <span
                        aria-hidden="true"
                        className="h-[2px] w-8 bg-white/15 transition-colors duration-300 group-hover:bg-[#E50914]"
                      />
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
