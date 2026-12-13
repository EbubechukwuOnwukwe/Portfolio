import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from 'framer-motion';
import { ArrowUpRightIcon, Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';
import { EASE_OUT_EXPO } from './motionVariants';

const MotionLink = motion.create(Link);

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Projects', href: '/projects' },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' },
];

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 24);
  });

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          scrolled
            ? 'bg-[#0B0D10]/80 backdrop-blur-xl border-b border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.45)]'
            : 'bg-transparent border-b border-white/5'
        }`}
      >
        <nav
          aria-label="Primary Navigation"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between"
        >
          {/* Brand Logo */}
          <Link
            to="/"
            className="group flex items-center gap-2.5 focus:outline-none"
          >
            <motion.span
              whileHover={{ scale: 1.06, rotate: -3 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              className="inline-flex items-center justify-center h-9 w-9 sm:h-10 sm:w-10 rounded-xl bg-[#151A21] border border-white/10 text-[#40E0FF] font-display font-bold text-base sm:text-lg shadow-[0_0_20px_rgba(64,224,255,0.12)] group-hover:border-[#40E0FF]/50 transition-colors"
            >
              EO
            </motion.span>
            <span className="hidden sm:inline-block font-display font-bold text-lg md:text-xl tracking-tight text-[#E9EEF5]">
              Ebubechukwu Onwukwe
              <span className="text-[#40E0FF]">/Dev</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1.5 bg-[#151A21]/70 backdrop-blur-md border border-white/10 rounded-full p-1.5">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.href;
              return (
                <Link
                  key={link.name}
                  to={link.href}
                  className={`relative px-5 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? 'text-[#0B0D10] font-semibold'
                      : 'text-[#94A3B8] hover:text-[#E9EEF5]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#40E0FF] to-[#60A5FA] shadow-[0_0_20px_rgba(64,224,255,0.35)]"
                    />
                  )}
                  <span className="relative z-10">{link.name}</span>
                </Link>
              );
            })}
          </div>

          {/* Desktop Right CTA */}
          <div className="hidden lg:flex items-center">
            <MotionLink
              to="/contact"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold bg-[#8B5CF6]/15 text-[#E9EEF5] border border-[#8B5CF6]/40 hover:bg-[#8B5CF6] hover:border-[#8B5CF6] hover:shadow-[0_0_24px_rgba(139,92,246,0.4)] transition-all duration-200"
            >
              <span>Hire Me</span>
              <ArrowUpRightIcon className="h-4 w-4" />
            </MotionLink>
          </div>

          {/* Mobile / Tablet Hamburger Button */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={isOpen}
            className="lg:hidden inline-flex items-center justify-center p-2 rounded-xl bg-[#151A21] border border-white/10 text-[#E9EEF5] hover:border-[#40E0FF]/50 focus:outline-none transition-colors"
          >
            <Bars3Icon className="h-6 w-6" />
          </motion.button>
        </nav>
      </motion.header>

      {/* Full Screen Mobile / Tablet Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: 'circle(0% at 92% 4%)' }}
            animate={{ opacity: 1, clipPath: 'circle(150% at 92% 4%)' }}
            exit={{ opacity: 0, clipPath: 'circle(0% at 92% 4%)' }}
            transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
            className="fixed inset-0 z-50 bg-[#0B0D10]/95 backdrop-blur-2xl lg:hidden flex flex-col"
          >
            {/* Drawer Header */}
            <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between border-b border-white/10">
              <Link
                to="/"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-2.5"
              >
                <span className="inline-flex items-center justify-center h-9 w-9 rounded-xl bg-[#151A21] border border-white/10 text-[#40E0FF] font-display font-bold text-base">
                  EO
                </span>
                <span className="font-display font-bold text-lg text-[#E9EEF5]">
                  Ebubechukwu<span className="text-[#40E0FF]">/Dev</span>
                </span>
              </Link>

              <motion.button
                whileTap={{ scale: 0.9, rotate: 90 }}
                onClick={() => setIsOpen(false)}
                aria-label="Close navigation menu"
                className="p-2 rounded-xl bg-[#151A21] border border-white/10 text-[#E9EEF5] hover:text-[#40E0FF] focus:outline-none"
              >
                <XMarkIcon className="h-6 w-6" />
              </motion.button>
            </div>

            {/* Center Links */}
            <div className="flex-1 flex flex-col items-center justify-center gap-6 px-6">
              {navLinks.map((link, index) => {
                const isActive = location.pathname === link.href;
                return (
                  <MotionLink
                    key={link.name}
                    to={link.href}
                    onClick={() => setIsOpen(false)}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 12 }}
                    transition={{
                      delay: index * 0.06 + 0.1,
                      duration: 0.4,
                      ease: EASE_OUT_EXPO,
                    }}
                    className={`relative text-3xl sm:text-4xl font-display font-bold tracking-tight transition-colors ${
                      isActive ? 'text-[#40E0FF]' : 'text-[#E9EEF5] hover:text-[#40E0FF]'
                    }`}
                  >
                    <span className="font-mono text-xs text-[#8B5CF6] mr-3 align-middle">
                      0{index + 1}
                    </span>
                    {link.name}
                    {isActive && (
                      <motion.span
                        layoutId="mobile-nav-dot"
                        className="inline-block ml-2.5 w-2 h-2 rounded-full bg-[#40E0FF] align-middle"
                      />
                    )}
                  </MotionLink>
                );
              })}
            </div>

            {/* Bottom Note */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 }}
              className="p-6 text-center border-t border-white/10 text-sm text-[#94A3B8]"
            >
              Team Lead / Software Engineer @ DueSpace Labs — React • Next.js • Django • SQL
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default NavBar;
