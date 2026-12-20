import {useEffect, useState} from 'react';
import {AnimatePresence, motion} from 'framer-motion';
import {Menu, X} from 'lucide-react';
import {portfolioConfig} from '../config/portfolio';
import {useLanguage} from '../context/LanguageContext';

export function Navbar() {
  const {language, setLanguage, isRTL} = useLanguage();
  const copy = portfolioConfig.locales[language];

  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    {id: 'home', label: copy.nav.home, href: '#home'},
    {id: 'about', label: copy.nav.about, href: '#about'},
    {id: 'projects', label: copy.nav.projects, href: '#projects'},
    {id: 'skills', label: copy.nav.skills, href: '#skills'},
    {id: 'services', label: copy.nav.services, href: '#services'},
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ['home', 'about', 'projects', 'skills', 'services', 'contact'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-30% 0px -50% 0px',
        threshold: [0.1, 0.35, 0.6],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'border-b border-white/10 bg-[#080808]/85 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-[1280px] items-center justify-between gap-6 px-6 md:px-10">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#home"
          className="rtl-reset-tracking font-display text-lg font-bold tracking-[0.16em] text-white transition-colors hover:text-[#FF2A2A] whitespace-nowrap shrink-0"
        >
          {copy.shortName}
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-6 md:flex lg:gap-8"
        >
          {navItems.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`rtl-reset-tracking group relative py-2 text-[12px] font-medium tracking-[0.14em] uppercase transition-colors whitespace-nowrap shrink-0 ${
                  isActive ? 'text-white' : 'text-[#A1A1AA] hover:text-white'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-[1.5px] bg-[#E50914] transition-transform duration-300 ease-out ${
                    isRTL ? 'origin-right' : 'origin-left'
                  } ${
                    isActive
                      ? 'scale-x-100'
                      : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Language Switcher (EN | AR) + Primary Contact action */}
        <div className="flex items-center gap-3 shrink-0">
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center rounded-sm border border-white/15 bg-[#111111]/90 p-0.5 font-mono text-[11px] font-semibold"
          >
            <button
              type="button"
              onClick={() => setLanguage('en')}
              aria-pressed={language === 'en'}
              className={`rounded-[2px] px-2.5 py-1.5 leading-none transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                language === 'en'
                  ? 'bg-[#E50914] text-white'
                  : 'text-[#A1A1AA] hover:text-white'
              }`}
            >
              EN
            </button>
            <span aria-hidden="true" className="px-0.5 text-white/20">
              |
            </span>
            <button
              type="button"
              onClick={() => setLanguage('ar')}
              aria-pressed={language === 'ar'}
              className={`rounded-[2px] px-2.5 py-1.5 leading-none transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                language === 'ar'
                  ? 'bg-[#E50914] text-white'
                  : 'text-[#A1A1AA] hover:text-white'
              }`}
            >
              AR
            </button>
          </div>

          <a
            href="#contact"
            className={`rtl-reset-tracking hidden lg:inline-flex items-center justify-center rounded-sm border px-5 py-2 text-[12px] font-semibold tracking-[0.14em] uppercase transition-all duration-200 whitespace-nowrap shrink-0 ${
              activeSection === 'contact'
                ? 'border-[#FF2A2A] bg-[#E50914] text-white'
                : 'border-[#E50914]/75 bg-[#E50914]/10 text-white hover:bg-[#E50914] hover:border-[#E50914]'
            }`}
          >
            {copy.nav.contact}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? copy.nav.closeMenu : copy.nav.openMenu}
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-white/15 bg-black/40 text-white transition-colors hover:border-[#E50914] md:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile RTL/LTR navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile"
            initial={{opacity: 0, height: 0}}
            animate={{opacity: 1, height: 'auto'}}
            exit={{opacity: 0, height: 0}}
            transition={{duration: 0.28, ease: [0.16, 1, 0.3, 1]}}
            className="overflow-hidden border-t border-white/10 bg-[#0c0c0c]/95 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col px-6 py-5">
              {navItems.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`rtl-reset-tracking flex items-center justify-between border-b border-white/[0.06] py-3.5 text-sm font-medium tracking-[0.12em] uppercase transition-colors ${
                      isActive ? 'text-[#FF2A2A]' : 'text-[#A1A1AA] hover:text-white'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="h-[1.5px] w-5 bg-[#E50914]"
                      />
                    )}
                  </a>
                );
              })}

              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="rtl-reset-tracking mt-5 inline-flex h-12 items-center justify-center rounded-sm bg-[#E50914] text-xs font-semibold tracking-[0.14em] uppercase text-white transition-colors hover:bg-[#FF2A2A]"
              >
                {copy.nav.contactMobile}
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
