import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRightIcon,
  CodeBracketIcon,
  EyeIcon,
  LockClosedIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline';
import {
  CATEGORIES,
  PROJECTS_DATA,
  isSafeUrl,
  type ProjectItem,
} from '../data/projects';
import { Reveal } from '../components/MotionPrimitives';
import { EASE_OUT_EXPO } from '../components/motionVariants';

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [tooltip, setTooltip] = useState<string | null>(null);
  const tooltipTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (tooltipTimeout.current) clearTimeout(tooltipTimeout.current);
    };
  }, []);

  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedProject]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const filteredProjects = PROJECTS_DATA.filter((project) => {
    if (activeFilter === 'All') return true;
    return project.topTag === activeFilter || project.tags.includes(activeFilter);
  });

  const showTooltip = (id: string) => {
    if (tooltipTimeout.current) clearTimeout(tooltipTimeout.current);
    setTooltip(id);
  };

  const hideTooltip = () => {
    tooltipTimeout.current = setTimeout(() => setTooltip(null), 200);
  };

  return (
    <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 text-[#E9EEF5]">
      {/* Page Header */}
      <Reveal>
        <div className="mb-8 sm:mb-10">
          <p className="text-xs font-mono uppercase tracking-widest text-[#40E0FF] mb-2">
            Portfolio Archive
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold tracking-tight">
            Projects
          </h1>
          <p className="mt-3 text-base sm:text-lg text-[#94A3B8] max-w-2xl">
            Production web applications, AI-powered tools, and client platforms built with modern full-stack architectures.
          </p>
        </div>
      </Reveal>

      {/* Filter Categories with Sliding Pill */}
      <div className="flex items-center gap-2 sm:gap-3 mb-8 sm:mb-10 overflow-x-auto pb-2 scrollbar-none">
        {CATEGORIES.map((cat) => {
          const isActive = activeFilter === cat;
          return (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`relative px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-sm sm:text-base font-medium shrink-0 cursor-pointer transition-colors ${
                isActive
                  ? 'text-[#0B0D10] font-semibold'
                  : 'text-[#94A3B8] bg-[#151A21]/80 border border-white/10 hover:text-[#E9EEF5] hover:border-white/20'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="projects-filter-pill"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-[#40E0FF] shadow-[0_0_20px_rgba(64,224,255,0.35)]"
                />
              )}
              <span className="relative z-10">{cat}</span>
            </button>
          );
        })}
      </div>

      {/* Projects Grid */}
      {filteredProjects.length > 0 ? (
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.94, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92, y: 10 }}
                transition={{
                  duration: 0.35,
                  delay: index * 0.04,
                  ease: EASE_OUT_EXPO,
                }}
                whileHover={{ y: -4 }}
                className={`group flex flex-col rounded-2xl bg-[#151A21]/85 backdrop-blur-md border border-white/10 p-4 sm:p-5 transition-all duration-300 ${
                  index % 2 === 0
                    ? 'hover:border-[#40E0FF]/50 hover:shadow-[0_0_28px_rgba(64,224,255,0.16)]'
                    : 'hover:border-[#8B5CF6]/50 hover:shadow-[0_0_28px_rgba(139,92,246,0.16)]'
                }`}
              >
                {/* Top Tag + Quick View */}
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono uppercase tracking-widest text-[#40E0FF]">
                    {project.topTag}
                  </span>
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1 text-xs font-mono text-[#94A3B8] hover:text-[#E9EEF5] px-2.5 py-1 rounded-full bg-white/5 hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    <EyeIcon className="h-3.5 w-3.5" />
                    <span>Details</span>
                  </button>
                </div>

                {/* Image */}
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`View details for ${project.title}`}
                  className="relative overflow-hidden rounded-xl mb-4 aspect-[16/10] bg-[#0B0D10] w-full text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#40E0FF]"
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D10]/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </button>

                {/* Title */}
                <h2 className="text-xl sm:text-2xl font-display font-bold text-[#E9EEF5] mb-2">
                  {project.title}
                </h2>

                {/* Description */}
                <p className="text-sm text-[#94A3B8] leading-relaxed line-clamp-3 mb-4">
                  {project.description}
                </p>

                {/* Tags + Action Buttons */}
                <div className="mt-auto pt-3 border-t border-white/5">
                  <div className="flex gap-1.5 mb-4 overflow-x-auto pb-1 scrollbar-none">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-mono px-2.5 py-1 rounded-full bg-[#0B0D10]/80 border border-white/10 text-[#CBD5E1] shrink-0"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-2.5 font-display font-semibold text-xs sm:text-sm">
                    {isSafeUrl(project.viewLink) ? (
                      <motion.a
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.97 }}
                        href={project.viewLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-1.5 bg-[#40E0FF] text-[#0B0D10] py-2.5 px-3 rounded-full whitespace-nowrap hover:shadow-[0_0_18px_rgba(64,224,255,0.4)] transition-shadow"
                      >
                        <span>VIEW LIVE</span>
                        <ArrowUpRightIcon className="h-4 w-4" />
                      </motion.a>
                    ) : (
                      <span className="flex-1 inline-flex items-center justify-center bg-[#40E0FF]/30 text-[#0B0D10] py-2.5 px-3 rounded-full whitespace-nowrap cursor-not-allowed">
                        VIEW LIVE
                      </span>
                    )}

                    {project.codeLink && isSafeUrl(project.codeLink) ? (
                      <motion.a
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.97 }}
                        href={project.codeLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-1.5 border border-[#40E0FF]/60 text-[#40E0FF] py-2.5 px-3 rounded-full whitespace-nowrap hover:bg-[#40E0FF]/10 transition-colors"
                      >
                        <CodeBracketIcon className="h-4 w-4" />
                        <span>GITHUB</span>
                      </motion.a>
                    ) : (
                      <div className="relative flex-1">
                        <span
                          className="flex items-center justify-center gap-1.5 w-full border border-white/15 text-[#94A3B8] py-2.5 px-3 rounded-full cursor-not-allowed select-none whitespace-nowrap opacity-60"
                          onMouseEnter={() => showTooltip(project.id)}
                          onMouseLeave={hideTooltip}
                          onClick={() =>
                            showTooltip(tooltip === project.id ? '' : project.id)
                          }
                        >
                          <LockClosedIcon className="h-3.5 w-3.5" />
                          <span className="line-through">GITHUB</span>
                        </span>
                        <AnimatePresence>
                          {tooltip === project.id && (
                            <motion.div
                              initial={{ opacity: 0, y: 4 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: 4 }}
                              transition={{ duration: 0.15 }}
                              className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-50 pointer-events-none"
                            >
                              <span className="block w-52 text-center text-xs text-white bg-[#1E2430] border border-white/15 rounded-xl px-3 py-2 shadow-xl">
                                This project is private and not owned by me
                              </span>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-3xl bg-[#151A21]/70 border border-white/10 p-10 sm:p-14 text-center"
        >
          <p className="text-lg sm:text-xl font-display font-semibold text-[#E9EEF5]">
            No projects in &ldquo;{activeFilter}&rdquo; yet
          </p>
          <p className="mt-2 text-sm sm:text-base text-[#94A3B8]">
            Mobile projects are currently in development. Explore all full-stack &amp; React work instead.
          </p>
          <button
            onClick={() => setActiveFilter('All')}
            className="mt-6 px-6 py-2.5 rounded-full bg-[#40E0FF] text-[#0B0D10] font-display font-semibold text-sm cursor-pointer hover:shadow-[0_0_20px_rgba(64,224,255,0.4)] transition-shadow"
          >
            Show All Projects
          </button>
        </motion.div>
      )}

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
              className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#151A21] border border-white/15 shadow-[0_24px_80px_rgba(0,0,0,0.7)] scrollbar-none"
            >
              <button
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-4 right-4 z-20 p-2 rounded-full bg-[#0B0D10]/80 border border-white/15 text-[#E9EEF5] hover:text-[#40E0FF] transition-colors cursor-pointer"
              >
                <XMarkIcon className="h-5 w-5" />
              </button>

              <div className="aspect-[16/9] w-full bg-[#0B0D10] overflow-hidden">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-8">
                <span className="text-xs font-mono uppercase tracking-widest text-[#40E0FF]">
                  {selectedProject.topTag}
                </span>
                <h2 className="mt-1 text-2xl sm:text-3xl font-display font-bold text-[#E9EEF5]">
                  {selectedProject.title}
                </h2>

                <p className="mt-4 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                  {selectedProject.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {selectedProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-mono px-3 py-1 rounded-full bg-[#0B0D10] border border-white/10 text-[#CBD5E1]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-7 flex flex-col sm:flex-row gap-3">
                  {isSafeUrl(selectedProject.viewLink) && (
                    <a
                      href={selectedProject.viewLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full bg-[#40E0FF] text-[#0B0D10] font-display font-bold text-sm hover:shadow-[0_0_24px_rgba(64,224,255,0.4)] transition-shadow"
                    >
                      <span>View Live Project</span>
                      <ArrowUpRightIcon className="h-4 w-4" />
                    </a>
                  )}
                  {selectedProject.codeLink && isSafeUrl(selectedProject.codeLink) ? (
                    <a
                      href={selectedProject.codeLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full border border-[#40E0FF]/60 text-[#40E0FF] font-display font-semibold text-sm hover:bg-[#40E0FF]/10 transition-colors"
                    >
                      <CodeBracketIcon className="h-4 w-4" />
                      <span>View Source on GitHub</span>
                    </a>
                  ) : (
                    <span className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full border border-white/10 text-[#94A3B8] font-display text-sm opacity-70">
                      <LockClosedIcon className="h-4 w-4" />
                      <span>Private Repository</span>
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
