import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, BookOpen, Github, Globe } from 'lucide-react';
import type { ProjectData } from '../../data/projects';
import { getProjectVisual } from './projectVisuals';

interface ProjectCardProps {
  project: ProjectData;
  index: number;
  onOpenDetail: (project: ProjectData, triggerEl?: HTMLElement | null) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  index,
  onOpenDetail,
}) => {
  const visual = getProjectVisual(project.id, index);
  const isReversed = index % 2 === 1;
  const visibleTech = project.techStack.slice(0, 6);
  const remainingTechCount = Math.max(0, project.techStack.length - visibleTech.length);
  const topHighlights = project.shortHighlights.slice(0, 3);

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative overflow-hidden rounded-[2rem] border border-slate-200/85 dark:border-white/[0.09] bg-white/80 dark:bg-[#070b14]/85 backdrop-blur-2xl shadow-[0_24px_70px_-32px_rgba(15,23,42,0.16)] dark:shadow-[0_32px_90px_-36px_rgba(0,0,0,0.85)] transition-colors duration-500 ${visual.accentBorderHover}`}
    >
      {/* Top Specular Edge Hairline */}
      <div
        className={`pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r ${visual.accentRimGradient}`}
        aria-hidden="true"
      />

      {/* Subtle Ambient Accent Backlight */}
      <div
        className={`pointer-events-none absolute -top-24 ${
          isReversed ? '-right-24' : '-left-24'
        } w-80 h-80 rounded-full blur-[110px] opacity-0 group-hover:opacity-100 transition-opacity duration-700`}
        style={{ background: visual.accentSoftGlow }}
        aria-hidden="true"
      />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-14 p-5 sm:p-8 lg:p-10 items-center">
        {/* Visual Showcase Stage (Always first on mobile; alternates left/right on desktop) */}
        <div
          className={`lg:col-span-6 xl:col-span-7 ${
            isReversed ? 'lg:order-2' : 'lg:order-1'
          }`}
        >
          <button
            type="button"
            onClick={(e) => onOpenDetail(project, e.currentTarget)}
            aria-label={`Open full case study for ${project.name}`}
            className="group/visual relative block w-full text-left overflow-hidden rounded-2xl bg-[#030712] ring-1 ring-slate-900/10 dark:ring-white/[0.12] shadow-[0_22px_55px_-20px_rgba(0,0,0,0.65)] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 cursor-pointer"
          >
            {/* 16:9 Bespoke Artwork Canvas */}
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#030712]">
              <img
                src={visual.image}
                alt={visual.alt}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover/visual:scale-[1.035]"
              />

              {/* Subtle Cinematic Edge Vignette */}
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030712]/80 via-transparent to-[#030712]/15"
                aria-hidden="true"
              />

              {/* Subtle Top Glass Glint */}
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"
                aria-hidden="true"
              />

              {/* Minimal Bottom Bar Over Artwork */}
              <div className="absolute inset-x-3.5 bottom-3.5 sm:inset-x-5 sm:bottom-4 flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#030712]/70 backdrop-blur-xl border border-white/15 text-[11px] font-mono text-slate-200 tracking-tight">
                  <Globe className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span className="truncate">{visual.domain}</span>
                </span>

                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-xl border border-white/15 text-[11px] font-medium text-white opacity-90 sm:opacity-0 sm:translate-y-1 group-hover/visual:opacity-100 group-hover/visual:translate-y-0 transition-all duration-300">
                  <span>Inspect Case Study</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </button>
        </div>

        {/* Editorial Narrative Column */}
        <div
          className={`lg:col-span-6 xl:col-span-5 flex flex-col ${
            isReversed ? 'lg:order-1' : 'lg:order-2'
          }`}
        >
          {/* Unboxed Editorial Metadata Line */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400 mb-3">
            <span className={visual.accentTextClass}>{visual.indexLabel}</span>
            <span className="text-slate-300 dark:text-slate-600">·</span>
            <span>{project.category}</span>
            <span className="text-slate-300 dark:text-slate-600">·</span>
            <span className="text-slate-700 dark:text-slate-200">{project.typeBadge}</span>
          </div>

          {/* Project Display Title & Subtitle */}
          <h3 className="font-[family-name:var(--font-space)] text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.08]">
            {project.name}
          </h3>
          <p className={`text-sm sm:text-[15px] font-medium mt-1.5 ${visual.accentTextClass}`}>
            {project.tagline}
          </p>

          {/* Summary Copy */}
          <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-slate-300/90">
            {project.description}
          </p>

          {/* Concise Engineering Highlights (Clean unboxed typography) */}
          <ul className="mt-5 space-y-2">
            {topHighlights.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-xs sm:text-[13px] leading-snug text-slate-600 dark:text-slate-300"
              >
                <span
                  className={`mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${visual.accentDotBg}`}
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {/* Unboxed Hairline KPI Strip */}
          <div className="mt-6 py-4 border-y border-slate-200/80 dark:border-white/[0.08] grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-3.5">
            {project.keyMetrics.map((metric, idx) => (
              <div key={idx} className="min-w-0">
                <div className="font-[family-name:var(--font-space)] text-base sm:text-lg font-bold tracking-tight tabular-nums text-slate-900 dark:text-white truncate">
                  {metric.value}
                </div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>

          {/* Clean Inline Tech Stack Metadata */}
          <p className="mt-4 font-mono text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
            {visibleTech.join(' · ')}
            {remainingTechCount > 0 && (
              <span className="text-slate-400 dark:text-slate-500">
                {' '}
                · +{remainingTechCount} more
              </span>
            )}
          </p>

          {/* Clear Action Hierarchy */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-[13px] font-semibold tracking-tight transition-all duration-300 cursor-pointer ${visual.primaryCtaClass}`}
            >
              <span>Launch Live App</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={(e) => onOpenDetail(project, e.currentTarget)}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-[13px] font-semibold text-slate-800 dark:text-slate-100 bg-slate-100/80 hover:bg-slate-200/80 dark:bg-white/[0.06] dark:hover:bg-white/[0.12] border border-slate-200/90 dark:border-white/[0.12] transition-all duration-300 cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Case Study</span>
            </button>

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.name} source code on GitHub`}
              className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-medium text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100/70 dark:hover:bg-white/[0.06] transition-colors duration-200 cursor-pointer"
            >
              <Github className="w-4 h-4" />
              <span>Source</span>
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
};
