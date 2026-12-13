import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Code2,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Mouse,
  Phone,
  Terminal,
  User,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { EASE_OUT_EXPO } from './MotionPrimitives';

const heroContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.04,
    },
  },
};

const heroItem = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE_OUT_EXPO },
  },
};

export function Hero() {
  const [imageFailed, setImageFailed] = useState(false);
  const { personal } = PORTFOLIO_DATA;

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-slate-200/70 pb-16 pt-12 dark:border-slate-800/80 sm:pb-24 sm:pt-16 lg:pb-24 lg:pt-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column */}
          <motion.div
            variants={heroContainer}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7"
          >
            {/* Status Pill */}
            <motion.div variants={heroItem} className="mb-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50/90 px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-sky-700 shadow-sm dark:border-sky-500/30 dark:bg-sky-500/10 dark:text-sky-300">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-sky-500" />
                </span>
                {personal.statusPill}
              </span>
            </motion.div>

            {/* Name & Role */}
            <motion.h1
              variants={heroItem}
              className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]"
            >
              {personal.fullName}
            </motion.h1>

            <motion.p
              variants={heroItem}
              className="mt-3 font-mono text-base font-semibold text-sky-600 dark:text-sky-400 sm:text-lg"
            >
              {personal.role}
            </motion.p>

            {/* Concise 2-line Intro */}
            <motion.p
              variants={heroItem}
              className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-[17px]"
            >
              {personal.tagline}
            </motion.p>

            {/* Direct Contact Info Strip */}
            <motion.div
              variants={heroItem}
              className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs text-slate-600 dark:text-slate-300 sm:text-sm"
            >
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-sky-500" />
                <span className="font-medium">{personal.location}</span>
              </span>

              <a
                href={personal.emailHref}
                className="inline-flex items-center gap-2 font-medium transition-colors hover:text-sky-600 dark:hover:text-sky-400"
              >
                <Mail className="h-4 w-4 shrink-0 text-sky-500" />
                <span>{personal.email}</span>
              </a>

              <a
                href={personal.phoneHref}
                className="inline-flex items-center gap-2 font-medium transition-colors hover:text-sky-600 dark:hover:text-sky-400"
              >
                <Phone className="h-4 w-4 shrink-0 text-sky-500" />
                <span>{personal.phone}</span>
              </a>
            </motion.div>

            {/* Primary & Secondary CTAs */}
            <motion.div
              variants={heroItem}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="group inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-3 text-sm font-semibold text-white shadow-sky-btn transition-all hover:-translate-y-0.5 hover:bg-sky-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 dark:hover:bg-sky-400 dark:focus-visible:ring-offset-[#070B14]"
              >
                <span>Explore Projects</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-800 shadow-sm transition-all hover:-translate-y-0.5 hover:border-sky-300 hover:text-sky-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-sky-500/40 dark:hover:text-sky-400"
              >
                <span>Get in Touch</span>
              </button>
            </motion.div>

            {/* Social Icon Row */}
            <motion.div
              variants={heroItem}
              className="mt-6 flex items-center gap-3"
            >
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/90 bg-white text-slate-700 shadow-sm transition-all hover:-translate-y-0.5 hover:border-sky-300 hover:text-sky-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-sky-500/40 dark:hover:text-sky-400"
              >
                <Github className="h-4.5 w-4.5" />
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/90 bg-white text-slate-700 shadow-sm transition-all hover:-translate-y-0.5 hover:border-sky-300 hover:text-sky-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-sky-500/40 dark:hover:text-sky-400"
              >
                <Linkedin className="h-4.5 w-4.5" />
              </a>
              <a
                href={personal.emailHref}
                aria-label="Send Email"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/90 bg-white text-slate-700 shadow-sm transition-all hover:-translate-y-0.5 hover:border-sky-300 hover:text-sky-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-sky-500/40 dark:hover:text-sky-400"
              >
                <Mail className="h-4.5 w-4.5" />
              </a>
            </motion.div>
          </motion.div>

          {/* Right Column: Developer Ringed Portrait + Floating Status Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.14, ease: EASE_OUT_EXPO }}
            className="flex flex-col items-center lg:col-span-5"
          >
            <div className="relative flex items-center justify-center">
              {/* Outer Ambient Sky Halo */}
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-full bg-gradient-to-tr from-sky-400/25 via-cyan-300/20 to-indigo-400/20 blur-2xl dark:from-sky-500/20 dark:via-cyan-400/15 dark:to-indigo-500/15"
              />

              {/* Top-Right Minimal Code Badge */}
              <div
                aria-hidden="true"
                className="absolute -right-2 top-5 z-20 flex h-10 w-10 items-center justify-center rounded-xl border border-sky-200 bg-white/95 text-sky-600 shadow-card backdrop-blur dark:border-sky-500/30 dark:bg-slate-900/95 dark:text-sky-400"
              >
                <Terminal className="h-4.5 w-4.5" />
              </div>

              {/* Portrait Ring Container */}
              <div className="relative h-64 w-64 rounded-full border-4 border-white bg-gradient-to-b from-sky-400/35 to-cyan-500/20 p-1.5 shadow-xl ring-1 ring-sky-300/70 dark:border-slate-900 dark:from-sky-500/30 dark:to-indigo-500/20 dark:ring-sky-500/30 sm:h-72 sm:w-72">
                <div className="h-full w-full overflow-hidden rounded-full bg-white dark:bg-slate-950">
                  {!imageFailed ? (
                    <img
                      src={personal.profileImage}
                      alt={`${personal.fullName} — ${personal.role}`}
                      onError={() => setImageFailed(true)}
                      className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="bg-dev-grid flex h-full w-full flex-col items-center justify-center p-6 text-center">
                      <div className="flex h-20 w-20 items-center justify-center rounded-full border border-sky-200 bg-sky-50 text-sky-600 shadow-inner dark:border-sky-500/30 dark:bg-sky-500/15 dark:text-sky-400">
                        <User className="h-10 w-10 stroke-[1.6]" />
                      </div>
                      <span className="mt-3 font-mono text-lg font-bold tracking-wider text-slate-900 dark:text-white">
                        {personal.initials}
                      </span>
                      <span className="mt-0.5 inline-flex items-center gap-1 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                        <Code2 className="h-3 w-3 text-sky-500" />
                        <span>public/profile.jpg</span>
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Bottom Floating Pill */}
              <div className="absolute -bottom-3.5 z-20 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5 font-mono text-xs font-semibold text-slate-800 shadow-card dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">
                <span className="h-2 w-2 rounded-full bg-sky-500" />
                <span>{personal.portraitBadge}</span>
              </div>
            </div>

            {/* Subtle Scroll Cue */}
            <motion.button
              type="button"
              onClick={() => scrollToSection('about')}
              aria-label="Scroll to About section"
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              className="mt-10 hidden items-center justify-center rounded-full p-1 text-slate-400 transition-colors hover:text-sky-500 dark:text-slate-500 dark:hover:text-sky-400 sm:inline-flex"
            >
              <Mouse className="h-5 w-5" />
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
