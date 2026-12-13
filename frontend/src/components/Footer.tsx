import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { BsTwitterX } from 'react-icons/bs';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { MdOutlineEmail } from 'react-icons/md';
import { IoClose } from 'react-icons/io5';
import { ArrowUpIcon, DocumentArrowDownIcon } from '@heroicons/react/24/outline';
import resume from '../assets/EbubechukwuOnwukwe-Resume.pdf';
import Profile from '../assets/EO.png';
import { EASE_OUT_EXPO } from './motionVariants';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Projects', href: '/projects' },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' },
];

const socialLinks = [
  { name: 'Twitter / X', icon: BsTwitterX, href: 'https://x.com/Ebubechukw32885' },
  { name: 'GitHub', icon: FaGithub, href: 'https://github.com/EbubechukwuOnwukwe' },
  { name: 'LinkedIn', icon: FaLinkedin, href: 'https://www.linkedin.com/in/ebubechukwu-onwukwe' },
  { name: 'Email', icon: MdOutlineEmail, href: 'mailto:ebube5298@gmail.com' },
];

const Footer = () => {
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    if (isPrivacyOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isPrivacyOpen]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsPrivacyOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 mt-16 bg-[#0F1319]/90 backdrop-blur-md border-t border-white/10 text-[#E9EEF5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand Column */}
          <div className="md:col-span-5 flex flex-col items-center md:items-start text-center md:text-left">
            <div className="flex items-center gap-4 mb-4">
              <motion.img
                whileHover={{ scale: 1.05, rotate: -2 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                src={Profile}
                alt="Ebubechukwu Onwukwe"
                className="h-14 w-14 rounded-2xl object-cover border border-white/15 shadow-[0_0_24px_rgba(139,92,246,0.25)]"
              />
              <div>
                <h2 className="text-xl sm:text-2xl font-display font-bold tracking-tight">
                  Ebubechukwu Onwukwe
                </h2>
                <p className="text-sm text-[#40E0FF] font-mono">
                  Team Lead / Software Engineer @ DueSpace Labs
                </p>
              </div>
            </div>

            <p className="text-sm sm:text-base text-[#94A3B8] max-w-sm leading-relaxed mb-6">
              Engineering scalable web applications with React, Next.js, TypeScript, Tailwind CSS, Django, and PostgreSQL.
            </p>

            {/* Social Icons Row */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    whileHover={{ y: -3, scale: 1.08 }}
                    whileTap={{ scale: 0.94 }}
                    className="h-10 w-10 rounded-xl bg-[#151A21] border border-white/10 flex items-center justify-center text-[#94A3B8] hover:text-[#40E0FF] hover:border-[#40E0FF]/50 hover:shadow-[0_0_16px_rgba(64,224,255,0.2)] transition-colors"
                  >
                    <Icon className="text-lg" />
                  </motion.a>
                );
              })}
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="md:col-span-3 flex flex-col items-center md:items-start">
            <h3 className="text-xs font-mono uppercase tracking-widest text-[#94A3B8] mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-center md:text-left">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.href;
                return (
                  <li key={link.name}>
                    <Link
                      to={link.href}
                      className={`inline-flex items-center gap-2 text-base transition-colors ${
                        isActive
                          ? 'text-[#40E0FF] font-semibold'
                          : 'text-[#CBD5E1] hover:text-[#40E0FF]'
                      }`}
                    >
                      {link.name}
                    </Link>
                  </li>
                );
              })}
              <li>
                <a
                  href={resume}
                  download
                  className="inline-flex items-center gap-1.5 text-base text-[#CBD5E1] hover:text-[#40E0FF] transition-colors"
                >
                  <span>Resume (PDF)</span>
                  <DocumentArrowDownIcon className="h-4 w-4" />
                </a>
              </li>
            </ul>
          </div>

          {/* Connect & Back to Top Column */}
          <div className="md:col-span-4 flex flex-col items-center md:items-start justify-between">
            <div className="w-full flex flex-col items-center md:items-start">
              <h3 className="text-xs font-mono uppercase tracking-widest text-[#94A3B8] mb-4">
                Connect & Explore
              </h3>
              <ul className="space-y-2.5 text-center md:text-left mb-6">
                {socialLinks.map((social) => (
                  <li key={social.name}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-base text-[#CBD5E1] hover:text-[#40E0FF] transition-colors"
                    >
                      {social.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <motion.button
              onClick={scrollToTop}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#151A21] border border-white/10 text-xs font-mono text-[#94A3B8] hover:text-[#40E0FF] hover:border-[#40E0FF]/40 transition-colors cursor-pointer"
            >
              <span>Back to top</span>
              <ArrowUpIcon className="h-3.5 w-3.5" />
            </motion.button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#94A3B8]">
          <p>© {new Date().getFullYear()} Ebubechukwu Onwukwe. All rights reserved.</p>
          <button
            onClick={() => setIsPrivacyOpen(true)}
            className="text-[#94A3B8] hover:text-[#40E0FF] transition-colors cursor-pointer"
          >
            Privacy Policy
          </button>
        </div>
      </div>

      {/* Privacy Policy Modal */}
      <AnimatePresence>
        {isPrivacyOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsPrivacyOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 12 }}
              transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
              className="relative bg-[#151A21] border border-white/15 p-6 sm:p-8 rounded-3xl max-w-lg w-full shadow-[0_0_40px_rgba(0,0,0,0.6)] z-10"
            >
              <button
                onClick={() => setIsPrivacyOpen(false)}
                aria-label="Close privacy policy"
                className="absolute top-4 right-4 text-[#94A3B8] hover:text-[#40E0FF] transition-colors p-2 rounded-xl hover:bg-white/5 cursor-pointer"
              >
                <IoClose className="text-2xl" />
              </button>
              <h2 className="text-2xl font-display font-bold mb-3 text-[#40E0FF]">
                Privacy Policy
              </h2>
              <p className="text-base leading-relaxed text-[#CBD5E1]">
                I respect your privacy. This site uses no cookies, and I do not collect or store your personal data. If you contact me via the form, that data is used only to reply to your inquiry.
              </p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </footer>
  );
};

export default Footer;
