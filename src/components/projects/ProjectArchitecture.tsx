import React from 'react';
import { ShieldCheck } from 'lucide-react';
import type { ProjectData } from '../../data/projects';

interface ProjectArchitectureProps {
  project: ProjectData;
  accentHex?: string;
}

export const ProjectArchitecture: React.FC<ProjectArchitectureProps> = ({
  project,
  accentHex = '#06b6d4',
}) => {
  return (
    <div className="space-y-9">
      {/* 1. End-to-End System Pipeline */}
      <div className="space-y-5">
        <div className="space-y-2">
          <h4
            className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em]"
            style={{ color: accentHex }}
          >
            01 · End-to-End System Pipeline
          </h4>
          <p className="text-sm text-slate-300 leading-relaxed">
            {project.detail.architectureOverview}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {project.detail.architectureSteps.map((step) => (
            <div
              key={step.step}
              className="p-4 sm:p-5 rounded-2xl bg-white/[0.03] border border-white/[0.08] hover:border-white/[0.16] transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5 font-mono text-[11px]">
                  <span className="font-bold tabular-nums" style={{ color: accentHex }}>
                    STEP {step.step}
                  </span>
                  <span className="text-slate-400 uppercase tracking-wider">
                    {step.tag}
                  </span>
                </div>

                <h5 className="text-sm font-semibold text-white tracking-tight mb-1.5">
                  {step.title}
                </h5>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Critical Engineering Tradeoffs */}
      <div className="pt-7 border-t border-white/[0.08] space-y-5">
        <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-amber-400">
          02 · Critical Engineering Tradeoffs
        </h4>

        <div className="space-y-4">
          {project.detail.engineeringTradeoffs.map((tradeoff, i) => (
            <div
              key={i}
              className="p-5 rounded-2xl bg-white/[0.025] border border-white/[0.08] space-y-4"
            >
              <h5 className="text-sm font-semibold text-white tracking-tight">
                {tradeoff.title}
              </h5>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 text-xs">
                <div className="space-y-1">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-rose-400 block">
                    Challenge
                  </span>
                  <p className="text-slate-300 leading-relaxed">{tradeoff.challenge}</p>
                </div>

                <div className="space-y-1 md:pl-5 md:border-l md:border-white/[0.08]">
                  <span
                    className="font-mono text-[10px] font-semibold uppercase tracking-wider block"
                    style={{ color: accentHex }}
                  >
                    Decision
                  </span>
                  <p className="text-slate-300 leading-relaxed">{tradeoff.decision}</p>
                </div>

                <div className="space-y-1 md:pl-5 md:border-l md:border-white/[0.08]">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-400 block">
                    Outcome
                  </span>
                  <p className="text-slate-300 leading-relaxed">{tradeoff.outcome}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Security Hardening */}
      <div className="pt-7 border-t border-white/[0.08] space-y-4">
        <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-emerald-400">
          03 · Security Hardening & Protection
        </h4>

        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
          {project.detail.securityHardening.map((sec, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2.5 text-xs sm:text-[13px] text-slate-300 leading-relaxed"
            >
              <ShieldCheck className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
              <span>{sec}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
