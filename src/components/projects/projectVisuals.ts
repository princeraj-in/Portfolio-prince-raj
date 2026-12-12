import lensdropShowcaseImg from '../../assets/images/lensdrop_showcase_1797100823769.jpg';
import studolinkShowcaseImg from '../../assets/images/studolink_showcase_1797100824591.jpg';

export interface ProjectVisualMeta {
  image: string;
  domain: string;
  alt: string;
  indexLabel: string;
  accentHex: string;
  accentSoftGlow: string;
  accentRimGradient: string;
  accentTextClass: string;
  accentBorderHover: string;
  accentDotBg: string;
  primaryCtaClass: string;
}

export const PROJECT_VISUALS: Record<string, ProjectVisualMeta> = {
  lensdrop: {
    image: lensdropShowcaseImg,
    domain: 'lensdrop.imprince.me',
    alt: 'LensDrop real-time QR event media cloud and live reception photo wall interface',
    indexLabel: '01',
    accentHex: '#06b6d4',
    accentSoftGlow: 'rgba(6, 182, 212, 0.16)',
    accentRimGradient: 'from-transparent via-cyan-400/75 to-transparent',
    accentTextClass: 'text-cyan-600 dark:text-cyan-400',
    accentBorderHover: 'hover:border-cyan-500/35 dark:hover:border-cyan-400/30',
    accentDotBg: 'bg-cyan-500 dark:bg-cyan-400',
    primaryCtaClass:
      'bg-slate-950 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-cyan-50 shadow-[0_10px_30px_-10px_rgba(6,182,212,0.45)]',
  },
  studolink: {
    image: studolinkShowcaseImg,
    domain: 'studolink.imprince.me',
    alt: 'Studolink hyper-local student housing discovery map and bilingual AI companion interface',
    indexLabel: '02',
    accentHex: '#10b981',
    accentSoftGlow: 'rgba(16, 185, 129, 0.16)',
    accentRimGradient: 'from-transparent via-emerald-400/75 to-transparent',
    accentTextClass: 'text-emerald-600 dark:text-emerald-400',
    accentBorderHover: 'hover:border-emerald-500/35 dark:hover:border-emerald-400/30',
    accentDotBg: 'bg-emerald-500 dark:bg-emerald-400',
    primaryCtaClass:
      'bg-slate-950 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-emerald-50 shadow-[0_10px_30px_-10px_rgba(16,185,129,0.45)]',
  },
};

export function getProjectVisual(projectId: string, index: number): ProjectVisualMeta {
  const existing = PROJECT_VISUALS[projectId];
  if (existing) return existing;

  return {
    image: lensdropShowcaseImg,
    domain: 'imprince.me',
    alt: 'Production software showcase visual',
    indexLabel: String(index + 1).padStart(2, '0'),
    accentHex: '#06b6d4',
    accentSoftGlow: 'rgba(6, 182, 212, 0.16)',
    accentRimGradient: 'from-transparent via-cyan-400/75 to-transparent',
    accentTextClass: 'text-cyan-600 dark:text-cyan-400',
    accentBorderHover: 'hover:border-cyan-500/35 dark:hover:border-cyan-400/30',
    accentDotBg: 'bg-cyan-500 dark:bg-cyan-400',
    primaryCtaClass:
      'bg-slate-950 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-cyan-50',
  };
}
