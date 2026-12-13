import { motion } from 'framer-motion';
import {
  BookOpen,
  Compass,
  Globe,
  GraduationCap,
  MapPin,
  Terminal,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import {
  EASE_OUT_EXPO,
  SectionHeading,
  SectionReveal,
  cardItemVariants,
  staggerContainerVariants,
} from './MotionPrimitives';

export function AboutEducation() {
  const { personal, education } = PORTFOLIO_DATA;

  return (
    <section
      id="about"
      className="border-b border-slate-200/70 py-16 dark:border-slate-800/80 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Background & Academics"
          title="About Me & Education"
          description="Engineering dependable frontend workflows backed by computer science fundamentals."
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left: Bio + Developer Quick-Spec Block */}
          <SectionReveal className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white/95 p-6 shadow-card dark:border-slate-800 dark:bg-slate-900/80 dark:shadow-dark-card sm:p-7">
              <div
                aria-hidden="true"
                className="absolute left-0 right-0 top-0 h-[3px] bg-gradient-to-r from-sky-500 via-cyan-400 to-blue-500"
              />

              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-50">
                  Developer Profile
                </h3>
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-sky-50 px-2.5 py-1 font-mono text-[11px] font-semibold text-sky-700 dark:border-sky-500/30 dark:bg-sky-500/15 dark:text-sky-300">
                  <Terminal className="h-3.5 w-3.5" />
                  <span>profile.ts</span>
                </span>
              </div>

              {/* Developer Spec Grid */}
              <div className="mt-4 rounded-xl border border-slate-200/80 bg-slate-50/90 p-3.5 font-mono text-xs dark:border-slate-800 dark:bg-slate-950/80">
                <div className="space-y-1.5">
                  {personal.quickSpecs.map((spec) => (
                    <div key={spec.key} className="flex flex-wrap gap-x-2">
                      <span className="text-sky-600 dark:text-sky-400">
                        {spec.key}:
                      </span>
                      <span className="text-slate-700 dark:text-slate-300">
                        &quot;{spec.value}&quot;
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5 space-y-3.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {personal.aboutParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              {/* Languages */}
              <div className="mt-6 border-t border-slate-200/80 pt-5 dark:border-slate-800">
                <div className="mb-3 flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  <Globe className="h-3.5 w-3.5 text-sky-500" />
                  <span>Languages</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {personal.languages.map((lang) => (
                    <span
                      key={lang.name}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200/80 bg-sky-50/70 px-3 py-1.5 text-xs font-medium text-slate-700 dark:border-sky-500/25 dark:bg-sky-500/10 dark:text-slate-300"
                    >
                      <span className="font-semibold text-slate-900 dark:text-slate-100">
                        {lang.name}
                      </span>
                      <span className="text-slate-400">•</span>
                      <span>{lang.level}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Interests */}
              <div className="mt-5 border-t border-slate-200/80 pt-5 dark:border-slate-800">
                <div className="mb-3 flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  <Compass className="h-3.5 w-3.5 text-sky-500" />
                  <span>Interests</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {personal.interests.map((interest) => (
                    <span
                      key={interest}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-300"
                    >
                      <BookOpen className="h-3 w-3 text-sky-500" />
                      <span>{interest}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </SectionReveal>

          {/* Right: Structured Education Timeline */}
          <div id="education" className="scroll-mt-24 lg:col-span-7">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-200 bg-sky-50 text-sky-600 shadow-sm dark:border-sky-500/30 dark:bg-sky-500/15 dark:text-sky-400">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-50">
                  Education Timeline
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Academic qualifications & coursework
                </p>
              </div>
            </div>

            <div className="relative pl-6 sm:pl-8">
              {/* Animated Timeline Line */}
              <motion.div
                aria-hidden="true"
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
                className="absolute bottom-3 left-2 top-3 w-[2px] origin-top bg-gradient-to-b from-sky-500 via-cyan-300 to-transparent dark:via-sky-800 sm:left-3"
              />

              <motion.div
                variants={staggerContainerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                className="space-y-5"
              >
                {education.map((edu, index) => (
                  <motion.article
                    key={edu.institution}
                    variants={cardItemVariants}
                    whileHover={{ y: -3 }}
                    transition={{ duration: 0.2 }}
                    className="group relative rounded-2xl border border-slate-200/90 bg-white/95 p-5 shadow-card transition-all hover:border-sky-300/80 hover:shadow-card-hover dark:border-slate-800 dark:bg-slate-900/80 dark:shadow-dark-card dark:hover:border-sky-500/40 sm:p-6"
                  >
                    {/* Timeline Node Dot */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[22px] top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 sm:-left-[26px] ${
                        index === 0
                          ? 'border-sky-500 bg-sky-500 ring-4 ring-sky-500/20'
                          : 'border-sky-300 bg-white dark:border-sky-700 dark:bg-slate-900'
                      }`}
                    />

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-xs font-bold text-slate-300 dark:text-slate-700">
                          {edu.index}
                        </span>
                        <span className="inline-flex items-center rounded-md border border-sky-200 bg-sky-50 px-2.5 py-0.5 font-mono text-xs font-semibold text-sky-700 dark:border-sky-500/30 dark:bg-sky-500/15 dark:text-sky-300">
                          {edu.period}
                        </span>
                      </div>
                      <span className="font-mono text-[11px] font-medium text-slate-500 dark:text-slate-400">
                        {edu.status}
                      </span>
                    </div>

                    <h4 className="mt-3 text-base font-bold text-slate-900 dark:text-slate-50 sm:text-lg">
                      {edu.institution}
                    </h4>

                    <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-300">
                      {edu.degree}
                    </p>

                    <div className="mt-3.5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500 dark:text-slate-400">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-sky-500" />
                        <span>{edu.location}</span>
                      </span>
                      {edu.details && (
                        <span className="inline-flex items-center rounded-md border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-mono font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                          {edu.details}
                        </span>
                      )}
                    </div>
                  </motion.article>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
