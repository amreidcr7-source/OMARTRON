import {useEffect, useState} from 'react';
import {AnimatePresence, motion} from 'framer-motion';
import {ArrowUpLeft, ArrowUpRight, Github, X} from 'lucide-react';
import {
  portfolioConfig,
  type ProjectCategory,
  type ProjectItem,
} from '../config/portfolio';
import {useLanguage} from '../context/LanguageContext';
import {ProjectVisual} from './ProjectVisual';

const CATEGORIES: ProjectCategory[] = [
  'All',
  'Automation',
  'Robotics',
  'Security',
  'IoT',
];

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  onSelect: (project: ProjectItem) => void;
}

function ProjectCard({project, index, onSelect}: ProjectCardProps) {
  const {language, isRTL} = useLanguage();
  const copy = portfolioConfig.locales[language].projects;
  const [tilt, setTilt] = useState({rotateX: 0, rotateY: 0});

  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({rotateX: -y * 5.5, rotateY: x * 5.5});
  };

  const handleMouseLeave = () => {
    setTilt({rotateX: 0, rotateY: 0});
  };

  const hasGithub = Boolean(project.githubUrl && project.githubUrl !== '#');
  const ActionArrow = isRTL ? ArrowUpLeft : ArrowUpRight;

  return (
    <motion.article
      layout
      initial={{opacity: 0, y: 24}}
      whileInView={{opacity: 1, y: 0}}
      viewport={{once: true, amount: 0.18}}
      transition={{
        duration: 0.6,
        delay: (index % 3) * 0.07,
        ease: [0.16, 1, 0.3, 1],
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
        transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className="group flex flex-col overflow-hidden rounded-lg border border-white/[0.08] bg-[#151515] transition-colors duration-300 hover:border-[#E50914]/60 hover:shadow-[0_24px_60px_-24px_rgba(229,9,20,0.32)]"
    >
      <button
        type="button"
        onClick={() => onSelect(project)}
        aria-label={`${copy.viewProject}: ${project.title[language]}`}
        className="relative aspect-[4/3] w-full overflow-hidden border-b border-white/[0.07] bg-[#0c0c0c] text-start cursor-pointer"
      >
        <ProjectVisual project={project} zoomOnHover />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#151515]/80 via-transparent to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-50"
        />
      </button>

      <div className="flex flex-1 flex-col p-6">
        <div className="rtl-reset-tracking mb-3 flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-[#A1A1AA] uppercase">
          <span className="text-[#FF2A2A]">{copy.categories[project.category]}</span>
          {project.isExample && (
            <>
              <span aria-hidden="true">·</span>
              <span>{copy.exampleLabel}</span>
            </>
          )}
        </div>

        <h3 className="font-display text-xl font-semibold leading-snug text-white">
          {project.title[language]}
        </h3>

        <p className="mt-3 text-sm leading-[1.72] text-[#A1A1AA]">
          {project.shortDescription[language]}
        </p>

        <p dir="ltr" className="mb-6 mt-5 text-start font-mono text-[11px] leading-relaxed text-white/65">
          {project.technologies.join(' · ')}
        </p>

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-white/[0.08] pt-5">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="rtl-reset-tracking inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] uppercase text-white transition-colors hover:text-[#FF2A2A] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{copy.viewProject}</span>
            <ActionArrow
              className={`h-4 w-4 text-[#E50914] transition-transform duration-200 ${
                isRTL
                  ? 'group-hover:-translate-x-0.5 group-hover:-translate-y-0.5'
                  : 'group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
              }`}
            />
          </button>

          {hasGithub ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rtl-reset-tracking inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.12em] uppercase text-[#A1A1AA] transition-colors hover:text-white whitespace-nowrap shrink-0"
            >
              <Github className="h-3.5 w-3.5" />
              <span>{copy.github}</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="rtl-reset-tracking inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.12em] uppercase text-[#A1A1AA] transition-colors hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Github className="h-3.5 w-3.5" />
              <span>{copy.github}</span>
            </button>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export function Projects() {
  const {language, isRTL} = useLanguage();
  const copy = portfolioConfig.locales[language].projects;

  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    activeCategory === 'All'
      ? portfolioConfig.projects
      : portfolioConfig.projects.filter((p) => p.category === activeCategory);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="relative border-t border-white/[0.07] bg-[#080808] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <motion.div
            key={`proj-head-${language}`}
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
            <p className="mt-4 max-w-xl text-sm leading-[1.75] text-[#A1A1AA]">
              {copy.subtitle} {copy.configNotePrefix}{' '}
              <span dir="ltr" className="inline-block font-mono text-white/80">
                src/config/portfolio.ts
              </span>
              .
            </p>
          </motion.div>

          <div
            role="tablist"
            aria-label={copy.title}
            className="flex flex-wrap items-center gap-1 rounded-md border border-white/10 bg-[#111111] p-1"
          >
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`rtl-reset-tracking rounded-sm px-3.5 py-2 text-[11px] font-medium tracking-[0.12em] uppercase transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#E50914] text-white'
                      : 'text-[#A1A1AA] hover:text-white'
                  }`}
                >
                  {copy.categories[category]}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      {/* Fullscreen Project Detail Lightbox */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md sm:p-8"
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.22}}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{opacity: 0, scale: 0.96, y: 16}}
              animate={{opacity: 1, scale: 1, y: 0}}
              exit={{opacity: 0, scale: 0.97, y: 12}}
              transition={{duration: 0.28, ease: [0.16, 1, 0.3, 1]}}
              onClick={(e) => e.stopPropagation()}
              className="relative grid max-h-[90vh] w-full max-w-4xl grid-cols-1 overflow-y-auto rounded-lg border border-white/15 bg-[#121212] shadow-2xl md:grid-cols-12"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label={copy.closeModal}
                className="absolute end-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 bg-black/60 text-white transition-colors hover:border-[#E50914] hover:text-[#FF2A2A] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              <div
                className={`aspect-[4/3] w-full overflow-hidden border-b border-white/10 bg-[#080808] md:col-span-6 md:aspect-auto md:min-h-[420px] md:border-b-0 ${
                  isRTL ? 'md:border-l' : 'md:border-r'
                }`}
              >
                <ProjectVisual project={selectedProject} />
              </div>

              <div className="flex flex-col p-7 sm:p-8 md:col-span-6">
                <p className="rtl-reset-tracking font-mono text-[11px] tracking-[0.18em] text-[#A1A1AA] uppercase">
                  <span className="text-[#FF2A2A]">
                    {copy.categories[selectedProject.category]}
                  </span>
                  {selectedProject.isExample && (
                    <>
                      <span aria-hidden="true" className="mx-2">·</span>
                      <span>{copy.editableExampleLabel}</span>
                    </>
                  )}
                </p>

                <h3
                  id="project-modal-title"
                  className="mt-3 font-display text-2xl font-bold leading-tight text-white sm:text-3xl"
                >
                  {selectedProject.title[language]}
                </h3>

                <p className="mt-5 text-sm leading-[1.8] text-[#A1A1AA]">
                  {selectedProject.fullDescription[language]}
                </p>

                <div className="mt-6 border-t border-white/10 pt-5">
                  <h4 className="rtl-reset-tracking font-mono text-[11px] font-medium tracking-[0.16em] text-white/80 uppercase">
                    {copy.hardwareModules}
                  </h4>
                  <p className="mt-2.5 text-sm leading-[1.75] text-[#A1A1AA]">
                    {selectedProject.components[language].join(' · ')}
                  </p>
                </div>

                <div className="mt-5 border-t border-white/10 pt-5">
                  <h4 className="rtl-reset-tracking font-mono text-[11px] font-medium tracking-[0.16em] text-white/80 uppercase">
                    {copy.technologiesLabel}
                  </h4>
                  <p dir="ltr" className="mt-2.5 text-start font-mono text-xs text-white/75">
                    {selectedProject.technologies.join(' · ')}
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3 pt-2">
                  {selectedProject.githubUrl && selectedProject.githubUrl !== '#' ? (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rtl-reset-tracking inline-flex h-11 items-center gap-2 rounded-sm bg-[#E50914] px-5 text-xs font-semibold tracking-[0.14em] uppercase text-white transition-colors hover:bg-[#FF2A2A]"
                    >
                      <Github className="h-4 w-4" />
                      <span>{copy.openRepo}</span>
                    </a>
                  ) : (
                    <p className="text-xs leading-relaxed text-[#A1A1AA]">
                      {copy.repoMissingPrefix}{' '}
                      <span dir="ltr" className="inline-block font-mono text-white/80">
                        githubUrl
                      </span>{' '}
                      {copy.repoMissingMiddle}{' '}
                      <span dir="ltr" className="inline-block font-mono text-white/80">
                        portfolio.ts
                      </span>{' '}
                      {copy.repoMissingSuffix}
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
