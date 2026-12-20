import {motion} from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  CircuitBoard,
  Cpu,
  Home,
  Radio,
  Terminal,
} from 'lucide-react';
import {portfolioConfig, type ServiceItem} from '../config/portfolio';
import {useLanguage} from '../context/LanguageContext';

const SERVICE_ICONS: Record<ServiceItem['iconKey'], typeof Cpu> = {
  cpu: Cpu,
  terminal: Terminal,
  circuit: CircuitBoard,
  home: Home,
  bot: Bot,
  radio: Radio,
};

interface ServicesProps {
  onSelectService: (serviceTitle: string) => void;
}

export function Services({onSelectService}: ServicesProps) {
  const {language, isRTL} = useLanguage();
  const copy = portfolioConfig.locales[language].services;
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  return (
    <section
      id="services"
      className="relative border-t border-white/[0.07] bg-[#080808] py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[360px] w-[720px] -translate-x-1/2 rounded-full bg-[#E50914]/[0.06] blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-6 md:px-10">
        <motion.div
          key={`services-head-${language}`}
          initial={{opacity: 0, y: 18}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.25}}
          transition={{duration: 0.7, ease: [0.16, 1, 0.3, 1]}}
          className="max-w-2xl"
        >
          <p className="rtl-reset-tracking mb-3 font-mono text-xs font-medium tracking-[0.22em] text-[#FF2A2A] uppercase">
            {copy.kicker}
          </p>
          <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.12] tracking-[-0.025em] text-white">
            {copy.title}
          </h2>
          <p className="mt-4 text-[15px] leading-[1.75] text-[#A1A1AA]">
            {copy.subtitle}
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {portfolioConfig.services.map((service, idx) => {
            const Icon = SERVICE_ICONS[service.iconKey];
            const serviceTitle = service.title[language];
            return (
              <motion.div
                key={service.index}
                initial={{opacity: 0, y: 22}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.2}}
                transition={{
                  duration: 0.6,
                  delay: (idx % 3) * 0.07,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group relative flex flex-col overflow-hidden rounded-lg border border-white/[0.08] bg-[#151515] p-7 transition-all duration-300 hover:border-[#E50914]/55 hover:shadow-[0_24px_60px_-28px_rgba(229,9,20,0.3)]"
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -top-12 h-32 w-32 rounded-full bg-[#E50914]/0 blur-2xl transition-colors duration-300 group-hover:bg-[#E50914]/15 ${
                    isRTL ? '-left-12' : '-right-12'
                  }`}
                />

                <div className="relative flex items-center justify-between">
                  <span className="font-mono text-xs font-medium text-[#E50914] tabular-nums">
                    {service.index}.
                  </span>
                  <Icon className="h-5 w-5 text-white/75 transition-colors duration-200 group-hover:text-[#FF2A2A]" />
                </div>

                <h3 className="relative mt-6 font-display text-xl font-semibold text-white">
                  {serviceTitle}
                </h3>

                <p className="relative mt-3 text-sm leading-[1.75] text-[#A1A1AA]">
                  {service.description[language]}
                </p>

                <p className="relative mb-6 mt-5 font-mono text-[11px] leading-relaxed text-white/60">
                  {service.deliverables[language]}
                </p>

                <div className="relative mt-auto border-t border-white/[0.08] pt-5">
                  <button
                    type="button"
                    onClick={() =>
                      onSelectService(`${copy.inquiryPrefix}: ${serviceTitle}`)
                    }
                    className="rtl-reset-tracking inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-white transition-colors hover:text-[#FF2A2A] cursor-pointer"
                  >
                    <span>{copy.cta}</span>
                    <ArrowIcon
                      className={`h-3.5 w-3.5 text-[#E50914] transition-transform duration-200 ${
                        isRTL
                          ? 'group-hover:-translate-x-1'
                          : 'group-hover:translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
