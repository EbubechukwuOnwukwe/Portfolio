import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  DocumentArrowDownIcon,
  ArrowRightIcon,
  CpuChipIcon,
  CodeBracketSquareIcon,
  RocketLaunchIcon,
} from '@heroicons/react/24/outline';
import Profile from '../assets/EO.png';
import resume from '../assets/EbubechukwuOnwukwe-Resume.pdf';
import { Reveal, TiltCard } from '../components/MotionPrimitives';
import {
  EASE_OUT_EXPO,
  staggerContainerVariants,
  staggerItemVariants,
} from '../components/motionVariants';

const MotionLink = motion.create(Link);

const SKILLS_DATA = [
  {
    category: 'CORE',
    skills: [
      { name: 'React', level: 80 },
      { name: 'Django', level: 75 },
      { name: 'SQL', level: 80 },
    ],
  },
  {
    category: 'FRONTEND',
    skills: [
      { name: 'React', level: 80 },
      { name: 'Next.js', level: 65 },
      { name: 'Tailwind CSS', level: 85 },
      { name: 'Framer Motion', level: 75 },
    ],
  },
  {
    category: 'BACKEND',
    skills: [
      { name: 'Django / DRF', level: 75 },
      { name: 'MySQL', level: 75 },
      { name: 'PostgreSQL', level: 70 },
    ],
  },
  {
    category: 'TOOLS & WORKFLOW',
    skills: [
      { name: 'Git & GitHub', level: 80 },
      { name: 'Postman', level: 70 },
      { name: 'REST APIs', level: 80 },
    ],
  },
  {
    category: 'LANGUAGES',
    skills: [
      { name: 'JavaScript', level: 80 },
      { name: 'TypeScript', level: 70 },
      { name: 'Python', level: 75 },
    ],
  },
];

const HIGHLIGHTS = [
  {
    icon: CpuChipIcon,
    title: 'Computer Engineering',
    desc: 'Strong foundation in systems, data structures, and software architecture.',
  },
  {
    icon: CodeBracketSquareIcon,
    title: 'Full-Stack Delivery',
    desc: 'End-to-end execution from relational database design to responsive UI.',
  },
  {
    icon: RocketLaunchIcon,
    title: 'DueSpace Labs',
    desc: 'Team Lead & Software Engineer at DueSpace Labs, the developers division of DUESPACE Technologies.',
  },
];

const About = () => {
  return (
    <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 text-[#E9EEF5]">
      {/* Page Header */}
      <Reveal>
        <div className="mb-10 sm:mb-12">
          <p className="text-xs font-mono uppercase tracking-widest text-[#40E0FF] mb-2">
            Background &amp; Capabilities
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold tracking-tight">
            About Me
          </h1>
        </div>
      </Reveal>

      {/* Bio + Profile Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-16">
        {/* Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
          className="lg:col-span-5 flex justify-center lg:justify-start"
        >
          <TiltCard maxTilt={6} className="w-full max-w-sm lg:max-w-md">
            <div className="relative rounded-3xl p-2 bg-gradient-to-br from-[#40E0FF]/30 via-[#151A21] to-[#8B5CF6]/40 border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
              <div className="overflow-hidden rounded-2xl aspect-square bg-[#0B0D10]">
                <img
                  src={Profile}
                  alt="Ebubechukwu Onwukwe"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="mt-2 px-3 py-2 rounded-xl bg-[#0B0D10]/85 border border-white/10 flex items-center justify-between gap-2">
                <span className="text-sm font-display font-semibold text-[#E9EEF5]">
                  Ebubechukwu Onwukwe
                </span>
                <span className="text-xs font-mono text-[#40E0FF] text-right">
                  Team Lead @ DueSpace Labs
                </span>
              </div>
            </div>
          </TiltCard>
        </motion.div>

        {/* Bio Copy & Highlights */}
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 space-y-6"
        >
          <motion.p
            variants={staggerItemVariants}
            className="text-base sm:text-lg lg:text-xl text-[#CBD5E1] leading-relaxed"
          >
            I am a <span className="text-[#E9EEF5] font-semibold">Full-Stack Developer</span> currently serving as <span className="text-[#40E0FF] font-semibold">Team Lead / Software Engineer at DueSpace Labs</span> (the developers division of <span className="text-[#E9EEF5] font-semibold">DUESPACE Technologies</span>). Driven by engineering precision and intuitive user experience, and backed by a foundation in <span className="text-[#40E0FF] font-medium">Computer Engineering</span>, I specialize in building scalable web applications using <span className="text-[#E9EEF5] font-medium">React, Next.js, Django, and PostgreSQL</span>.
          </motion.p>

          <motion.p
            variants={staggerItemVariants}
            className="text-base sm:text-lg text-[#94A3B8] leading-relaxed"
          >
            I focus on crafting high-performance digital solutions that bridge complex technical requirements with seamless, user-centric interfaces.
          </motion.p>

          {/* Highlight Cards */}
          <motion.div
            variants={staggerItemVariants}
            className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2"
          >
            {HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-4 rounded-2xl bg-[#151A21]/80 border border-white/10 hover:border-[#40E0FF]/40 transition-colors"
                >
                  <Icon className="h-6 w-6 text-[#40E0FF] mb-2.5" />
                  <h2 className="text-sm font-display font-bold text-[#E9EEF5] mb-1">
                    {item.title}
                  </h2>
                  <p className="text-xs text-[#94A3B8] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </motion.div>

          {/* CTAs */}
          <motion.div
            variants={staggerItemVariants}
            className="flex flex-col sm:flex-row gap-3.5 pt-2"
          >
            <motion.a
              href={resume}
              download
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#8B5CF6] text-white font-display font-semibold text-sm sm:text-base shadow-[0_0_24px_rgba(139,92,246,0.4)] hover:shadow-[0_0_34px_rgba(139,92,246,0.6)] transition-shadow"
            >
              <DocumentArrowDownIcon className="h-5 w-5" />
              <span>Download Resume (PDF)</span>
            </motion.a>

            <MotionLink
              to="/contact"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-[#40E0FF]/70 text-[#40E0FF] font-display font-semibold text-sm sm:text-base hover:bg-[#40E0FF]/10 transition-colors"
            >
              <span>Let&apos;s Work Together</span>
              <ArrowRightIcon className="h-4 w-4" />
            </MotionLink>
          </motion.div>
        </motion.div>
      </div>

      {/* Skills Matrix */}
      <Reveal>
        <div className="mb-6">
          <p className="text-xs font-mono uppercase tracking-widest text-[#8B5CF6] mb-1.5">
            Technical Proficiency
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold tracking-tight">
            Skills &amp; Stack
          </h2>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {SKILLS_DATA.map((group, idx) => (
          <motion.div
            key={group.category}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: idx * 0.07, ease: EASE_OUT_EXPO }}
            whileHover={{ y: -4 }}
            className="bg-[#151A21]/85 backdrop-blur-md p-6 rounded-2xl border border-white/10 hover:border-[#8B5CF6]/50 shadow-lg transition-colors"
          >
            <h3 className="text-xs font-mono font-semibold tracking-widest text-[#40E0FF] mb-3">
              {group.category}
            </h3>
            <div className="h-px bg-white/10 mb-5" />

            <div className="space-y-4">
              {group.skills.map((skill, sIdx) => (
                <div key={skill.name}>
                  <div className="flex justify-between items-center mb-1.5">
                    <span className="text-sm sm:text-base font-medium text-[#E9EEF5]">
                      {skill.name}
                    </span>
                    <span className="text-xs font-mono text-[#94A3B8]">
                      {skill.level}%
                    </span>
                  </div>
                  <div className="w-full bg-[#0B0D10] h-2 rounded-full overflow-hidden border border-white/5">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        duration: 0.75,
                        delay: idx * 0.05 + sIdx * 0.08,
                        ease: EASE_OUT_EXPO,
                      }}
                      className="h-full rounded-full bg-gradient-to-r from-[#40E0FF] to-[#8B5CF6]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default About;
