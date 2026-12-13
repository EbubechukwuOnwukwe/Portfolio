import { motion } from 'framer-motion';
import { FaReact, FaPython } from 'react-icons/fa';
import {
  SiPostgresql,
  SiDjango,
  SiMysql,
  SiTailwindcss,
  SiTypescript,
  SiFramer,
  SiNextdotjs,
} from 'react-icons/si';
import { Reveal } from './MotionPrimitives';

const technologies = [
  { name: 'React', icon: FaReact, accent: '#61DAFB' },
  { name: 'Next.js', icon: SiNextdotjs, accent: '#FFFFFF' },
  { name: 'TypeScript', icon: SiTypescript, accent: '#3178C6' },
  { name: 'Tailwind CSS', icon: SiTailwindcss, accent: '#38BDF8' },
  { name: 'Framer Motion', icon: SiFramer, accent: '#8B5CF6' },
  { name: 'Django', icon: SiDjango, accent: '#44B78B' },
  { name: 'Python', icon: FaPython, accent: '#FFD43B' },
  { name: 'PostgreSQL', icon: SiPostgresql, accent: '#4169E1' },
  { name: 'MySQL', icon: SiMysql, accent: '#00758F' },
];

const TechStack = () => {
  return (
    <section className="py-10 sm:py-14 text-[#E9EEF5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 sm:mb-8">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <p className="text-xs font-mono uppercase tracking-widest text-[#40E0FF] mb-1.5">
                Core Technologies
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold tracking-tight">
                Tech Stack
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#94A3B8]">
              Tools I use to ship reliable, scalable products
            </p>
          </div>
        </Reveal>
      </div>

      {/* Seamless Marquee */}
      <div className="relative w-full bg-[#0F1319]/90 py-8 sm:py-10 overflow-hidden border-y border-white/10 mask-edge-fade">
        <motion.div
          className="flex w-max"
          animate={{ x: ['0%', '-50%'] }}
          transition={{
            repeat: Infinity,
            ease: 'linear',
            duration: 28,
          }}
        >
          {[0, 1].map((copyIndex) => (
            <div key={copyIndex} className="flex items-center">
              {technologies.map((tech, index) => {
                const Icon = tech.icon;
                return (
                  <motion.div
                    key={`${copyIndex}-${tech.name}-${index}`}
                    whileHover={{ y: -6, scale: 1.06 }}
                    transition={{ type: 'spring', stiffness: 350, damping: 20 }}
                    className="group flex flex-col items-center justify-center gap-3 px-7 sm:px-10 lg:px-12 cursor-default"
                  >
                    <div className="h-14 w-14 sm:h-16 sm:w-16 lg:h-20 lg:w-20 rounded-2xl bg-[#151A21] border border-white/10 flex items-center justify-center text-3xl sm:text-4xl lg:text-5xl text-[#94A3B8] group-hover:text-[#40E0FF] group-hover:border-[#40E0FF]/50 group-hover:shadow-[0_0_24px_rgba(64,224,255,0.2)] transition-all duration-300">
                      <Icon />
                    </div>
                    <span className="text-xs sm:text-sm font-mono text-[#94A3B8] group-hover:text-[#E9EEF5] transition-colors whitespace-nowrap">
                      {tech.name}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TechStack;
