import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRightIcon, SparklesIcon } from '@heroicons/react/24/outline';
import architecture from '../assets/architecture.png';
import { TiltCard } from './MotionPrimitives';
import {
  EASE_OUT_EXPO,
  staggerContainerVariants,
  staggerItemVariants,
} from './motionVariants';

const MotionLink = motion.create(Link);

const Hero = () => {
  return (
    <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-24 overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Content */}
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 relative z-10 text-left"
        >
          {/* Availability / Role Badge */}
          <motion.div variants={staggerItemVariants} className="mb-6">
            <span className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#151A21]/90 border border-white/10 text-xs sm:text-sm font-mono text-[#CBD5E1] shadow-[0_0_20px_rgba(64,224,255,0.08)]">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#40E0FF] opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#40E0FF]" />
              </span>
              Team Lead / Software Engineer @ DueSpace Labs
            </span>
          </motion.div>

          {/* Main Display Headline */}
          <motion.h1
            variants={staggerItemVariants}
            className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-display font-bold tracking-tight leading-[1.06] text-[#E9EEF5]"
          >
            <span className="block text-lg sm:text-xl md:text-2xl font-mono font-medium text-[#94A3B8] tracking-widest uppercase mb-2">
              I am a
            </span>
            FULL-STACK{' '}
            <span className="block bg-gradient-to-r from-[#40E0FF] via-[#60A5FA] to-[#8B5CF6] bg-clip-text text-transparent">
              DEVELOPER
            </span>
          </motion.h1>

          {/* Subheading */}
          <motion.h2
            variants={staggerItemVariants}
            className="mt-4 text-xl sm:text-2xl md:text-3xl font-display font-semibold text-[#E9EEF5]/90"
          >
            Building seamless digital experiences.
          </motion.h2>

          {/* Summary */}
          <motion.p
            variants={staggerItemVariants}
            className="mt-4 text-base sm:text-lg text-[#94A3B8] max-w-xl leading-relaxed"
          >
            <span className="font-mono text-[#40E0FF]">React</span> •{' '}
            <span className="font-mono text-[#E9EEF5]">Next.js</span> •{' '}
            <span className="font-mono text-[#E9EEF5]">Tailwind CSS</span> •{' '}
            <span className="font-mono text-[#8B5CF6]">Django</span> •{' '}
            <span className="font-mono text-[#E9EEF5]">SQL</span> — Making complexity intuitive through engineering precision.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={staggerItemVariants}
            className="mt-8 flex flex-col sm:flex-row gap-4 sm:items-center"
          >
            <MotionLink
              to="/projects"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 400, damping: 22 }}
              className="group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 sm:py-4 rounded-full bg-[#8B5CF6] text-white font-display font-semibold text-base sm:text-lg shadow-[0_0_28px_rgba(139,92,246,0.45)] hover:shadow-[0_0_38px_rgba(139,92,246,0.65)] transition-shadow"
            >
              <span>See My Work</span>
              <ArrowRightIcon className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
            </MotionLink>

            <MotionLink
              to="/contact"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 400, damping: 22 }}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 sm:py-4 rounded-full border-2 border-[#40E0FF]/70 text-[#40E0FF] font-display font-semibold text-base sm:text-lg hover:bg-[#40E0FF]/10 hover:border-[#40E0FF] hover:shadow-[0_0_24px_rgba(64,224,255,0.25)] transition-all"
            >
              <span>Let&apos;s Talk</span>
            </MotionLink>
          </motion.div>
        </motion.div>

        {/* Right Interactive Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.2, ease: EASE_OUT_EXPO }}
          className="lg:col-span-5 relative"
        >
          <TiltCard maxTilt={6} className="relative">
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="relative rounded-3xl overflow-hidden bg-[#151A21]/80 border border-white/10 p-2 sm:p-3 shadow-[0_20px_60px_rgba(0,0,0,0.6)]"
            >
              {/* Glow backdrop */}
              <div className="absolute -inset-1 bg-gradient-to-tr from-[#40E0FF]/20 via-transparent to-[#8B5CF6]/25 blur-xl -z-10" />

              <div className="relative rounded-2xl overflow-hidden aspect-[4/3] sm:aspect-[16/11] lg:aspect-[4/4]">
                <img
                  src={architecture}
                  alt="Software Architecture Visualization"
                  className="w-full h-full object-cover brightness-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D10]/90 via-[#0B0D10]/20 to-transparent" />

                {/* Bottom Overlay Info */}
                <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-[#0B0D10]/80 backdrop-blur-md border border-white/10">
                  <div className="flex items-center gap-2">
                    <SparklesIcon className="h-4 w-4 text-[#40E0FF] shrink-0" />
                    <span className="text-xs sm:text-sm font-mono text-[#E9EEF5] truncate">
                      Full-Stack Architecture
                    </span>
                  </div>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-[#8B5CF6]/20 text-[#C4B5FD] border border-[#8B5CF6]/30 shrink-0">
                    Production Ready
                  </span>
                </div>
              </div>
            </motion.div>
          </TiltCard>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
