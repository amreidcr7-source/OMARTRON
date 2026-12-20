import {useCallback, useEffect, useState} from 'react';
import {MotionConfig} from 'framer-motion';
import {About} from './components/About';
import {Contact} from './components/Contact';
import {CustomCursor} from './components/CustomCursor';
import {Footer} from './components/Footer';
import {Hero} from './components/Hero';
import {IntroAnimation} from './components/IntroAnimation';
import {Navbar} from './components/Navbar';
import {Projects} from './components/Projects';
import {Services} from './components/Services';
import {Skills} from './components/Skills';
import {LanguageProvider} from './context/LanguageContext';

const INTRO_SESSION_KEY = 'omar_eid_intro_seen';

function PortfolioShell() {
  const [showIntro, setShowIntro] = useState(false);
  const [prefilledSubject, setPrefilledSubject] = useState('');

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    try {
      const alreadySeen = window.sessionStorage.getItem(INTRO_SESSION_KEY);
      if (!alreadySeen) {
        setShowIntro(true);
      }
    } catch {
      setShowIntro(true);
    }
  }, []);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
    try {
      window.sessionStorage.setItem(INTRO_SESSION_KEY, '1');
    } catch {
      // Ignore storage access restrictions
    }
  }, []);

  const handleReplayIntro = useCallback(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReducedMotion) return;
    window.scrollTo({top: 0, behavior: 'smooth'});
    setShowIntro(true);
  }, []);

  const handleSelectService = useCallback((subjectText: string) => {
    setPrefilledSubject(subjectText);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#080808] text-white">
      <CustomCursor />

      <IntroAnimation isOpen={showIntro} onComplete={handleIntroComplete} />

      <Navbar />

      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Services onSelectService={handleSelectService} />
        <Contact prefilledSubject={prefilledSubject} />
      </main>

      <Footer onReplayIntro={handleReplayIntro} />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <PortfolioShell />
      </LanguageProvider>
    </MotionConfig>
  );
}
