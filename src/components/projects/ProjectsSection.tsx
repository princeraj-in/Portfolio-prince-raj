import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { projectsData } from '../../data/projects';
import type { ProjectData } from '../../data/projects';
import { ProjectCard } from './ProjectCard';
import { ProjectDetailModal } from './ProjectDetailModal';

export const ProjectsSection: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null);
  const triggerElementRef = useRef<HTMLElement | null>(null);

  const handleOpenDetail = (project: ProjectData, triggerEl?: HTMLElement | null) => {
    triggerElementRef.current = triggerEl || (document.activeElement as HTMLElement | null);
    setSelectedProject(project);
  };

  const handleCloseDetail = () => {
    setSelectedProject(null);
  };

  return (
    <section
      id="projects"
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-20"
    >
      {/* Subtle Ambient Atmospheric Wash */}
      <div
        className="pointer-events-none absolute top-28 left-1/2 -translate-x-1/2 w-[min(92vw,900px)] h-[360px] rounded-full opacity-40 dark:opacity-25 blur-[130px] -z-10"
        style={{
          background:
            'radial-gradient(ellipse at 30% 50%, rgba(6, 182, 212, 0.22), transparent 60%), radial-gradient(ellipse at 75% 50%, rgba(16, 185, 129, 0.18), transparent 60%)',
        }}
        aria-hidden="true"
      />

      {/* Editorial Section Header */}
      <div className="mb-14 sm:mb-20 flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200/80 dark:border-white/[0.08]">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-3"
        >
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">
            Selected Production Work{' '}
            <span className="mx-1.5 text-slate-300 dark:text-slate-600">·</span>{' '}
            <span className="text-cyan-600 dark:text-cyan-400">02 Flagship Systems</span>
          </p>

          <h2 className="font-[family-name:var(--font-space)] text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight leading-[1.04] text-slate-900 dark:text-white">
            Engineered to Ship.
            <span className="block text-slate-400 dark:text-slate-500 font-medium">
              Built for Real Users.
            </span>
          </h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-md leading-relaxed lg:text-right"
        >
          End-to-end production platforms architected for zero-friction performance, resilient cloud sync, and real-world daily usage.
        </motion.p>
      </div>

      {/* Full-Width Alternating Editorial Showcase Rows */}
      <div className="space-y-12 sm:space-y-16 lg:space-y-20">
        {projectsData.map((project, idx) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={idx}
            onOpenDetail={handleOpenDetail}
          />
        ))}
      </div>

      {/* Liquid Glass Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectDetailModal
            project={selectedProject}
            onClose={handleCloseDetail}
            triggerElement={triggerElementRef.current}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

export default ProjectsSection;
