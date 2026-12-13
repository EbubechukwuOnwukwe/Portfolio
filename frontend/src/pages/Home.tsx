import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRightIcon, ArrowUpRightIcon } from '@heroicons/react/24/outline';
import Hero from '../components/Hero';
import TechStack from '../components/TechStack';
import { PROJECTS_DATA, isSafeUrl } from '../data/projects';
import { Reveal, TiltCard } from '../components/MotionPrimitives';
import {
  staggerContainerVariants,
  staggerItemVariants,
} from '../components/motionVariants';

const MotionLink = motion.create(Link);

const Home = () => {
  const featuredProjects = PROJECTS_DATA.filter((p) => p.featured);

  return (
    <div>
      <Hero />
      <TechStack />

      {/* Featured Projects Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-mono uppercase tracking-widest text-[#8B5CF6] mb-1.5">
                Selected Work
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold tracking-tight">
                Featured Projects
              </h2>
            </div>

            <MotionLink
              to="/projects"
              whileHover={{ x: 3 }}
              className="inline-flex items-center gap-2 text-sm sm:text-base font-display font-semibold text-[#40E0FF] hover:text-white transition-colors w-fit"
            >
              <span>View all {PROJECTS_DATA.length} projects</span>
              <ArrowRightIcon className="h-4 w-4" />
            </MotionLink>
          </div>
        </Reveal>

        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {featuredProjects.map((project, index) => (
            <motion.div key={project.id} variants={staggerItemVariants}>
              <TiltCard maxTilt={4} className="h-full">
                <article
                  className={`group h-full flex flex-col rounded-2xl bg-[#151A21]/80 backdrop-blur-md border border-white/10 p-4 sm:p-5 transition-all duration-300 ${
                    index % 2 === 0
                      ? 'hover:border-[#40E0FF]/50 hover:shadow-[0_0_30px_rgba(64,224,255,0.14)]'
                      : 'hover:border-[#8B5CF6]/50 hover:shadow-[0_0_30px_rgba(139,92,246,0.14)]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-mono uppercase tracking-widest text-[#40E0FF]">
                      {project.topTag}
                    </span>
                    {isSafeUrl(project.viewLink) && (
                      <a
                        href={project.viewLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${project.title} live site`}
                        className="p-1.5 rounded-lg bg-white/5 text-[#94A3B8] hover:text-[#40E0FF] hover:bg-white/10 transition-colors"
                      >
                        <ArrowUpRightIcon className="h-4 w-4" />
                      </a>
                    )}
                  </div>

                  <div className="relative overflow-hidden rounded-xl mb-4 aspect-[16/10] bg-[#0B0D10]">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <h3 className="text-xl sm:text-2xl font-display font-bold text-[#E9EEF5] mb-2">
                    {project.title}
                  </h3>

                  <p className="text-sm text-[#94A3B8] leading-relaxed line-clamp-3 mb-4">
                    {project.mobileDescription}
                  </p>

                  <div className="mt-auto pt-3 border-t border-white/5 flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-mono px-2.5 py-1 rounded-full bg-[#0B0D10]/80 border border-white/10 text-[#CBD5E1]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#151A21] via-[#151A21] to-[#1E1B38] border border-white/10 p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-xl">
              <p className="text-xs font-mono uppercase tracking-widest text-[#40E0FF] mb-2">
                Let&apos;s Collaborate
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold text-[#E9EEF5]">
                Have a project in mind or hiring for a full-stack role?
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#94A3B8]">
                I build responsive, maintainable applications from database schema to polished UI.
              </p>
            </div>

            <MotionLink
              to="/contact"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="shrink-0 inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#40E0FF] text-[#0B0D10] font-display font-bold text-base shadow-[0_0_28px_rgba(64,224,255,0.35)] hover:shadow-[0_0_40px_rgba(64,224,255,0.55)] transition-shadow"
            >
              <span>Start a Conversation</span>
              <ArrowRightIcon className="h-4 w-4" />
            </MotionLink>
          </div>
        </Reveal>
      </section>
    </div>
  );
};

export default Home;
