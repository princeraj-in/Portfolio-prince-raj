import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'motion/react';
import {
  X,
  ArrowUpRight,
  Github,
  CheckCircle2,
  Globe,
} from 'lucide-react';
import type { ProjectData } from '../../data/projects';
import { ProjectArchitecture } from './ProjectArchitecture';
import { getProjectVisual } from './projectVisuals';

interface ProjectDetailModalProps {
  project: ProjectData;
  onClose: () => void;
  triggerElement?: HTMLElement | null;
}

type ModalTab = 'overview' | 'architecture' | 'stack';

const MODAL_TABS: { id: ModalTab; label: string }[] = [
  { id: 'overview', label: 'System Overview' },
  { id: 'architecture', label: 'Architecture & Tradeoffs' },
  { id: 'stack', label: 'Stack Breakdown' },
];

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
  triggerElement,
}) => {
  const [activeModalTab, setActiveModalTab] = useState<ModalTab>('overview');
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const scrollBodyRef = useRef<HTMLDivElement>(null);

  const visual = getProjectVisual(project.id, 0);

  useEffect(() => {
    const prevFocused = triggerElement || (document.activeElement as HTMLElement | null);

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 50);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab' && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const firstElement = focusable[0];
        const lastElement = focusable[focusable.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            e.preventDefault();
            lastElement.focus();
          }
        } else {
          if (document.activeElement === lastElement) {
            e.preventDefault();
            firstElement.focus();
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
      if (prevFocused && typeof prevFocused.focus === 'function') {
        prevFocused.focus();
      }
    };
  }, [onClose, triggerElement]);

  // Reset modal scroll position smoothly when changing tabs
  useEffect(() => {
    if (scrollBodyRef.current) {
      scrollBodyRef.current.scrollTop = 0;
    }
  }, [activeModalTab]);

  return createPortal(
    <div
      className="fixed inset-0 z-[99999] flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      data-lenis-prevent
    >
      {/* Frosted Obsidian Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.24 }}
        onClick={onClose}
        className="fixed inset-0 bg-slate-950/75 dark:bg-black/80 backdrop-blur-2xl"
        aria-hidden="true"
      />

      {/* Refractive Liquid Glass Modal Shell */}
      <motion.div
        ref={modalRef}
        initial={{ opacity: 0, scale: 0.96, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 16 }}
        transition={{ type: 'spring', damping: 28, stiffness: 300 }}
        className="relative z-10 w-full max-w-4xl max-h-[90vh] flex flex-col rounded-3xl sm:rounded-[2rem] overflow-hidden border border-white/[0.16] text-slate-100"
        style={{
          background:
            'linear-gradient(155deg, rgba(15, 23, 42, 0.86) 0%, rgba(5, 9, 18, 0.94) 55%, rgba(7, 12, 24, 0.96) 100%)',
          backdropFilter: 'blur(40px) saturate(180%)',
          WebkitBackdropFilter: 'blur(40px) saturate(180%)',
          boxShadow:
            '0 40px 100px -20px rgba(0, 0, 0, 0.85), inset 0 1px 0 rgba(255, 255, 255, 0.24), inset 0 -1px 0 rgba(255, 255, 255, 0.06)',
        }}
      >
        {/* Top Specular Prism Rim */}
        <div
          className={`pointer-events-none absolute inset-x-10 top-0 h-px z-30 bg-gradient-to-r ${visual.accentRimGradient}`}
          aria-hidden="true"
        />

        {/* Cinematic Artwork Header Banner */}
        <div className="relative shrink-0 overflow-hidden border-b border-white/[0.09]">
          {/* Soft Blended Project Artwork Backdrop */}
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <img
              src={visual.image}
              alt=""
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center opacity-35 scale-105"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(95deg, rgba(5, 9, 18, 0.96) 18%, rgba(5, 9, 18, 0.78) 62%, rgba(5, 9, 18, 0.55) 100%)',
              }}
            />
            <div
              className="absolute inset-0"
              style={{
                background: `radial-gradient(circle at 85% 20%, ${visual.accentSoftGlow}, transparent 60%)`,
              }}
            />
          </div>

          <div className="relative z-10 flex items-start justify-between gap-4 px-6 py-6 sm:px-8 sm:py-7">
            <div className="min-w-0 space-y-1.5">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                <span style={{ color: visual.accentHex }}>{visual.indexLabel}</span>
                <span className="text-slate-600">·</span>
                <span>{project.category}</span>
                <span className="text-slate-600">·</span>
                <span className="text-slate-200">{project.typeBadge}</span>
              </div>

              <h3
                id="project-modal-title"
                className="font-[family-name:var(--font-space)] text-2xl sm:text-3xl font-bold text-white tracking-tight"
              >
                {project.name}
              </h3>

              <p className="text-xs sm:text-sm text-slate-300/90 max-w-2xl leading-relaxed">
                {project.tagline}
              </p>
            </div>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="shrink-0 w-10 h-10 rounded-full flex items-center justify-center bg-white/[0.08] hover:bg-white/[0.16] border border-white/[0.14] text-slate-300 hover:text-white transition-all cursor-pointer backdrop-blur-xl"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Segmented Frosted Tab Navigation */}
        <div
          role="tablist"
          aria-label="Project case study sections"
          className="flex items-center gap-1.5 px-6 sm:px-8 py-3 bg-white/[0.025] border-b border-white/[0.08] shrink-0 overflow-x-auto"
        >
          {MODAL_TABS.map((tab) => {
            const isActive = activeModalTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveModalTab(tab.id)}
                className={`relative px-4 py-2 rounded-xl text-xs font-semibold tracking-tight transition-colors whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'text-white'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="caseStudyActiveTab"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.4 }}
                    className="absolute inset-0 rounded-xl bg-white/[0.11] border border-white/[0.16] shadow-sm"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Isolated Scrollable Modal Body */}
        <div
          ref={scrollBodyRef}
          data-lenis-prevent
          onWheel={(e) => e.stopPropagation()}
          onTouchMove={(e) => e.stopPropagation()}
          className="chat-scroll-container flex-1 min-h-0 px-6 py-6 sm:px-8 sm:py-7 text-left"
        >
          {/* Tab 1: System Overview */}
          {activeModalTab === 'overview' && (
            <div className="space-y-8">
              {/* Hairline KPI Readout Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pb-6 border-b border-white/[0.08]">
                {project.keyMetrics.map((metric, idx) => (
                  <div key={idx} className="min-w-0">
                    <div className="font-[family-name:var(--font-space)] text-lg sm:text-xl font-bold text-white tabular-nums tracking-tight">
                      {metric.value}
                    </div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400 mt-0.5">
                      {metric.label}
                    </div>
                    <div className="text-[11px] text-slate-500 mt-1 leading-snug">
                      {metric.subtext}
                    </div>
                  </div>
                ))}
              </div>

              {/* Challenge vs Solution Editorial Split */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                <div className="space-y-2.5">
                  <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-rose-400">
                    01 · The System Challenge
                  </h4>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {project.detail.problem}
                  </p>
                </div>

                <div className="space-y-2.5 md:pl-8 md:border-l md:border-white/[0.08]">
                  <h4
                    className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em]"
                    style={{ color: visual.accentHex }}
                  >
                    02 · Architectural Solution
                  </h4>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {project.detail.solution}
                  </p>
                </div>
              </div>

              {/* Core Production Capabilities */}
              <div className="pt-6 border-t border-white/[0.08] space-y-4">
                <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                  Core Production Capabilities
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
                  {project.detail.coreCapabilities.map((cap, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-xs sm:text-[13px] text-slate-300 leading-relaxed"
                    >
                      <CheckCircle2
                        className="w-4 h-4 mt-0.5 shrink-0"
                        style={{ color: visual.accentHex }}
                      />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Real-World Production Scenarios */}
              <div className="pt-6 border-t border-white/[0.08] space-y-4">
                <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                  Production Use Cases
                </h4>
                <ol className="space-y-3">
                  {project.detail.realWorldUseCases.map((uc, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3.5 text-xs sm:text-[13px] text-slate-300 leading-relaxed"
                    >
                      <span className="font-mono text-[11px] text-slate-500 mt-0.5 tabular-nums shrink-0">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span>{uc}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          )}

          {/* Tab 2: Architecture & Tradeoffs */}
          {activeModalTab === 'architecture' && (
            <ProjectArchitecture project={project} accentHex={visual.accentHex} />
          )}

          {/* Tab 3: Tech Stack Breakdown */}
          {activeModalTab === 'stack' && (
            <div className="space-y-8">
              {project.detail.techStackBreakdown.map((group, idx) => (
                <div
                  key={idx}
                  className={idx > 0 ? 'pt-7 border-t border-white/[0.08]' : ''}
                >
                  <h4
                    className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] mb-4"
                    style={{ color: visual.accentHex }}
                  >
                    {group.category}
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {group.skills.map((skill, sIdx) => (
                      <div
                        key={sIdx}
                        className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.08] hover:border-white/[0.16] transition-colors"
                      >
                        <div className="text-sm font-semibold text-white tracking-tight">
                          {skill.name}
                        </div>
                        <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                          {skill.purpose}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Sticky Frosted Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 sm:px-8 bg-white/[0.025] border-t border-white/[0.09] shrink-0">
          <div className="flex items-center gap-4">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.07] hover:bg-white/[0.13] border border-white/[0.12] text-xs font-semibold text-white transition-colors cursor-pointer"
            >
              <Github className="w-4 h-4" />
              <span>Source Repository</span>
            </a>

            <span className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
              <Globe className="w-3.5 h-3.5 text-slate-500" />
              <span>{visual.domain}</span>
            </span>
          </div>

          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-slate-100 text-slate-950 text-xs font-bold tracking-tight transition-all shadow-lg cursor-pointer"
          >
            <span>Launch Live Production</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </motion.div>
    </div>,
    document.body
  );
};
