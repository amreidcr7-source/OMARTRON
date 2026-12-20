import {
  Facebook,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  RotateCcw,
} from 'lucide-react';
import {portfolioConfig, type SocialLink} from '../config/portfolio';
import {useLanguage} from '../context/LanguageContext';

const SOCIAL_ICONS: Record<SocialLink['platform'], typeof Mail> = {
  email: Mail,
  whatsapp: MessageCircle,
  github: Github,
  linkedin: Linkedin,
  facebook: Facebook,
};

interface FooterProps {
  onReplayIntro: () => void;
}

export function Footer({onReplayIntro}: FooterProps) {
  const {language} = useLanguage();
  const copy = portfolioConfig.locales[language];
  const year = new Date().getFullYear();

  const navItems = [
    {label: copy.nav.home, href: '#home'},
    {label: copy.nav.about, href: '#about'},
    {label: copy.nav.projects, href: '#projects'},
    {label: copy.nav.skills, href: '#skills'},
    {label: copy.nav.services, href: '#services'},
    {label: copy.nav.contact, href: '#contact'},
  ];

  return (
    <footer className="border-t border-white/10 bg-[#080808] py-14">
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <div>
            <p className="rtl-reset-tracking font-display text-xl font-bold tracking-[0.14em] text-white sm:text-2xl">
              {copy.fullName}
            </p>
            <p className="rtl-reset-tracking mt-2 font-mono text-xs tracking-[0.22em] text-[#FF2A2A] uppercase">
              {copy.footer.tagline}
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-7 gap-y-3">
            {navItems.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rtl-reset-tracking text-xs font-medium tracking-[0.14em] text-[#A1A1AA] uppercase transition-colors hover:text-white whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-6 border-t border-white/[0.08] pt-8 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-4">
            <p className="text-xs text-[#A1A1AA]">
              &copy; {year} {copy.footer.copyrightHolder}. {copy.footer.rights}
            </p>
            <span aria-hidden="true" className="hidden text-white/20 sm:inline">
              ·
            </span>
            <button
              type="button"
              onClick={onReplayIntro}
              className="rtl-reset-tracking inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.14em] text-[#A1A1AA] uppercase transition-colors hover:text-white cursor-pointer"
            >
              <RotateCcw className="h-3 w-3 text-[#E50914]" />
              <span>{copy.footer.replayIntro}</span>
            </button>
          </div>

          <div className="flex items-center gap-3">
            {portfolioConfig.contact.socialLinks
              .filter((s) => Boolean(s.url && s.url !== '#'))
              .map((social) => {
                const Icon = SOCIAL_ICONS[social.platform];
                return (
                  <a
                    key={social.platform}
                    href={social.url}
                    target={social.platform === 'email' ? undefined : '_blank'}
                    rel={social.platform === 'email' ? undefined : 'noopener noreferrer'}
                    aria-label={social.label[language]}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-white/12 text-[#A1A1AA] transition-colors hover:border-[#E50914] hover:text-white"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
          </div>
        </div>
      </div>
    </footer>
  );
}
