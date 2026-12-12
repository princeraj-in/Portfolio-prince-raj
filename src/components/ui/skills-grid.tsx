import React, { useState, useMemo, useRef, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'motion/react';
import { 
  Zap, ShieldCheck, Flame, CheckCircle2, X, Sparkles,
  Film, Wand2, Image as ImageIcon, Palette, ArrowUpRight
} from 'lucide-react';
import { SpotlightCard } from './spotlight-card';
import {
  PythonLogo,
  PyTorchLogo,
  TensorFlowLogo,
  CppLogo,
  ReactLogo,
  NextjsLogo,
  TypeScriptLogo,
  NodejsLogo,
  TailwindLogo,
  GraphQlLogo,
  FigmaLogo,
  DockerLogo,
  AwsLogo,
  LinuxLogo,
  GitLogo,
  PostgreSqlLogo,
  MongoDbLogo,
  RedisLogo,
  PremiereProLogo,
  AfterEffectsLogo,
  DaVinciResolveLogo,
  PhotoshopLogo,
  CanvaLogo,
} from './BrandLogos';

export type SkillCategory = 'all' | 'ai' | 'web' | 'cloud' | 'data' | 'creative';

export interface SkillItem {
  id: string;
  name: string;
  category: 'ai' | 'web' | 'cloud' | 'data' | 'creative';
  level: 'Expert' | 'Advanced' | 'Proficient';
  proficiency: number;
  experience: string;
  tag: string;
  description: string;
  highlights: string[];
  LogoComponent: React.FC<{ className?: string; style?: React.CSSProperties }>;
  color: string;
  glowColor: string;
}

export const skillsData: SkillItem[] = [
  { 
    id: 'python',
    name: 'Python', 
    category: 'ai', 
    level: 'Expert', 
    proficiency: 96,
    experience: '3+ Years / Production',
    tag: 'Autonomous AI & Backend Engines',
    description: 'Primary computational language for AI agent pipelines, multi-model orchestrations, and high-throughput data processing.',
    highlights: ['Multi-Agent Systems', 'FastAPI & AsyncIO', 'Vector Embeddings', 'Model Fine-tuning'],
    LogoComponent: PythonLogo, 
    color: '#387EB8',
    glowColor: 'rgba(56, 126, 184, 0.5)',
  },
  { 
    id: 'pytorch',
    name: 'PyTorch', 
    category: 'ai', 
    level: 'Advanced', 
    proficiency: 92,
    experience: 'Deep Learning R&D',
    tag: 'Custom Neural Architectures',
    description: 'Developing, training, and testing deep neural networks, transformer blocks, and customized loss gradients.',
    highlights: ['Transformer Fine-Tuning', 'TorchVision Pipelines', 'CUDA Acceleration', 'Gradient Optimization'],
    LogoComponent: PyTorchLogo, 
    color: '#EE4C2C',
    glowColor: 'rgba(238, 76, 44, 0.5)',
  },
  { 
    id: 'tensorflow',
    name: 'TensorFlow', 
    category: 'ai', 
    level: 'Advanced', 
    proficiency: 88,
    experience: 'Model Deployment',
    tag: 'Computer Vision & Edge Runtime',
    description: 'Constructing robust convolutional networks, model quantization, and optimizing edge inference runtime execution.',
    highlights: ['TF Lite Edge AI', 'TensorRT Quantization', 'Model Serving', 'Image Classification'],
    LogoComponent: TensorFlowLogo, 
    color: '#FF6F00',
    glowColor: 'rgba(255, 111, 0, 0.5)',
  },
  { 
    id: 'cpp',
    name: 'C++', 
    category: 'ai', 
    level: 'Advanced', 
    proficiency: 86,
    experience: 'Low-Level Optimization',
    tag: 'High-Performance & Algorithms',
    description: 'Memory management, low-latency concurrent processing, custom data structures, and algorithmic optimization.',
    highlights: ['Pointer & Memory Safety', 'STL Optimization', 'Concurrency & Threads', 'Algorithmic Speed'],
    LogoComponent: CppLogo, 
    color: '#00599C',
    glowColor: 'rgba(0, 89, 156, 0.5)',
  },
  { 
    id: 'react',
    name: 'React', 
    category: 'web', 
    level: 'Expert', 
    proficiency: 95,
    experience: '4+ Years / Enterprise',
    tag: 'Modern 3D UI & State Orchestration',
    description: 'Architecting high-performance single page apps with interactive glassmorphism, 3D WebGL scenes, and strict state flow.',
    highlights: ['Framer Motion & Canvas', 'Custom Hooks Engine', 'Performance Profiling', 'Glassmorphism Design'],
    LogoComponent: ReactLogo, 
    color: '#61DAFB',
    glowColor: 'rgba(97, 218, 251, 0.5)',
  },
  { 
    id: 'nextjs',
    name: 'Next.js', 
    category: 'web', 
    level: 'Advanced', 
    proficiency: 90,
    experience: 'Full-Stack SSR',
    tag: 'Server Components & Edge Caching',
    description: 'Building SEO-optimized full-stack web applications with API routing, incremental static regeneration, and server actions.',
    highlights: ['App Router Architecture', 'Edge Middleware', 'Dynamic Streaming', 'SEO & OG Automation'],
    LogoComponent: NextjsLogo, 
    color: '#F8FAFC',
    glowColor: 'rgba(248, 250, 252, 0.5)',
  },
  { 
    id: 'typescript',
    name: 'TypeScript', 
    category: 'web', 
    level: 'Expert', 
    proficiency: 94,
    experience: 'Strict Type Systems',
    tag: 'Type-Safe Architecture',
    description: 'Ensuring end-to-end type safety, generic utility structures, and clean modular codebases across front and backend.',
    highlights: ['Generic Constraints', 'Zod Schema Validation', 'Strict Null Checks', 'API Type Contracts'],
    LogoComponent: TypeScriptLogo, 
    color: '#3178C6',
    glowColor: 'rgba(49, 120, 198, 0.5)',
  },
  { 
    id: 'nodejs',
    name: 'Node.js', 
    category: 'web', 
    level: 'Advanced', 
    proficiency: 91,
    experience: 'Backend Microservices',
    tag: 'REST & Real-Time WebSockets',
    description: 'Developing high-throughput microservices, event-driven async workers, streaming APIs, and session management.',
    highlights: ['Express / Fastify', 'Streaming SSE & Sockets', 'JWT Auth Systems', 'Cluster Workers'],
    LogoComponent: NodejsLogo, 
    color: '#5FA04E',
    glowColor: 'rgba(95, 160, 78, 0.5)',
  },
  { 
    id: 'tailwindcss',
    name: 'Tailwind CSS', 
    category: 'web', 
    level: 'Expert', 
    proficiency: 97,
    experience: 'Design Systems',
    tag: 'Liquid Glass & Fluid Themes',
    description: 'Crafting responsive UI, fluid dark/light themes, and custom glowing animations without CSS bloat or runtime overhead.',
    highlights: ['Liquid Glassmorphism', 'Custom Cyber Radii', 'Fluid Typography', 'Micro-Interactions'],
    LogoComponent: TailwindLogo, 
    color: '#06B6D4',
    glowColor: 'rgba(6, 182, 212, 0.5)',
  },
  { 
    id: 'graphql',
    name: 'GraphQL', 
    category: 'web', 
    level: 'Proficient', 
    proficiency: 85,
    experience: 'API Schemas',
    tag: 'Typed Queries & Resolvers',
    description: 'Client-driven declarative querying, schema federation, resolvers, and eliminating network over-fetching bottlenecks.',
    highlights: ['Apollo Client/Server', 'Schema Directives', 'Subscription Channels', 'Query Batching'],
    LogoComponent: GraphQlLogo, 
    color: '#E10098',
    glowColor: 'rgba(225, 0, 152, 0.5)',
  },
  { 
    id: 'figma',
    name: 'Figma', 
    category: 'creative', 
    level: 'Advanced', 
    proficiency: 90,
    experience: 'UI/UX & Brand Systems',
    tag: 'Interface Design & Prototyping',
    description: 'High-fidelity web & mobile UI design, scalable component systems, interactive prototypes, and clean engineering handoffs.',
    highlights: ['Design Systems & Tokens', 'Interactive UI Prototypes', 'Auto-Layout Components', 'Brand Identity Kits'],
    LogoComponent: FigmaLogo, 
    color: '#F24E1E',
    glowColor: 'rgba(242, 78, 30, 0.5)',
  },
  { 
    id: 'docker',
    name: 'Docker', 
    category: 'cloud', 
    level: 'Advanced', 
    proficiency: 89,
    experience: 'Container Workflows',
    tag: 'Reproducible Cloud Deployments',
    description: 'Multi-stage Dockerfiles, compose orchestrations, container hardening, and lightweight production images.',
    highlights: ['Multi-Stage Builds', 'Compose Networks', 'Zero-Downtime Swaps', 'Volume Isolation'],
    LogoComponent: DockerLogo, 
    color: '#2496ED',
    glowColor: 'rgba(36, 150, 237, 0.5)',
  },
  { 
    id: 'aws',
    name: 'AWS', 
    category: 'cloud', 
    level: 'Advanced', 
    proficiency: 87,
    experience: 'Cloud Services & Lambda',
    tag: 'Scalable Infrastructure',
    description: 'Deploying serverless functions, S3 storage buckets, EC2 compute nodes, CloudFront CDNs, and IAM security policies.',
    highlights: ['AWS Lambda & API Gateway', 'S3 Asset Buckets', 'CloudWatch Logging', 'IAM Role Hardening'],
    LogoComponent: AwsLogo, 
    color: '#FF9900',
    glowColor: 'rgba(255, 153, 0, 0.5)',
  },
  { 
    id: 'linux',
    name: 'Linux', 
    category: 'cloud', 
    level: 'Expert', 
    proficiency: 93,
    experience: 'SysAdmin & Shell',
    tag: 'Bash & Server Operations',
    description: 'Automated shell scripting, daemon supervision (systemd), SSH hardening, process isolation, and low-level performance tuning.',
    highlights: ['Systemd Daemons', 'Bash Automations', 'Firewall & UFW', 'Resource Monitoring'],
    LogoComponent: LinuxLogo, 
    color: '#F5BA13',
    glowColor: 'rgba(245, 186, 19, 0.5)',
  },
  { 
    id: 'git',
    name: 'Git', 
    category: 'cloud', 
    level: 'Expert', 
    proficiency: 95,
    experience: 'CI/CD & Collaboration',
    tag: 'GitOps & Actions Pipelines',
    description: 'Advanced Git workflows, interactive rebasing, trunk-based development, and automated GitHub Actions pipelines.',
    highlights: ['GitHub Actions CI/CD', 'Automated Test Runners', 'Semantic Versioning', 'Branch Protection'],
    LogoComponent: GitLogo, 
    color: '#F05032',
    glowColor: 'rgba(240, 80, 50, 0.5)',
  },
  { 
    id: 'postgresql',
    name: 'PostgreSQL', 
    category: 'data', 
    level: 'Advanced', 
    proficiency: 91,
    experience: 'Relational DB & SQL',
    tag: 'ACID & Vector Storage',
    description: 'Relational schema modeling, index optimization (B-Tree, GIN, pgvector), JSONB structures, and transactions.',
    highlights: ['pgvector Embeddings', 'Query Plan Analysis (EXPLAIN)', 'Composite Indexing', 'ACID Transactions'],
    LogoComponent: PostgreSqlLogo, 
    color: '#336791',
    glowColor: 'rgba(51, 103, 145, 0.5)',
  },
  { 
    id: 'mongodb',
    name: 'MongoDB', 
    category: 'data', 
    level: 'Proficient', 
    proficiency: 88,
    experience: 'Document Stores',
    tag: 'Aggregation Pipelines & JSON',
    description: 'Flexible schema structures, indexing strategies, multi-stage aggregation pipelines, and high-velocity data ingestion.',
    highlights: ['Aggregation Framework', 'Compound Indexes', 'Change Streams', 'Atlas Cloud Clusters'],
    LogoComponent: MongoDbLogo, 
    color: '#13AA52',
    glowColor: 'rgba(19, 170, 82, 0.5)',
  },
  { 
    id: 'redis',
    name: 'Redis', 
    category: 'data', 
    level: 'Advanced', 
    proficiency: 90,
    experience: 'In-Memory Cache',
    tag: 'Sub-Millisecond Caching & Queues',
    description: 'Sub-millisecond data caching, token bucket rate limiters, session stores, pub/sub broadcasting, and background job queues.',
    highlights: ['Token Bucket Limiting', 'Pub/Sub Messaging', 'In-Memory Key/Value', 'TTL Eviction Policies'],
    LogoComponent: RedisLogo, 
    color: '#DC382D',
    glowColor: 'rgba(220, 56, 45, 0.5)',
  },
  {
    id: 'premiere-pro',
    name: 'Premiere Pro',
    category: 'creative',
    level: 'Advanced',
    proficiency: 92,
    experience: 'Video Editing & Storytelling',
    tag: 'YouTube, Reels & Promo Production',
    description: 'Multi-track timeline editing, retention-driven pacing, audio mixing, dynamic captions, and crisp delivery for YouTube and short-form social media.',
    highlights: ['YouTube Long-Form Cuts', 'High-Retention Reels & Shorts', 'Sound Design & Audio Sync', 'Multi-Cam & Proxy Workflows'],
    LogoComponent: PremiereProLogo,
    color: '#9999FF',
    glowColor: 'rgba(153, 153, 255, 0.5)',
  },
  {
    id: 'after-effects',
    name: 'After Effects',
    category: 'creative',
    level: 'Advanced',
    proficiency: 88,
    experience: 'Motion Graphics & VFX',
    tag: 'Kinetic Typography & Visual Effects',
    description: 'Crafting smooth motion graphics, UI product launch animations, 3D camera tracking, speed ramps, and custom visual effects compositing.',
    highlights: ['Kinetic Typography', 'UI & SaaS Product Promos', 'VFX Compositing & Masking', 'Custom Logo Stings'],
    LogoComponent: AfterEffectsLogo,
    color: '#A78BFA',
    glowColor: 'rgba(167, 139, 250, 0.5)',
  },
  {
    id: 'davinci-resolve',
    name: 'DaVinci Resolve',
    category: 'creative',
    level: 'Advanced',
    proficiency: 87,
    experience: 'Color Grading & Post-Production',
    tag: 'Node-Based Color & Cinematic Look',
    description: 'Node-based color correction, cinematic LUT crafting, skin-tone balancing, and Fairlight audio finishing for high-impact visual polish.',
    highlights: ['Node-Based Color Grading', 'Cinematic Look Development', 'RAW & Log Pipeline', 'Fairlight Audio Finishing'],
    LogoComponent: DaVinciResolveLogo,
    color: '#38BDF8',
    glowColor: 'rgba(56, 189, 248, 0.5)',
  },
  {
    id: 'photoshop',
    name: 'Photoshop',
    category: 'creative',
    level: 'Expert',
    proficiency: 93,
    experience: 'Graphic Design & Manipulation',
    tag: 'High-CTR Thumbnails & Key Visuals',
    description: 'Precision photo compositing, lighting retouching, high-converting YouTube thumbnails, event posters, and sharp hero artwork.',
    highlights: ['YouTube Thumbnail Design', 'Photo Manipulation & Retouch', 'Event & Brand Posters', 'Typography Composition'],
    LogoComponent: PhotoshopLogo,
    color: '#31A8FF',
    glowColor: 'rgba(49, 168, 255, 0.5)',
  },
  {
    id: 'canva',
    name: 'Canva',
    category: 'creative',
    level: 'Expert',
    proficiency: 95,
    experience: 'Rapid Brand & Social Systems',
    tag: 'Social Campaigns & Pitch Decks',
    description: 'Fast turnaround social media kits, pitch decks, carousel templates, and cohesive brand graphics built for consistent digital publishing.',
    highlights: ['Social Media Carousels', 'Brand Kit Templates', 'Startup Pitch Decks', 'Campaign & Ad Creatives'],
    LogoComponent: CanvaLogo,
    color: '#00C4CC',
    glowColor: 'rgba(0, 196, 204, 0.5)',
  },
];

interface CreativeUseCase {
  id: string;
  title: string;
  categoryLabel: string;
  description: string;
  deliverables: string[];
  tools: { id: string; label: string }[];
  primarySkillId: string;
  icon: React.FC<{ className?: string }>;
  accentClass: string;
  spotlightColor: string;
}

const creativeUseCases: CreativeUseCase[] = [
  {
    id: 'youtube-reels',
    title: 'YouTube & Reels Video Editing',
    categoryLabel: 'Video Production',
    description: 'Narrative-driven long-form YouTube edits and snappy vertical Reels/Shorts engineered for high watch time, crisp pacing, and clean sound design.',
    deliverables: ['Long-form YouTube', 'Instagram Reels & Shorts', 'Color Grading & Audio Mix'],
    tools: [
      { id: 'premiere-pro', label: 'Premiere Pro' },
      { id: 'davinci-resolve', label: 'DaVinci Resolve' },
    ],
    primarySkillId: 'premiere-pro',
    icon: Film,
    accentClass: 'text-indigo-400 bg-indigo-500/15 border-indigo-500/30',
    spotlightColor: 'rgba(153, 153, 255, 0.22)',
  },
  {
    id: 'motion-vfx',
    title: 'Motion Graphics & VFX Animations',
    categoryLabel: 'Motion & Compositing',
    description: 'Dynamic kinetic titles, product launch explainers, seamless transitions, and custom visual effects that bring digital brands and software demos to life.',
    deliverables: ['Kinetic Typography', 'SaaS & App Launch Reels', 'VFX & Transitions'],
    tools: [
      { id: 'after-effects', label: 'After Effects' },
      { id: 'premiere-pro', label: 'Premiere Pro' },
      { id: 'davinci-resolve', label: 'DaVinci Resolve' },
    ],
    primarySkillId: 'after-effects',
    icon: Wand2,
    accentClass: 'text-violet-400 bg-violet-500/15 border-violet-500/30',
    spotlightColor: 'rgba(167, 139, 250, 0.22)',
  },
  {
    id: 'thumbnails-posters',
    title: 'Thumbnails, Posters & Social Graphics',
    categoryLabel: 'Graphic Design',
    description: 'Scroll-stopping YouTube thumbnails, campaign posters, and social media visual kits combining sharp photo compositing with bold typographic hierarchy.',
    deliverables: ['High-CTR Thumbnails', 'Event & Promo Posters', 'Social Media Carousels'],
    tools: [
      { id: 'photoshop', label: 'Photoshop' },
      { id: 'canva', label: 'Canva' },
    ],
    primarySkillId: 'photoshop',
    icon: ImageIcon,
    accentClass: 'text-sky-400 bg-sky-500/15 border-sky-500/30',
    spotlightColor: 'rgba(49, 168, 255, 0.22)',
  },
  {
    id: 'uiux-brand',
    title: 'UI/UX Design & Brand Identity',
    categoryLabel: 'Product & Brand Design',
    description: 'End-to-end web and mobile interface architecture, reusable Figma design systems, and unified visual identities built for seamless engineering handoff.',
    deliverables: ['Web & Mobile UI Systems', 'Interactive Prototypes', 'Brand Identity & Decks'],
    tools: [
      { id: 'figma', label: 'Figma' },
      { id: 'photoshop', label: 'Photoshop' },
      { id: 'canva', label: 'Canva' },
    ],
    primarySkillId: 'figma',
    icon: Palette,
    accentClass: 'text-cyan-400 bg-cyan-500/15 border-cyan-500/30',
    spotlightColor: 'rgba(6, 182, 212, 0.22)',
  },
];

const categoryTabs: { id: SkillCategory; label: string; count: number }[] = [
  { id: 'all', label: 'All Technologies', count: skillsData.length },
  { id: 'ai', label: 'AI & Autonomous', count: skillsData.filter((s) => s.category === 'ai').length },
  { id: 'web', label: 'Web & Full Stack', count: skillsData.filter((s) => s.category === 'web').length },
  { id: 'cloud', label: 'Cloud & DevOps', count: skillsData.filter((s) => s.category === 'cloud').length },
  { id: 'data', label: 'Data & Systems', count: skillsData.filter((s) => s.category === 'data').length },
  { id: 'creative', label: 'Creative & Media', count: skillsData.filter((s) => s.category === 'creative').length },
];

// Fluid Animated Counter for Live Percentage
const AnimatedCounter: React.FC<{ value: number }> = ({ value }) => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 750;
    const startTime = performance.now();

    const frame = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Quintic ease out
      const ease = 1 - Math.pow(1 - progress, 4);
      setCurrent(Math.round(ease * value));

      if (progress < 1) {
        requestAnimationFrame(frame);
      }
    };

    requestAnimationFrame(frame);
  }, [value]);

  return <span>{current}</span>;
};

// Pure Floating Authentic Brand Logo
interface FloatingBrandLogoProps {
  skill: SkillItem;
  isSelected: boolean;
  onHoverEnter: (el: HTMLDivElement) => void;
  onHoverLeave: () => void;
  onSelect: (el: HTMLDivElement) => void;
  registerRef: (el: HTMLDivElement | null) => void;
  index: number;
}

const FloatingBrandLogo: React.FC<FloatingBrandLogoProps> = ({
  skill,
  isSelected,
  onHoverEnter,
  onHoverLeave,
  onSelect,
  registerRef,
  index,
}) => {
  const logoRef = useRef<HTMLDivElement>(null);
  const Logo = skill.LogoComponent;

  // 3D Magnetic Cursor Tilt
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [18, -18]), { stiffness: 280, damping: 20 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-18, 18]), { stiffness: 280, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!logoRef.current) return;
    const rect = logoRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    onHoverLeave();
  };

  const handleMouseEnter = () => {
    if (logoRef.current) {
      onHoverEnter(logoRef.current);
    }
  };

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    if (logoRef.current) {
      onSelect(logoRef.current);
    }
  };

  // Organic continuous floating bobbing wave
  const floatDelay = (index % 5) * 0.35;
  const floatDuration = 3.4 + (index % 4) * 0.45;

  return (
    <motion.div
      ref={(el) => {
        logoRef.current = el;
        registerRef(el);
      }}
      data-skill-logo="true"
      layout
      initial={{ opacity: 0, scale: 0.8, y: 15 }}
      animate={{ 
        opacity: 1, 
        scale: 1, 
        y: [0, -8, 0] 
      }}
      transition={{
        opacity: { duration: 0.3 },
        scale: { duration: 0.3 },
        y: { 
          duration: floatDuration, 
          repeat: Infinity, 
          ease: 'easeInOut', 
          delay: floatDelay 
        },
      }}
      whileHover={{ scale: 1.15, zIndex: 30 }}
      whileTap={{ scale: 0.94 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if ((e.key === 'Enter' || e.key === ' ') && logoRef.current) {
          e.preventDefault();
          onSelect(logoRef.current);
        }
      }}
      aria-label={`Inspect ${skill.name} details`}
      style={{
        perspective: 1200,
        transformStyle: 'preserve-3d',
      }}
      className="group relative flex flex-col items-center justify-center cursor-pointer select-none py-3 px-2 sm:px-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 rounded-2xl"
    >
      {/* 3D Floating Standalone Authentic Logo (No Circular Frame) */}
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="relative flex items-center justify-center p-2 sm:p-3 transition-all duration-300"
      >
        {/* Soft Ambient Light Halo Behind Floating Logo */}
        <div 
          className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-2xl pointer-events-none -z-10"
          style={{ backgroundColor: skill.glowColor }}
        />

        {isSelected && (
          <motion.div 
            layoutId="selectedGlowAura"
            className="absolute -inset-2 rounded-full opacity-65 blur-xl pointer-events-none -z-10"
            style={{ backgroundColor: skill.glowColor }}
          />
        )}

        {/* Real Authentic Multi-Color Vector Logo */}
        <div 
          style={{ 
            transform: 'translateZ(26px)',
            filter: 'drop-shadow(0 6px 14px rgba(0,0,0,0.55))'
          }}
          className="transition-all duration-300 group-hover:scale-105"
        >
          <Logo className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16" />
        </div>
      </motion.div>

      {/* Technology Name & Minimal Active Indicator */}
      <div 
        style={{ transform: 'translateZ(16px)' }}
        className="mt-1 text-center flex flex-col items-center"
      >
        <span className={`text-xs sm:text-sm font-bold transition-colors tracking-tight ${
          isSelected ? 'text-white' : 'text-slate-300 group-hover:text-white'
        }`}>
          {skill.name}
        </span>
        
        {/* Subtle glowing indicator line when active */}
        {isSelected ? (
          <motion.div
            layoutId="activeUnderline"
            className="w-5 h-0.5 rounded-full mt-1 bg-cyan-400 shadow-[0_0_8px_#22d3ee]"
          />
        ) : (
          <div className="w-1.5 h-1.5 rounded-full mt-1.5 bg-slate-700/60 group-hover:bg-cyan-400 transition-colors" />
        )}
      </div>
    </motion.div>
  );
};

interface PopoverCoords {
  left: number;
  top: number;
  width: number;
  placement: 'top' | 'bottom' | 'floating';
  arrowLeft: number;
}

export const SkillsGrid: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<SkillCategory>('all');
  const [selectedSkill, setSelectedSkill] = useState<SkillItem>(skillsData[0]);
  const [isPopUpOpen, setIsPopUpOpen] = useState<boolean>(false);
  const [isPinned, setIsPinned] = useState<boolean>(false);
  const [popoverCoords, setPopoverCoords] = useState<PopoverCoords | null>(null);
  const arsenalTopRef = useRef<HTMLDivElement>(null);
  const logoRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const popupRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);
  const pendingOpenTimerRef = useRef<number | null>(null);

  const cancelCloseTimer = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const closePopup = useCallback(() => {
    cancelCloseTimer();
    setIsPopUpOpen(false);
    setIsPinned(false);
  }, [cancelCloseTimer]);

  const scheduleHoverClose = useCallback((delay = 180) => {
    cancelCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setIsPinned((pinned) => {
        if (!pinned) {
          setIsPopUpOpen(false);
        }
        return pinned;
      });
    }, delay);
  }, [cancelCloseTimer]);

  const computePopoverPosition = useCallback((rect: DOMRect): PopoverCoords => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const width = Math.min(380, vw - 24);
    const estHeight = popupRef.current?.offsetHeight || 345;
    const gap = 14;
    const topSafeMargin = 76;
    const bottomSafeMargin = 16;

    const centerX = rect.left + rect.width / 2;
    const rawLeft = centerX - width / 2;
    const left = Math.max(12, Math.min(vw - width - 12, rawLeft));
    const arrowLeft = Math.max(28, Math.min(width - 28, centerX - left));

    let placement: 'top' | 'bottom' | 'floating' = 'top';
    let top = rect.top - estHeight - gap;

    if (rect.top - estHeight - gap >= topSafeMargin) {
      placement = 'top';
      top = rect.top - estHeight - gap;
    } else if (rect.bottom + gap + estHeight <= vh - bottomSafeMargin) {
      placement = 'bottom';
      top = rect.bottom + gap;
    } else {
      placement = 'floating';
      top = Math.max(topSafeMargin, Math.min(vh - estHeight - bottomSafeMargin, (vh - estHeight) / 2));
    }

    return { left, top, width, placement, arrowLeft };
  }, []);

  const openPopupAtElement = useCallback(
    (skill: SkillItem, el: HTMLDivElement, pin: boolean) => {
      cancelCloseTimer();
      setSelectedSkill(skill);
      setPopoverCoords(computePopoverPosition(el.getBoundingClientRect()));
      setIsPinned(pin);
      setIsPopUpOpen(true);
    },
    [cancelCloseTimer, computePopoverPosition]
  );

  // Close popup with Escape key or outside pointer click
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closePopup();
      }
    };

    const handleOutsideClick = (e: MouseEvent) => {
      if (!isPopUpOpen) return;
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (popupRef.current?.contains(target)) return;
      if (target.closest('[data-skill-logo="true"]')) return;
      closePopup();
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleOutsideClick);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, [isPopUpOpen, closePopup]);

  // Keep anchored Liquid Glass Pop-up glued to the active logo on scroll/resize
  useEffect(() => {
    if (!isPopUpOpen) return;

    const syncPosition = () => {
      const activeEl = logoRefs.current[selectedSkill.id];
      if (!activeEl) return;
      const rect = activeEl.getBoundingClientRect();
      if (rect.bottom < 40 || rect.top > window.innerHeight - 20) {
        closePopup();
        return;
      }
      setPopoverCoords(computePopoverPosition(rect));
    };

    // Refine vertical position once actual rendered height is known
    const rafId = window.requestAnimationFrame(syncPosition);
    window.addEventListener('scroll', syncPosition, { passive: true });
    window.addEventListener('resize', syncPosition);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', syncPosition);
      window.removeEventListener('resize', syncPosition);
    };
  }, [isPopUpOpen, selectedSkill.id, computePopoverPosition, closePopup]);

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      cancelCloseTimer();
      if (pendingOpenTimerRef.current !== null) {
        window.clearTimeout(pendingOpenTimerRef.current);
      }
    };
  }, [cancelCloseTimer]);

  const filteredSkills = useMemo(() => {
    if (activeCategory === 'all') return skillsData;
    return skillsData.filter((s) => s.category === activeCategory);
  }, [activeCategory]);

  // Keep selectedSkill synced with active category filter
  const handleCategoryChange = (catId: SkillCategory) => {
    closePopup();
    setActiveCategory(catId);
    if (catId !== 'all') {
      const nextSkills = skillsData.filter((s) => s.category === catId);
      if (nextSkills.length > 0 && selectedSkill.category !== catId) {
        setSelectedSkill(nextSkills[0]);
      }
    }
  };

  // Focus a creative tool directly from the Use Cases showcase and open its Liquid Glass Pop-up
  const handleInspectCreativeTool = (skillId: string) => {
    const targetSkill = skillsData.find((s) => s.id === skillId);
    if (!targetSkill) return;
    setActiveCategory('creative');
    setSelectedSkill(targetSkill);
    arsenalTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });

    if (pendingOpenTimerRef.current !== null) {
      window.clearTimeout(pendingOpenTimerRef.current);
    }
    pendingOpenTimerRef.current = window.setTimeout(() => {
      const el = logoRefs.current[targetSkill.id];
      if (el) {
        openPopupAtElement(targetSkill, el, true);
      }
    }, 420);
  };

  const SelectedLogo = selectedSkill.LogoComponent;

  return (
    <div ref={arsenalTopRef} className="w-full space-y-10 select-none">
      
      {/* Category Tabs: Clean, Centered Liquid Glass Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2 max-w-full pb-1">
        {categoryTabs.map((cat) => {
          const isActive = activeCategory === cat.id;

          return (
            <motion.button
              key={cat.id}
              onClick={() => handleCategoryChange(cat.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`relative whitespace-nowrap px-4 py-2 sm:px-5 sm:py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 cursor-pointer overflow-hidden ${
                isActive
                  ? 'text-white shadow-[0_0_25px_rgba(6,182,212,0.45)]'
                  : 'bg-slate-900/50 text-slate-400 hover:text-white border border-white/10 hover:border-cyan-400/40 backdrop-blur-xl'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="activeFloatingCategoryTab"
                  className="absolute inset-0 bg-gradient-to-r from-blue-600 via-cyan-500 to-indigo-600"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-2">
                <span>{cat.label}</span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                  isActive ? 'bg-black/30 text-cyan-200' : 'bg-white/10 text-slate-400'
                }`}>
                  {cat.count}
                </span>
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Full-Width Floating Logos Matrix (Hover or tap any logo for anchored Liquid Glass Pop-up) */}
      <div className="relative p-6 sm:p-9 lg:p-10 rounded-[2.5rem] bg-gradient-to-b from-slate-950/70 via-slate-900/40 to-slate-950/80 border border-white/10 backdrop-blur-3xl shadow-[0_20px_50px_rgba(0,0,0,0.65)] overflow-hidden">
        {/* Specular Top Edge Highlight */}
        <div className="absolute inset-x-10 top-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-400/45 to-transparent pointer-events-none" />

        {/* Dynamic Room Ambient Halo synced to hovered/touched logo */}
        <div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[28rem] h-[28rem] rounded-full blur-[140px] opacity-25 pointer-events-none transition-colors duration-700 -z-10"
          style={{ backgroundColor: selectedSkill.color }}
        />

        {/* Grid of Pure Floating 3D Logos */}
        <motion.div 
          layout
          className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-4 sm:gap-6 justify-items-center items-center"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill, index) => (
              <FloatingBrandLogo
                key={skill.id}
                skill={skill}
                index={index}
                isSelected={isPopUpOpen && selectedSkill.id === skill.id}
                registerRef={(el) => {
                  logoRefs.current[skill.id] = el;
                }}
                onHoverEnter={(el) => {
                  // Trigger live cursor popup on pointer devices (mouse/trackpad)
                  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
                    openPopupAtElement(skill, el, false);
                  }
                }}
                onHoverLeave={() => {
                  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
                    scheduleHoverClose(180);
                  }
                }}
                onSelect={(el) => {
                  if (isPopUpOpen && isPinned && selectedSkill.id === skill.id) {
                    closePopup();
                  } else {
                    openPopupAtElement(skill, el, true);
                  }
                }}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        <p className="mt-6 text-center text-[11px] sm:text-xs text-slate-400 font-medium tracking-wide">
          Hover or tap any logo to reveal its liquid glass details card
        </p>
      </div>

      {/* CREATIVE & MEDIA USE CASES SHOWCASE */}
      <div className="pt-8 border-t border-white/10 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-bold uppercase tracking-wider text-cyan-400">
              Creative & Media Production
            </p>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Design & Video <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-indigo-400">Use Cases</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 max-w-2xl leading-relaxed">
              Practical creative workflows pairing Adobe Creative Cloud, DaVinci Resolve, Figma, and Canva with engineering precision.
            </p>
          </div>

          <button
            type="button"
            onClick={() => handleInspectCreativeTool('premiere-pro')}
            className="self-start sm:self-auto inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-slate-900/70 hover:bg-slate-800/80 border border-white/10 hover:border-cyan-400/40 text-xs font-semibold text-cyan-300 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>Explore Creative Stack</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
          {creativeUseCases.map((useCase) => {
            const Icon = useCase.icon;
            const isActiveUseCase =
              activeCategory === 'creative' &&
              useCase.tools.some((t) => t.id === selectedSkill.id);

            return (
              <SpotlightCard
                key={useCase.id}
                spotlightColor={useCase.spotlightColor}
                className={`group relative rounded-[2rem] overflow-hidden backdrop-blur-2xl bg-slate-950/75 border transition-all duration-300 ${
                  isActiveUseCase
                    ? 'border-cyan-400/45 shadow-[0_14px_38px_rgba(6,182,212,0.18)]'
                    : 'border-white/10 hover:border-white/20 shadow-[0_12px_32px_rgba(0,0,0,0.45)]'
                }`}
              >
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => handleInspectCreativeTool(useCase.primarySkillId)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleInspectCreativeTool(useCase.primarySkillId);
                    }
                  }}
                  className="relative z-10 p-6 sm:p-7 h-full flex flex-col justify-between gap-5 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 rounded-[2rem]"
                >
                  <div className="absolute inset-x-8 top-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-400/35 to-transparent pointer-events-none" />

                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div className={`p-3 rounded-2xl border shrink-0 transition-transform duration-300 group-hover:scale-105 ${useCase.accentClass}`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-[11px] font-semibold text-slate-400 tracking-wide">
                            {useCase.categoryLabel}
                          </p>
                          <h4 className="text-base sm:text-lg font-extrabold text-white tracking-tight group-hover:text-cyan-300 transition-colors leading-snug">
                            {useCase.title}
                          </h4>
                        </div>
                      </div>

                      <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 mt-1" />
                    </div>

                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {useCase.description}
                    </p>

                    {/* Clean unboxed deliverables metadata with typographic separators */}
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-400">
                      {useCase.deliverables.map((item, idx) => (
                        <React.Fragment key={item}>
                          {idx > 0 && <span aria-hidden="true" className="text-slate-600">·</span>}
                          <span className="text-slate-300 font-medium">{item}</span>
                        </React.Fragment>
                      ))}
                    </div>
                  </div>

                  {/* Interactive linked tool selectors */}
                  <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-mono text-slate-500">
                      Toolchain
                    </span>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {useCase.tools.map((tool) => {
                        const isToolSelected = selectedSkill.id === tool.id;
                        return (
                          <button
                            key={tool.id}
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleInspectCreativeTool(tool.id);
                            }}
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                              isToolSelected
                                ? 'bg-cyan-500/20 text-cyan-200 border border-cyan-400/50'
                                : 'bg-white/[0.04] text-slate-300 hover:text-white border border-white/10 hover:border-cyan-400/40'
                            }`}
                          >
                            {tool.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </div>

      {/* ANCHORED LIQUID GLASS POP-UP (Follows hovered or touched logo smoothly) */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {isPopUpOpen && popoverCoords && (
              <>
                {/* Mobile-only subtle tap-outside backdrop */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  onClick={closePopup}
                  className="sm:hidden fixed inset-0 z-40 bg-black/30 backdrop-blur-[2px]"
                  aria-hidden="true"
                />

                <motion.div
                  ref={popupRef}
                  data-lenis-prevent="true"
                  initial={{
                    opacity: 0,
                    scale: 0.88,
                    left: popoverCoords.left,
                    top: popoverCoords.top + (popoverCoords.placement === 'top' ? 10 : -10),
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    left: popoverCoords.left,
                    top: popoverCoords.top,
                  }}
                  exit={{
                    opacity: 0,
                    scale: 0.9,
                    transition: { duration: 0.16, ease: 'easeIn' },
                  }}
                  transition={{
                    left: { type: 'spring', stiffness: 420, damping: 32 },
                    top: { type: 'spring', stiffness: 420, damping: 32 },
                    opacity: { duration: 0.2 },
                    scale: { type: 'spring', stiffness: 380, damping: 28 },
                  }}
                  onMouseEnter={cancelCloseTimer}
                  onMouseLeave={() => scheduleHoverClose(160)}
                  style={{ width: popoverCoords.width }}
                  className="fixed z-50 pointer-events-auto select-none"
                >
                  {/* Liquid Glass Pointer Notch pointing to touched logo */}
                  {popoverCoords.placement === 'top' && (
                    <div
                      style={{ left: popoverCoords.arrowLeft - 7 }}
                      className="absolute -bottom-[7px] w-3.5 h-3.5 rotate-45 rounded-[3px] bg-slate-900/75 backdrop-blur-xl border-r border-b border-white/25 pointer-events-none z-20"
                    />
                  )}
                  {popoverCoords.placement === 'bottom' && (
                    <div
                      style={{ left: popoverCoords.arrowLeft - 7 }}
                      className="absolute -top-[7px] w-3.5 h-3.5 rotate-45 rounded-[3px] bg-white/[0.14] backdrop-blur-xl border-l border-t border-white/30 pointer-events-none z-20"
                    />
                  )}

                  {/* Refractive Liquid Glass Vessel */}
                  <div
                    className="relative rounded-[1.85rem] border border-white/25 bg-gradient-to-br from-white/[0.14] via-slate-900/55 to-slate-950/75 backdrop-blur-[32px] backdrop-saturate-150 p-5 sm:p-6 overflow-hidden"
                    style={{
                      boxShadow: `inset 0 1px 1px rgba(255,255,255,0.45), inset 0 -1px 1px rgba(255,255,255,0.08), 0 24px 60px rgba(0,0,0,0.72), 0 0 38px ${selectedSkill.color}30`,
                    }}
                  >
                    {/* Liquid Caustic Refraction Glow inside Glass */}
                    <div
                      className="absolute inset-0 pointer-events-none transition-all duration-500"
                      style={{
                        background: `radial-gradient(circle at 14% 0%, ${selectedSkill.color}38 0%, transparent 56%), radial-gradient(circle at 88% 100%, rgba(34,211,238,0.18) 0%, transparent 52%)`,
                      }}
                    />

                    {/* Specular Curved Top Rim Sheen */}
                    <div className="absolute inset-x-8 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-white/75 to-transparent pointer-events-none" />

                    {/* Subtle Moving Glass Refraction Glint */}
                    <motion.div
                      key={selectedSkill.id + '-glint'}
                      initial={{ x: '-120%', opacity: 0.4 }}
                      animate={{ x: '180%', opacity: 0 }}
                      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/15 to-transparent pointer-events-none"
                    />

                    {/* Close Button */}
                    <button
                      type="button"
                      onClick={closePopup}
                      className="absolute top-4 right-4 p-1.5 rounded-full bg-white/[0.08] hover:bg-white/[0.18] border border-white/20 text-slate-200 hover:text-white transition-all cursor-pointer z-30 backdrop-blur-md"
                      aria-label="Close skill details"
                      title="Close (Esc)"
                    >
                      <X className="w-4 h-4" />
                    </button>

                    {/* Fluid Morphing Content */}
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={selectedSkill.id}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                        className="relative z-10 space-y-4"
                      >
                        {/* Header: Refractive Logo Pool + Identity */}
                        <div className="flex items-center gap-3.5 pr-8">
                          <div
                            className="relative flex items-center justify-center p-2.5 rounded-2xl bg-white/[0.08] border border-white/25 backdrop-blur-xl shrink-0 overflow-hidden"
                            style={{
                              boxShadow: `inset 0 1px 1px rgba(255,255,255,0.4), 0 8px 20px rgba(0,0,0,0.45), 0 0 18px ${selectedSkill.color}35`,
                            }}
                          >
                            <SelectedLogo className="w-11 h-11 relative z-10" />
                          </div>

                          <div className="min-w-0">
                            <h3 className="text-lg sm:text-xl font-extrabold text-white tracking-tight truncate">
                              {selectedSkill.name}
                            </h3>
                            <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs mt-0.5">
                              <span className="inline-flex items-center gap-1 font-bold text-cyan-300">
                                <ShieldCheck className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                                <span>{selectedSkill.level}</span>
                              </span>
                              <span aria-hidden="true" className="text-white/30">·</span>
                              <span className="text-slate-300/90 font-medium truncate">
                                {selectedSkill.experience}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Tagline & Description */}
                        <div className="space-y-1.5 pt-3 border-t border-white/15">
                          <p className="text-[11px] font-mono text-cyan-300 uppercase tracking-wider flex items-center gap-1.5 font-semibold">
                            <Zap className="w-3 h-3 shrink-0" />
                            <span className="truncate">{selectedSkill.tag}</span>
                          </p>
                          <p className="text-xs sm:text-[13px] text-slate-200/95 leading-relaxed">
                            {selectedSkill.description}
                          </p>
                        </div>

                        {/* Liquid Mastery Gauge */}
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between text-xs font-mono">
                            <span className="text-slate-300/80 flex items-center gap-1.5">
                              <Sparkles className="w-3 h-3 text-cyan-300" />
                              <span>Mastery</span>
                            </span>
                            <span className="font-bold text-white flex items-center gap-1 tabular-nums">
                              <Flame className="w-3.5 h-3.5 text-amber-400" />
                              <AnimatedCounter value={selectedSkill.proficiency} />%
                            </span>
                          </div>

                          <div className="relative w-full h-2.5 rounded-full bg-black/40 border border-white/20 overflow-hidden p-[1px]">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${selectedSkill.proficiency}%` }}
                              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                              className="h-full rounded-full relative overflow-hidden"
                              style={{
                                background: `linear-gradient(90deg, #22d3ee, ${selectedSkill.color}, #60a5fa)`,
                                boxShadow: `0 0 14px ${selectedSkill.color}80`,
                              }}
                            >
                              <motion.div
                                animate={{ x: ['-100%', '200%'] }}
                                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/55 to-transparent w-full"
                              />
                            </motion.div>
                          </div>
                        </div>

                        {/* Capabilities Grid */}
                        <div className="grid grid-cols-2 gap-1.5 pt-1">
                          {selectedSkill.highlights.map((highlight) => (
                            <div
                              key={highlight}
                              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white/[0.06] border border-white/15 text-[11px] text-slate-100/95 backdrop-blur-md min-w-0"
                            >
                              <CheckCircle2 className="w-3 h-3 text-cyan-300 shrink-0" />
                              <span className="truncate">{highlight}</span>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>,
          document.body
        )}

    </div>
  );
};
