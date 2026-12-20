import {motion} from 'framer-motion';

interface CpuEmblemProps {
  className?: string;
  animated?: boolean;
}

export function CpuEmblem({className = 'w-28 h-28', animated = false}: CpuEmblemProps) {
  const strokeTransition = {
    duration: 1.1,
    ease: [0.16, 1, 0.3, 1] as const,
  };

  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer circuit pins */}
      <motion.g
        stroke="#E50914"
        strokeWidth="2"
        strokeLinecap="round"
        initial={animated ? {opacity: 0, pathLength: 0} : undefined}
        animate={animated ? {opacity: 1, pathLength: 1} : undefined}
        transition={{...strokeTransition, delay: 0.25}}
      >
        {/* Top pins */}
        <path d="M40 12V28" />
        <path d="M53 12V28" />
        <path d="M67 12V28" />
        <path d="M80 12V28" />
        {/* Bottom pins */}
        <path d="M40 92V108" />
        <path d="M53 92V108" />
        <path d="M67 92V108" />
        <path d="M80 92V108" />
        {/* Left pins */}
        <path d="M12 40H28" />
        <path d="M12 53H28" />
        <path d="M12 67H28" />
        <path d="M12 80H28" />
        {/* Right pins */}
        <path d="M92 40H108" />
        <path d="M92 53H108" />
        <path d="M92 67H108" />
        <path d="M92 80H108" />
      </motion.g>

      {/* Outer die chamfered frame */}
      <motion.path
        d="M34 28H86L92 34V86L86 92H34L28 86V34L34 28Z"
        stroke="rgba(255,255,255,0.82)"
        strokeWidth="1.6"
        fill="#0d0d0d"
        initial={animated ? {pathLength: 0, opacity: 0} : undefined}
        animate={animated ? {pathLength: 1, opacity: 1} : undefined}
        transition={strokeTransition}
      />

      {/* Precision diagonal traces */}
      <motion.g
        stroke="rgba(229,9,20,0.55)"
        strokeWidth="1.2"
        initial={animated ? {opacity: 0} : undefined}
        animate={animated ? {opacity: 1} : undefined}
        transition={{duration: 0.6, delay: 0.5}}
      >
        <path d="M36 36L45 45" />
        <path d="M84 36L75 45" />
        <path d="M36 84L45 75" />
        <path d="M84 84L75 75" />
      </motion.g>

      {/* Inner crimson silicon core */}
      <motion.rect
        x="43"
        y="43"
        width="34"
        height="34"
        rx="4"
        stroke="#E50914"
        strokeWidth="1.8"
        fill="rgba(229,9,20,0.12)"
        initial={animated ? {scale: 0.6, opacity: 0} : undefined}
        animate={animated ? {scale: 1, opacity: 1} : undefined}
        style={{transformOrigin: '60px 60px'}}
        transition={{duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1]}}
      />

      {/* Center geometric diamond */}
      <motion.path
        d="M60 51L69 60L60 69L51 60L60 51Z"
        stroke="#FFFFFF"
        strokeWidth="1.5"
        fill="rgba(255,42,42,0.22)"
        initial={animated ? {scale: 0, rotate: -45, opacity: 0} : undefined}
        animate={animated ? {scale: 1, rotate: 0, opacity: 1} : undefined}
        style={{transformOrigin: '60px 60px'}}
        transition={{duration: 0.7, delay: 0.55, ease: [0.16, 1, 0.3, 1]}}
      />

      {/* Tiny center focal point */}
      <motion.circle
        cx="60"
        cy="60"
        r="2.4"
        fill="#FF2A2A"
        initial={animated ? {scale: 0} : undefined}
        animate={animated ? {scale: 1} : undefined}
        transition={{duration: 0.35, delay: 0.85}}
      />
    </svg>
  );
}
