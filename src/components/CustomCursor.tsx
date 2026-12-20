import {useEffect, useState} from 'react';
import {motion, useMotionValue, useSpring} from 'framer-motion';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hoveringInteractive, setHoveringInteractive] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const ringX = useSpring(cursorX, {damping: 26, stiffness: 280, mass: 0.4});
  const ringY = useSpring(cursorY, {damping: 26, stiffness: 280, mass: 0.4});

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);

    const handleMove = (event: MouseEvent) => {
      cursorX.set(event.clientX);
      cursorY.set(event.clientY);
      setVisible(true);
    };

    const handleOver = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target) return;
      const interactive = target.closest('a, button, input, textarea, [data-cursor="hover"]');
      setHoveringInteractive(Boolean(interactive));
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, {passive: true});
    document.addEventListener('mouseover', handleOver, {passive: true});
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseover', handleOver);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [cursorX, cursorY]);

  if (!enabled) return null;

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[90] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#E50914]/70"
        style={{
          x: ringX,
          y: ringY,
          opacity: visible ? 1 : 0,
        }}
        animate={{
          width: hoveringInteractive ? 46 : 30,
          height: hoveringInteractive ? 46 : 30,
          borderColor: hoveringInteractive
            ? 'rgba(255,42,42,0.95)'
            : 'rgba(229,9,20,0.55)',
          backgroundColor: hoveringInteractive
            ? 'rgba(229,9,20,0.08)'
            : 'rgba(229,9,20,0)',
        }}
        transition={{duration: 0.18, ease: [0.16, 1, 0.3, 1]}}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[90] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF2A2A]"
        style={{
          x: cursorX,
          y: cursorY,
          opacity: visible ? 1 : 0,
        }}
      />
    </>
  );
}
