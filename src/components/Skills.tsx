import { motion } from 'framer-motion';
import { Code2, Cpu, Database, Terminal } from 'lucide-react';
import { PORTFOLIO_DATA, SkillCategory } from '../data/portfolioData';
import {
  SectionHeading,
  cardItemVariants,
  staggerContainerVariants,
} from './MotionPrimitives';

function CategoryIcon({ name }: { name: SkillCategory['iconName'] }) {
  const iconClass = 'h-5 w-5';
  switch (name) {
    case 'code':
      return <Code2 className={iconClass} />;
    case 'terminal':
      return <Terminal className={iconClass} />;
    case 'cpu':
      return <Cpu className={iconClass} />;
    case 'database':
      return <Database className={iconClass} />;
  }
}

export function Skills() {
  const marqueeItems = [
    ...PORTFOLIO_DATA.techMarquee,
    ...PORTFOLIO_DATA.techMarquee,
  ];

  return (
    <section
      id="skills"
      className="border-b border-slate-200/70 py-16 dark:border-slate-800/80 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Core Skills"
          title="A toolkit for building modern web interfaces"
          description="From responsive React & TypeScript interfaces to Firebase real-time sync and developer tooling — here is what I work with day to day."
        />

        {/* Animated Tech Stack Strip */}
        <div className="relative mb-10 overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <div className="animate-marquee gap-3.5">
            {marqueeItems.map((tech, idx) => (
              <div
                key={`${tech.code}-${idx}`}
                className="inline-flex shrink-0 items-center gap-2.5 rounded-2xl border border-slate-200/90 bg-white/95 px-4 py-2.5 shadow-card dark:border-slate-800 dark:bg-slate-900/90"
              >
                <span
                  className={`flex h-7 w-7 items-center justify-center rounded-lg font-mono text-[11px] font-bold ${tech.accentClass}`}
                >
                  {tech.code}
                </span>
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 sm:text-sm">
                  {tech.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 4 Numbered Developer Skill Cards */}
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.08 }}
          className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6"
        >
          {PORTFOLIO_DATA.skillCategories.map((category) => (
            <motion.div
              key={category.id}
              variants={cardItemVariants}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white/95 p-6 shadow-card transition-all hover:border-sky-300/80 hover:shadow-card-hover dark:border-slate-800 dark:bg-slate-900/80 dark:shadow-dark-card dark:hover:border-sky-500/40"
            >
              {/* Top Gradient Accent Bar */}
              <div
                aria-hidden="true"
                className={`absolute left-0 right-0 top-0 h-[3px] bg-gradient-to-r ${category.accentBarClass}`}
              />

              <div>
                {/* Card Header: Index Number + Category Icon */}
                <div className="flex items-center justify-between">
                  <span className="font-mono text-2xl font-bold tracking-tight text-slate-200 transition-colors group-hover:text-sky-200 dark:text-slate-800 dark:group-hover:text-sky-900">
                    {category.index}
                  </span>

                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl border transition-transform duration-200 group-hover:scale-105 ${category.iconBoxClass}`}
                  >
                    <CategoryIcon name={category.iconName} />
                  </div>
                </div>

                {/* Title & Subtitle */}
                <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-slate-50">
                  {category.title}
                </h3>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {category.subtitle}
                </p>

                {/* Skill Badges */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-sky-200/80 bg-sky-50/70 px-3 py-1.5 text-xs font-medium text-sky-900 transition-colors hover:border-sky-400 hover:bg-sky-100/80 dark:border-sky-500/25 dark:bg-sky-500/10 dark:text-sky-200 dark:hover:border-sky-400/50 dark:hover:bg-sky-500/20"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Footer Metadata */}
              <div className="mt-6 border-t border-slate-100 pt-3.5 dark:border-slate-800/80">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  {category.skills.length} SKILLS
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
