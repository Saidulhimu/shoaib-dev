import { motion } from 'framer-motion';
import { Award, Calendar, Users } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import {
  SectionHeading,
  cardItemVariants,
  staggerContainerVariants,
} from './MotionPrimitives';

export function Credentials() {
  return (
    <section
      id="credentials"
      className="border-b border-slate-200/70 py-16 dark:border-slate-800/80 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Credentials & Community"
          title="Certifications & Leadership"
          description="Continuous learning in machine learning & risk analysis alongside active campus technical and event leadership."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Left Column: Certifications & Training */}
          <div>
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-200 bg-sky-50 text-sky-600 shadow-sm dark:border-sky-500/30 dark:bg-sky-500/15 dark:text-sky-400">
                <Award className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-50">
                Certifications & Training
              </h3>
            </div>

            <motion.div
              variants={staggerContainerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              className="space-y-4"
            >
              {PORTFOLIO_DATA.certifications.map((cert) => (
                <motion.div
                  key={cert.title}
                  variants={cardItemVariants}
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.2 }}
                  className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white/95 p-5 shadow-card transition-all hover:border-sky-300/80 hover:shadow-card-hover dark:border-slate-800 dark:bg-slate-900/80 dark:shadow-dark-card dark:hover:border-sky-500/40"
                >
                  <div
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 top-0 w-[3px] bg-gradient-to-b from-sky-500 to-cyan-400"
                  />
                  <div className="flex flex-wrap items-start justify-between gap-2 pl-2">
                    <div>
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                        {cert.code}
                      </span>
                      <h4 className="mt-1 text-sm font-bold text-slate-900 dark:text-slate-50 sm:text-base">
                        {cert.title}
                      </h4>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                      <Calendar className="h-3 w-3 text-sky-500" />
                      <span>{cert.date}</span>
                    </span>
                  </div>
                  <p className="mt-1.5 pl-2 text-xs font-medium text-slate-600 dark:text-slate-400 sm:text-sm">
                    {cert.issuer}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Leadership & Activities */}
          <div>
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-200 bg-indigo-50 text-indigo-600 shadow-sm dark:border-indigo-500/30 dark:bg-indigo-500/15 dark:text-indigo-400">
                <Users className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-50">
                Leadership & Activities
              </h3>
            </div>

            <motion.div
              variants={staggerContainerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              className="space-y-4"
            >
              {PORTFOLIO_DATA.leadership.map((item) => (
                <motion.div
                  key={`${item.role}-${item.organization}`}
                  variants={cardItemVariants}
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.2 }}
                  className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white/95 p-5 shadow-card transition-all hover:border-sky-300/80 hover:shadow-card-hover dark:border-slate-800 dark:bg-slate-900/80 dark:shadow-dark-card dark:hover:border-sky-500/40"
                >
                  <div
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 top-0 w-[3px] bg-gradient-to-b from-indigo-500 to-sky-400"
                  />
                  <div className="flex flex-wrap items-start justify-between gap-2 pl-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                          {item.code}
                        </span>
                        <span className="text-slate-300 dark:text-slate-700">•</span>
                        <p className="font-mono text-xs font-semibold text-sky-600 dark:text-sky-400">
                          {item.role}
                        </p>
                      </div>
                      <h4 className="mt-1 text-sm font-bold text-slate-900 dark:text-slate-50 sm:text-base">
                        {item.organization}
                      </h4>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                      <Calendar className="h-3 w-3 text-sky-500" />
                      <span>{item.period}</span>
                    </span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
