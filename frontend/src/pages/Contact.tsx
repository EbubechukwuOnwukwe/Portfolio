import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircleIcon,
  ExclamationCircleIcon,
  ClipboardDocumentIcon,
  CheckIcon,
  PaperAirplaneIcon,
  EnvelopeIcon,
} from '@heroicons/react/24/outline';
import { BsTwitterX } from 'react-icons/bs';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { Reveal } from '../components/MotionPrimitives';
import {
  EASE_OUT_EXPO,
  staggerContainerVariants,
  staggerItemVariants,
} from '../components/motionVariants';

const EMAIL = 'ebube5298@gmail.com';

const socialLinks = [
  { name: 'GitHub', icon: FaGithub, href: 'https://github.com/EbubechukwuOnwukwe' },
  { name: 'LinkedIn', icon: FaLinkedin, href: 'https://www.linkedin.com/in/ebubechukwu-onwukwe' },
  { name: 'Twitter / X', icon: BsTwitterX, href: 'https://x.com/Ebubechukw32885' },
];

const Contact = () => {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback if clipboard is unavailable
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus('submitting');
    setFeedbackMessage('');

    const formData = new FormData(form);
    const object = Object.fromEntries(Array.from(formData.entries()));
    const json = JSON.stringify(object);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: json,
      });
      const result = await response.json();
      if (result.success) {
        setStatus('success');
        setFeedbackMessage("Message sent successfully! I'll get back to you soon.");
        form.reset();
      } else {
        setStatus('error');
        setFeedbackMessage('Something went wrong. Please try again.');
      }
    } catch {
      setStatus('error');
      setFeedbackMessage('Network error. Please check your connection and try again.');
    }
  };

  return (
    <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 text-[#E9EEF5]">
      <Reveal>
        <div className="mb-10 sm:mb-12">
          <p className="text-xs font-mono uppercase tracking-widest text-[#40E0FF] mb-2">
            Get In Touch
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold tracking-tight">
            Contact
          </h1>
          <p className="mt-3 text-base sm:text-lg text-[#94A3B8] max-w-2xl">
            Have a project, collaboration, or engineering role in mind? Send a message or reach out directly.
          </p>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Info Column */}
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-5 space-y-5"
        >
          {/* Direct Email Card */}
          <motion.div
            variants={staggerItemVariants}
            className="rounded-3xl bg-[#151A21]/85 backdrop-blur-md border border-white/10 p-6"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="h-10 w-10 rounded-xl bg-[#40E0FF]/10 border border-[#40E0FF]/30 flex items-center justify-center text-[#40E0FF]">
                <EnvelopeIcon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-[#94A3B8]">
                  Direct Email
                </p>
                <a
                  href={`mailto:${EMAIL}`}
                  className="text-sm sm:text-base font-medium text-[#E9EEF5] hover:text-[#40E0FF] transition-colors break-all"
                >
                  {EMAIL}
                </a>
              </div>
            </div>

            <motion.button
              type="button"
              onClick={handleCopyEmail}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="mt-3 w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#0B0D10] border border-white/10 hover:border-[#40E0FF]/50 text-xs sm:text-sm font-mono text-[#CBD5E1] transition-colors cursor-pointer"
            >
              <AnimatePresence mode="wait">
                {copied ? (
                  <motion.span
                    key="copied"
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    className="inline-flex items-center gap-1.5 text-[#40E0FF]"
                  >
                    <CheckIcon className="h-4 w-4" />
                    Copied to clipboard!
                  </motion.span>
                ) : (
                  <motion.span
                    key="copy"
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    className="inline-flex items-center gap-1.5"
                  >
                    <ClipboardDocumentIcon className="h-4 w-4" />
                    Copy Email Address
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </motion.div>

          {/* Social Profiles Card */}
          <motion.div
            variants={staggerItemVariants}
            className="rounded-3xl bg-[#151A21]/85 backdrop-blur-md border border-white/10 p-6"
          >
            <p className="text-xs font-mono uppercase tracking-wider text-[#94A3B8] mb-4">
              Social Profiles
            </p>
            <div className="space-y-2.5">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ x: 4 }}
                    className="flex items-center justify-between p-3 rounded-xl bg-[#0B0D10]/70 border border-white/5 hover:border-[#8B5CF6]/50 text-[#CBD5E1] hover:text-[#E9EEF5] transition-colors"
                  >
                    <span className="inline-flex items-center gap-3 text-sm sm:text-base font-medium">
                      <Icon className="text-lg text-[#8B5CF6]" />
                      {social.name}
                    </span>
                    <span className="text-xs font-mono text-[#94A3B8]">↗</span>
                  </motion.a>
                );
              })}
            </div>
          </motion.div>
        </motion.div>

        {/* Right Form Column */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1, ease: EASE_OUT_EXPO }}
          className="lg:col-span-7 rounded-3xl bg-[#151A21]/85 backdrop-blur-md border border-white/10 p-6 sm:p-8 shadow-[0_20px_60px_rgba(0,0,0,0.45)]"
        >
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Web3Forms access key — public-facing token */}
            <input
              type="hidden"
              name="access_key"
              value={import.meta.env.VITE_WEB3FORMS_ACCESS_KEY}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-mono uppercase tracking-wider text-[#94A3B8] mb-2"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  required
                  name="name"
                  type="text"
                  placeholder="John Doe"
                  className="w-full bg-[#0B0D10] border border-white/10 px-4 py-3 rounded-xl text-sm sm:text-base text-[#E9EEF5] placeholder:text-[#64748B] focus:outline-none focus:border-[#40E0FF] focus:ring-1 focus:ring-[#40E0FF]/40 transition-all"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-mono uppercase tracking-wider text-[#94A3B8] mb-2"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  required
                  name="email"
                  type="email"
                  placeholder="john@example.com"
                  className="w-full bg-[#0B0D10] border border-white/10 px-4 py-3 rounded-xl text-sm sm:text-base text-[#E9EEF5] placeholder:text-[#64748B] focus:outline-none focus:border-[#40E0FF] focus:ring-1 focus:ring-[#40E0FF]/40 transition-all"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block text-xs font-mono uppercase tracking-wider text-[#94A3B8] mb-2"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                required
                name="subject"
                type="text"
                placeholder="Project inquiry or role"
                className="w-full bg-[#0B0D10] border border-white/10 px-4 py-3 rounded-xl text-sm sm:text-base text-[#E9EEF5] placeholder:text-[#64748B] focus:outline-none focus:border-[#40E0FF] focus:ring-1 focus:ring-[#40E0FF]/40 transition-all"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-mono uppercase tracking-wider text-[#94A3B8] mb-2"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                required
                name="message"
                rows={5}
                placeholder="Tell me about your project, timeline, or how we can work together..."
                className="w-full bg-[#0B0D10] border border-white/10 px-4 py-3 rounded-xl text-sm sm:text-base text-[#E9EEF5] placeholder:text-[#64748B] focus:outline-none focus:border-[#40E0FF] focus:ring-1 focus:ring-[#40E0FF]/40 transition-all resize-y"
              />
            </div>

            {/* Inline Animated Feedback Banner */}
            <AnimatePresence>
              {feedbackMessage && (
                <motion.div
                  initial={{ opacity: 0, y: -8, height: 0 }}
                  animate={{ opacity: 1, y: 0, height: 'auto' }}
                  exit={{ opacity: 0, y: -8, height: 0 }}
                  className={`flex items-center gap-2.5 p-3.5 rounded-xl text-sm border ${
                    status === 'success'
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                      : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
                  }`}
                >
                  {status === 'success' ? (
                    <CheckCircleIcon className="h-5 w-5 shrink-0" />
                  ) : (
                    <ExclamationCircleIcon className="h-5 w-5 shrink-0" />
                  )}
                  <span>{feedbackMessage}</span>
                </motion.div>
              )}
            </AnimatePresence>

            <motion.button
              whileHover={{ scale: 1.015, y: -1 }}
              whileTap={{ scale: 0.985 }}
              type="submit"
              disabled={status === 'submitting'}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#8B5CF6] hover:bg-[#7C3AED] disabled:opacity-60 text-white font-display font-bold py-3.5 px-6 rounded-xl text-sm sm:text-base shadow-[0_0_24px_rgba(139,92,246,0.35)] hover:shadow-[0_0_32px_rgba(139,92,246,0.55)] transition-all cursor-pointer"
            >
              {status === 'submitting' ? (
                <>
                  <motion.span
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 0.9, ease: 'linear' }}
                    className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full"
                  />
                  <span>Sending Message...</span>
                </>
              ) : status === 'error' ? (
                <span>Retry Sending</span>
              ) : (
                <>
                  <span>Send Message</span>
                  <PaperAirplaneIcon className="h-4 w-4" />
                </>
              )}
            </motion.button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
