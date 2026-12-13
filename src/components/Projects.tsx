import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  BellRing,
  CheckCircle2,
  Database,
  FolderGit2,
  Github,
  Layers,
  LayoutDashboard,
  Radio,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import {
  EASE_OUT_EXPO,
  SectionHeading,
  cardItemVariants,
  staggerContainerVariants,
} from './MotionPrimitives';

const ARCHITECTURE_ICONS = [Radio, Database, BellRing, LayoutDashboard];

export function Projects() {
  const featuredProject = PORTFOLIO_DATA.projects.find((p) => p.featured);
  const secondaryProjects = PORTFOLIO_DATA.projects.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      className="border-b border-slate-200/70 py-16 dark:border-slate-800/80 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Selected Work"
          title="Explore Projects"
          description="Real-time cloud-connected dashboards, IoT telemetry workflows, and responsive React interfaces."
        />

        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.06 }}
          className="space-y-6"
        >
          {/* Featured Flagship Project Card */}
          {featuredProject && (
            <motion.article
              variants={cardItemVariants}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
              className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white/95 shadow-card transition-all hover:border-sky-300/80 hover:shadow-card-hover dark:border-slate-800 dark:bg-slate-900/85 dark:shadow-dark-card dark:hover:border-sky-500/40"
            >
              {/* Top Gradient Accent Bar */}
              <div
                aria-hidden="true"
                className="h-[3px] w-full bg-gradient-to-r from-sky-500 via-cyan-400 to-indigo-500"
              />

              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Left Content */}
                <div className="p-6 sm:p-8 lg:col-span-8">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-lg font-bold text-slate-300 dark:text-slate-700">
                      {featuredProject.index}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-sky-50 px-3 py-1 font-mono text-[11px] font-semibold text-sky-700 dark:border-sky-500/30 dark:bg-sky-500/15 dark:text-sky-300">
                      <Layers className="h-3.5 w-3.5" />
                      <span>{featuredProject.badge}</span>
                    </span>
                    {featuredProject.timeline && (
                      <span className="font-mono text-xs font-medium text-slate-500 dark:text-slate-400">
                        • {featuredProject.timeline}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 text-xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
                    {featuredProject.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                    {featuredProject.summary}
                  </p>

                  <ul className="mt-5 space-y-3">
                    {featuredProject.highlights.map((highlight, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-500" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {featuredProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-sky-200/80 bg-sky-50/70 px-2.5 py-1 font-mono text-xs font-medium text-sky-900 dark:border-sky-500/25 dark:bg-sky-500/10 dark:text-sky-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right System Pipeline Panel */}
                {featuredProject.architectureNodes && (
                  <div className="border-t border-slate-200/80 bg-slate-50/90 p-6 dark:border-slate-800 dark:bg-slate-950/70 sm:p-8 lg:col-span-4 lg:border-l lg:border-t-0">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        System Data Flow
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-400">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        Live Sync
                      </span>
                    </div>

                    <div className="mt-5 space-y-3">
                      {featuredProject.architectureNodes.map((node, index) => {
                        const Icon =
                          ARCHITECTURE_ICONS[index] ?? LayoutDashboard;
                        return (
                          <div
                            key={node}
                            className="flex items-center gap-3 rounded-xl border border-slate-200/90 bg-white px-3.5 py-3 shadow-sm dark:border-slate-800 dark:bg-slate-900/90"
                          >
                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-sky-200 bg-sky-50 text-sky-600 dark:border-sky-500/30 dark:bg-sky-500/15 dark:text-sky-400">
                              <Icon className="h-4 w-4" />
                            </div>
                            <div className="min-w-0">
                              <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                                Stage 0{index + 1}
                              </p>
                              <p className="truncate text-xs font-semibold text-slate-800 dark:text-slate-200">
                                {node}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </motion.article>
          )}

          {/* Secondary Project Card */}
          {secondaryProjects.map((project) => (
            <motion.article
              key={project.id}
              variants={cardItemVariants}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
              className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white/95 p-6 shadow-card transition-all hover:border-sky-300/80 hover:shadow-card-hover dark:border-slate-800 dark:bg-slate-900/80 dark:shadow-dark-card dark:hover:border-sky-500/40 sm:p-8"
            >
              <div
                aria-hidden="true"
                className="absolute left-0 right-0 top-0 h-[3px] bg-gradient-to-r from-emerald-500 via-cyan-400 to-sky-500"
              />

              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-lg font-bold text-slate-300 dark:text-slate-700">
                      {project.index}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-100 px-3 py-1 font-mono text-[11px] font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                      <FolderGit2 className="h-3.5 w-3.5 text-sky-500" />
                      <span>{project.badge}</span>
                    </span>
                  </div>

                  <h3 className="mt-3.5 text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                    {project.title}
                  </h3>
                </div>

                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-4 py-2.5 font-mono text-xs font-semibold text-slate-800 shadow-sm transition-all hover:-translate-y-0.5 hover:border-sky-300 hover:text-sky-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200 dark:hover:border-sky-500/40 dark:hover:text-sky-400"
                  >
                    <Github className="h-4 w-4" />
                    <span>github.com/Shoaib-al</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>

              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                {project.summary}
              </p>

              <ul className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-3">
                {project.highlights.map((highlight, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 rounded-xl border border-slate-200/80 bg-slate-50/80 p-4 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300 sm:text-sm"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-500" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-sky-200/80 bg-sky-50/70 px-2.5 py-1 font-mono text-xs font-medium text-sky-900 dark:border-sky-500/25 dark:bg-sky-500/10 dark:text-sky-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
