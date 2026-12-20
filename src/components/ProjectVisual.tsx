import {useState} from 'react';
import {motion} from 'framer-motion';
import {Cpu} from 'lucide-react';
import {portfolioConfig, type ProjectItem} from '../config/portfolio';
import {useLanguage} from '../context/LanguageContext';

interface ProjectVisualProps {
  project: ProjectItem;
  zoomOnHover?: boolean;
}

function ThermalSchematic({label}: {label: string}) {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0b0b0b]">
      <div
        aria-hidden="true"
        className="bg-circuit-grid absolute inset-0 opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-40 w-40 rounded-full bg-[#E50914]/15 blur-3xl"
      />
      <svg
        viewBox="0 0 400 300"
        className="relative h-full w-full p-6"
        aria-hidden="true"
      >
        <rect
          x="18"
          y="18"
          width="364"
          height="264"
          rx="6"
          fill="none"
          stroke="rgba(255,255,255,0.1)"
          strokeWidth="1"
        />
        <g stroke="rgba(255,255,255,0.2)" strokeWidth="1.2" fill="none">
          <path d="M56 150 H112 V110 H164" />
          <path d="M56 190 H112 V190 H164" />
          <path d="M236 110 H288 V150 H344" />
          <path d="M236 190 H288 V150" />
        </g>
        <motion.path
          d="M56 150 H112 V110 H164 M236 110 H288 V150 H344"
          fill="none"
          stroke="#E50914"
          strokeWidth="1.8"
          strokeDasharray="16 24"
          animate={{strokeDashoffset: [80, 0]}}
          transition={{duration: 3.4, repeat: Infinity, ease: 'linear'}}
        />
        <rect
          x="164"
          y="88"
          width="72"
          height="124"
          rx="6"
          fill="#151515"
          stroke="rgba(255,255,255,0.55)"
          strokeWidth="1.3"
        />
        <text
          x="200"
          y="146"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="10"
          fontFamily="JetBrains Mono, monospace"
          letterSpacing="2"
        >
          THERMAL
        </text>
        <text
          x="200"
          y="162"
          textAnchor="middle"
          fill="#FF2A2A"
          fontSize="9"
          fontFamily="JetBrains Mono, monospace"
          letterSpacing="1.6"
        >
          ADC · PWM
        </text>
        <motion.path
          d="M54 240 Q 92 216, 130 240 T 206 240 T 282 240 T 346 240"
          fill="none"
          stroke="#E50914"
          strokeWidth="1.6"
          strokeOpacity="0.85"
          initial={{pathLength: 0.7}}
          animate={{pathLength: [0.65, 1, 0.65]}}
          transition={{duration: 4, repeat: Infinity, ease: 'easeInOut'}}
        />
        {[
          [56, 150],
          [56, 190],
          [344, 150],
        ].map(([cx, cy]) => (
          <circle
            key={`${cx}-${cy}`}
            cx={cx}
            cy={cy}
            r="4.5"
            fill="#0b0b0b"
            stroke="#E50914"
            strokeWidth="1.8"
          />
        ))}
        <text
          x="32"
          y="42"
          fill="#A1A1AA"
          fontSize="10"
          fontFamily="Cairo, JetBrains Mono, sans-serif"
        >
          {label}
        </text>
      </svg>
    </div>
  );
}

function RoboticsSchematic({label, sublabel}: {label: string; sublabel: string}) {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0b0b0b]">
      <div
        aria-hidden="true"
        className="bg-circuit-grid absolute inset-0 opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-44 w-44 rounded-full bg-[#E50914]/15 blur-3xl"
      />
      <svg
        viewBox="0 0 400 300"
        className="relative h-full w-full p-6"
        aria-hidden="true"
      >
        <rect
          x="18"
          y="18"
          width="364"
          height="264"
          rx="6"
          fill="none"
          stroke="rgba(255,255,255,0.1)"
          strokeWidth="1"
        />
        <circle
          cx="116"
          cy="214"
          r="95"
          fill="none"
          stroke="rgba(255,255,255,0.1)"
          strokeWidth="1"
          strokeDasharray="4 8"
        />
        <circle
          cx="116"
          cy="214"
          r="150"
          fill="none"
          stroke="rgba(229,9,20,0.22)"
          strokeWidth="1"
          strokeDasharray="6 10"
        />
        <g strokeLinecap="round">
          <rect
            x="84"
            y="214"
            width="64"
            height="22"
            rx="3"
            fill="#151515"
            stroke="rgba(255,255,255,0.5)"
            strokeWidth="1.2"
          />
          <line
            x1="116"
            y1="214"
            x2="206"
            y2="130"
            stroke="rgba(255,255,255,0.78)"
            strokeWidth="5"
          />
          <line
            x1="206"
            y1="130"
            x2="306"
            y2="104"
            stroke="#E50914"
            strokeWidth="3.5"
          />
          <path
            d="M306 104 L328 90 M306 104 L328 118"
            stroke="#FFFFFF"
            strokeWidth="2"
            fill="none"
          />
          {[
            [116, 214, 9],
            [206, 130, 8],
            [306, 104, 6],
          ].map(([cx, cy, r]) => (
            <g key={`${cx}-${cy}`}>
              <circle cx={cx} cy={cy} r={r} fill="#0b0b0b" stroke="#FFFFFF" strokeWidth="1.6" />
              <circle cx={cx} cy={cy} r={2.5} fill="#E50914" />
            </g>
          ))}
        </g>
        <motion.circle
          cx="306"
          cy="104"
          r="16"
          fill="none"
          stroke="#FF2A2A"
          strokeWidth="1.2"
          animate={{r: [12, 34], opacity: [0.85, 0]}}
          transition={{duration: 2.2, repeat: Infinity, ease: 'easeOut'}}
        />
        <text
          x="32"
          y="42"
          fill="#A1A1AA"
          fontSize="10"
          fontFamily="Cairo, JetBrains Mono, sans-serif"
        >
          {label}
        </text>
        <text
          x="364"
          y="256"
          textAnchor="end"
          fill="#A1A1AA"
          fontSize="10"
          fontFamily="Cairo, JetBrains Mono, sans-serif"
        >
          {sublabel}
        </text>
      </svg>
    </div>
  );
}

export function ProjectVisual({project, zoomOnHover = false}: ProjectVisualProps) {
  const {language} = useLanguage();
  const copy = portfolioConfig.locales[language].projects;
  const [failed, setFailed] = useState(false);

  if (!project.image || failed) {
    if (project.schematicVariant === 'thermal') {
      return (
        <div
          className={`h-full w-full transition-transform duration-700 ease-out ${
            zoomOnHover ? 'group-hover:scale-[1.04]' : ''
          }`}
        >
          <ThermalSchematic label={copy.schematicThermalLabel} />
        </div>
      );
    }
    if (project.schematicVariant === 'robotics') {
      return (
        <div
          className={`h-full w-full transition-transform duration-700 ease-out ${
            zoomOnHover ? 'group-hover:scale-[1.04]' : ''
          }`}
        >
          <RoboticsSchematic
            label={copy.schematicRoboticsLabel}
            sublabel={copy.schematicRoboticsSub}
          />
        </div>
      );
    }

    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#181818] to-[#080808] p-6 text-center">
        <Cpu className="h-9 w-9 text-[#E50914]" />
        <span className="font-display text-sm font-medium text-white/85">
          {project.title[language]}
        </span>
      </div>
    );
  }

  return (
    <img
      src={project.image}
      alt={project.title[language]}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`h-full w-full object-cover transition-transform duration-700 ease-out ${
        zoomOnHover ? 'group-hover:scale-[1.06]' : ''
      }`}
    />
  );
}
