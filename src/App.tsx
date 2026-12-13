import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutEducation } from './components/AboutEducation';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Credentials } from './components/Credentials';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { EASE_OUT_EXPO, ScrollProgressBar } from './components/MotionPrimitives';
import { PORTFOLIO_DATA } from './data/portfolioData';

const TRACKED_SECTIONS = [
  'home',
  'about',
  'education',
  'skills',
  'projects',
  'contact',
];

export function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    }
    return 'light';
  });

  const [activeSection, setActiveSection] = useState<string>('home');
  const [emailCopied, setEmailCopied] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('theme', theme);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [theme]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY + 140;
      let current = 'home';

      for (const id of TRACKED_SECTIONS) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY;
          if (scrollY >= top) {
            current = id;
          }
        }
      }

      if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 60) {
        current = 'contact';
      }

      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleCopyEmail = async () => {
    const email = PORTFOLIO_DATA.personal.email;
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = email;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setEmailCopied(true);
    window.setTimeout(() => {
      setEmailCopied(false);
    }, 2400);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-atmosphere relative min-h-screen bg-[#F4F8FC] text-slate-900 transition-colors duration-200 dark:bg-[#070B14] dark:text-slate-100">
        {/* Subtle Global Architectural Grid */}
        <div
          aria-hidden="true"
          className="bg-dev-grid pointer-events-none fixed inset-0 z-0 opacity-85"
        />

        <div className="relative z-10">
          <ScrollProgressBar />

          <Navbar
            theme={theme}
            onToggleTheme={handleToggleTheme}
            activeSection={activeSection}
          />

          <main>
            <Hero />
            <AboutEducation />
            <Skills />
            <Projects />
            <Credentials />
            <Contact onCopyEmail={handleCopyEmail} emailCopied={emailCopied} />
          </main>

          <Footer />
        </div>

        {/* Copy Email Toast Notification */}
        <AnimatePresence>
          {emailCopied && (
            <motion.div
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
              className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-xl border border-sky-200 bg-white px-4 py-3 text-xs font-semibold text-slate-800 shadow-card-hover dark:border-sky-500/30 dark:bg-slate-900 dark:text-slate-100 sm:text-sm"
            >
              <CheckCircle2 className="h-4 w-4 text-sky-500" />
              <span>Email copied: {PORTFOLIO_DATA.personal.email}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}

export default App;
