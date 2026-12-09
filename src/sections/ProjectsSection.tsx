import {
  useRef,
  useState,
  useEffect,
  memo,
  type MouseEvent,
} from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  AnimatePresence,
  useInView,
} from 'framer-motion';
import { ArrowRight, ArrowUpRight, Code2, X } from 'lucide-react';
import ScrollRevealText from '../components/ScrollRevealText';
import { stopLenis, startLenis } from '@/utils/lenis';

import type { ProjectData } from '@/types/portfolio';
import { projects } from '@/data/projects';

export type { ProjectData };

function resolveAssetUrl(path: string): string {
  return path.startsWith('/') ? `${import.meta.env.BASE_URL}${path.slice(1)}` : path;
}

function getShortSummary(text: string): string {
  const firstPeriod = text.indexOf('.');
  return firstPeriod === -1 ? text : text.slice(0, firstPeriod + 1);
}

function splitFeature(feature: string): { title: string; detail: string } {
  const idx = feature.indexOf(':');
  if (idx === -1) return { title: feature, detail: '' };
  return {
    title: feature.slice(0, idx).trim(),
    detail: feature.slice(idx + 1).trim(),
  };
}

/* ─── Animated Dual-Swap Arrow ─── */
const SwapArrow = ({
  diagonal = false,
  scope = 'btn',
}: {
  diagonal?: boolean;
  scope?: 'btn' | 'card';
}) => {
  const Icon = diagonal ? ArrowUpRight : ArrowRight;
  const hoverTranslate =
    scope === 'card'
      ? diagonal
        ? 'group-hover:translate-x-3 group-hover:-translate-y-3'
        : 'group-hover:translate-x-4'
      : diagonal
        ? 'group-hover/btn:translate-x-3 group-hover/btn:-translate-y-3'
        : 'group-hover/btn:translate-x-4';
  const enterStart = diagonal
    ? '-translate-x-3 translate-y-3'
    : '-translate-x-4';
  const enterHover =
    scope === 'card'
      ? 'group-hover:translate-x-0 group-hover:translate-y-0'
      : 'group-hover/btn:translate-x-0 group-hover/btn:translate-y-0';

  return (
    <span className="relative inline-flex w-3.5 h-3.5 overflow-hidden items-center justify-center">
      <Icon
        className={`w-3.5 h-3.5 transition-transform duration-300 ease-out ${hoverTranslate}`}
      />
      <Icon
        className={`w-3.5 h-3.5 absolute transition-transform duration-300 ease-out ${enterStart} ${enterHover}`}
      />
    </span>
  );
};

/* ─── Project Case Study Modal ─── */
interface ProjectModalProps {
  project: ProjectData | null;
  onClose: () => void;
}

const ProjectModal = ({ project, onClose }: ProjectModalProps) => {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const handleWheel = (e: WheelEvent) => {
      e.stopPropagation();
    };

    el.addEventListener('wheel', handleWheel, { passive: true });
    return () => el.removeEventListener('wheel', handleWheel);
  }, []);

  if (!project) return null;

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 font-ui"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.name} case study`}
      data-lenis-prevent
    >
      <div className="absolute inset-0 bg-black/80 backdrop-blur-md" data-lenis-prevent />

      <motion.div
        ref={cardRef}
        className="relative bg-[#111216] border border-white/10 rounded-[26px] max-w-3xl w-full max-h-[88vh] overflow-y-auto p-6 sm:p-8 md:p-10 shadow-2xl custom-scrollbar overscroll-contain"
        style={{ overscrollBehavior: 'contain' }}
        data-lenis-prevent
        initial={{ opacity: 0, y: 20, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 14, scale: 0.98 }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <p className="text-xs text-zinc-400 mb-1">
              {project.number} · {project.category}
            </p>
            <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              {project.name}
            </h3>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/[0.06] hover:bg-white/[0.12] text-zinc-300 hover:text-white flex items-center justify-center cursor-pointer transition-colors shrink-0"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {project.images.length > 0 && (
          <div className="mb-7 rounded-2xl overflow-hidden border border-white/10 bg-[#090A0D]">
            <img
              src={resolveAssetUrl(project.images[0])}
              alt={project.name}
              className="w-full h-auto block object-cover max-h-[380px]"
            />
          </div>
        )}

        <div className="space-y-7">
          <div>
            <h4 className="text-xs font-medium text-zinc-400 mb-2">Overview</h4>
            <p className="text-sm sm:text-[15px] text-zinc-200 font-normal leading-relaxed">
              {project.description}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-medium text-zinc-400 mb-2">Stack</h4>
            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
              {project.tech.join(' · ')}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-medium text-zinc-400 mb-3">Key Capabilities</h4>
            <ul className="divide-y divide-white/[0.07] border-y border-white/[0.07]">
              {project.features.map((feature, i) => {
                const { title, detail } = splitFeature(feature);
                return (
                  <li key={i} className="py-3 text-xs sm:text-sm leading-relaxed">
                    <span className="font-medium text-white">{title}</span>
                    {detail && (
                      <span className="text-zinc-400"> — {detail}</span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <h4 className="text-xs font-medium text-zinc-400 mb-2">
                Engineering Challenges
              </h4>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                {project.challenges}
              </p>
            </div>
            <div>
              <h4 className="text-xs font-medium text-zinc-400 mb-2">
                Architecture &amp; Learnings
              </h4>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                {project.learnings}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/btn inline-flex items-center gap-2 rounded-full bg-white text-[#0C0C0C] hover:bg-zinc-200 px-5 py-2 text-xs font-medium transition-colors"
              >
                <span>Visit live site</span>
                <SwapArrow diagonal />
              </a>
            )}
            {project.link && project.link !== '#' && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 hover:border-white/30 text-zinc-200 hover:text-white px-4 py-2 text-xs font-medium transition-colors"
              >
                <Code2 className="w-3.5 h-3.5" />
                <span>Source code</span>
              </a>
            )}
          </div>

          <button
            onClick={onClose}
            className="text-xs text-zinc-400 hover:text-white cursor-pointer transition-colors"
          >
            Close
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

/* ─── Modern Showcase Card (Featured + Grid Variants) ─── */
interface ProjectCardProps {
  project: ProjectData;
  index: number;
  featured?: boolean;
  onSelect: (p: ProjectData) => void;
}

const ShowcaseCard = memo(
  ({ project, index, featured = false, onSelect }: ProjectCardProps) => {
    const cardRef = useRef<HTMLElement>(null);
    const isInView = useInView(cardRef, { once: true, margin: '-50px' });

    // Scroll parallax on preview image
    const { scrollYProgress } = useScroll({
      target: cardRef,
      offset: ['start end', 'end start'],
    });
    const rawImgY = useTransform(scrollYProgress, [0, 1], [-12, 12]);
    const imgY = useSpring(rawImgY, { stiffness: 160, damping: 28 });

    // Subtle neutral studio light following cursor (no neon AI glow)
    const rawX = useMotionValue(50);
    const rawY = useMotionValue(50);
    const sx = useSpring(rawX, { stiffness: 240, damping: 28 });
    const sy = useSpring(rawY, { stiffness: 240, damping: 28 });

    const surfaceSheen = useTransform(
      [sx, sy],
      ([x, y]) =>
        `radial-gradient(460px circle at ${x}% ${y}%, rgba(255, 255, 255, 0.065), transparent 70%)`
    );

    const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
      const el = cardRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      rawX.set(((e.clientX - rect.left) / rect.width) * 100);
      rawY.set(((e.clientY - rect.top) / rect.height) * 100);
    };

    const previewSrc = project.images[0] ? resolveAssetUrl(project.images[0]) : '';
    const techPreview = project.tech.slice(0, featured ? 4 : 3);
    const extraTech = project.tech.length - techPreview.length;

    return (
      <motion.article
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onClick={() => onSelect(project)}
        initial={{ opacity: 0, y: 28, scale: 0.98 }}
        animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
        whileHover={{ y: -4 }}
        transition={{
          duration: 0.5,
          delay: index * 0.08,
          ease: [0.22, 1, 0.36, 1],
        }}
        className={`group relative rounded-[26px] border border-white/[0.09] hover:border-white/[0.22] bg-[#121318] shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_20px_50px_rgba(0,0,0,0.45)] overflow-hidden cursor-pointer transition-colors duration-300 font-ui ${
          featured ? 'md:col-span-2' : 'h-full flex flex-col'
        }`}
      >
        {/* Cursor Surface Sheen */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{ background: surfaceSheen }}
        />

        <div
          className={
            featured
              ? 'relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-8 p-4 sm:p-5 lg:p-6'
              : 'relative z-10 flex flex-col flex-1 p-4 sm:p-5 gap-5'
          }
        >
          {/* Padded Hardware-Style Screenshot Bezel */}
          {previewSrc && (
            <div
              className={
                featured
                  ? 'lg:col-span-7 lg:order-2 rounded-2xl overflow-hidden border border-white/[0.08] bg-[#090A0D] aspect-[16/10] relative'
                  : 'rounded-2xl overflow-hidden border border-white/[0.08] bg-[#090A0D] aspect-[16/10] relative'
              }
            >
              <div className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-[1.04]">
                <motion.img
                  src={previewSrc}
                  alt={`${project.name} preview`}
                  loading="lazy"
                  style={{ y: imgY, scale: 1.06 }}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-60 group-hover:opacity-20 transition-opacity duration-500" />
            </div>
          )}

          {/* Editorial Content */}
          <div
            className={
              featured
                ? 'lg:col-span-5 lg:order-1 px-2 py-2 flex flex-col justify-between gap-5'
                : 'px-1.5 pb-1 flex-1 flex flex-col justify-between gap-5'
            }
          >
            <div>
              <div className="flex items-center gap-2 text-xs text-zinc-500 mb-2">
                <span className="font-mono text-zinc-400">{project.number}</span>
                <span>·</span>
                <span className="truncate">{project.category}</span>
              </div>

              <h3
                className={`font-semibold tracking-tight text-white mb-2.5 ${
                  featured ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'
                }`}
              >
                {project.name}
              </h3>

              <p className="text-sm text-zinc-400 leading-relaxed mb-4">
                {getShortSummary(project.description)}
              </p>

              {/* Subtle Neutral Stack Chips */}
              <div className="flex flex-wrap gap-1.5">
                {techPreview.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 rounded-lg text-[11px] font-medium text-zinc-300 bg-white/[0.04] border border-white/[0.07]"
                  >
                    {t}
                  </span>
                ))}
                {extraTech > 0 && (
                  <span className="px-2 py-1 text-[11px] text-zinc-500">
                    +{extraTech}
                  </span>
                )}
              </div>
            </div>

            {/* Clean Interactive Action Row */}
            <div className="pt-4 border-t border-white/[0.07] flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 text-xs font-medium text-white group-hover:text-zinc-200 transition-colors">
                <span>View case study</span>
                <SwapArrow scope="card" />
              </span>

              <div className="flex items-center gap-2">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="group/btn inline-flex items-center gap-1.5 rounded-full bg-white text-[#0C0C0C] hover:bg-zinc-200 px-3.5 py-1.5 text-xs font-medium transition-colors"
                  >
                    <span>Live</span>
                    <SwapArrow diagonal />
                  </a>
                )}

                {project.link !== '#' && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    aria-label={`${project.name} source code`}
                    className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-white/15 hover:border-white/35 bg-white/[0.04] hover:bg-white/[0.1] text-zinc-300 hover:text-white transition-colors"
                  >
                    <Code2 className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </motion.article>
    );
  }
);

/* ─── Projects Section ─── */
const ProjectsSection = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null);

  useEffect(() => {
    if (selectedProject) {
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
      stopLenis();

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') setSelectedProject(null);
      };
      document.addEventListener('keydown', handleKeyDown);
      return () => {
        document.documentElement.style.overflow = '';
        document.body.style.overflow = '';
        startLenis();
        document.removeEventListener('keydown', handleKeyDown);
      };
    } else {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      startLenis();
    }
  }, [selectedProject]);

  return (
    <>
      <section
        id="projects"
        className="relative z-10 bg-[#0C0C0C] px-5 sm:px-8 md:px-10 pt-8 sm:pt-12 md:pt-16 pb-20 sm:pb-24 md:pb-28 overflow-hidden"
      >
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
            <div>
              <p className="font-ui text-xs font-medium text-zinc-400 mb-2">
                Selected Work
              </p>
              <ScrollRevealText
                text="Projects"
                as="h2"
                splitBy="chars"
                className="text-[#D7E2EA] font-black uppercase text-[clamp(2.6rem,6.5vw,5rem)] leading-[0.95] tracking-tight"
                delay={0.02}
              />
            </div>

            <p className="font-ui text-sm text-zinc-400 max-w-sm leading-relaxed">
              Full-stack applications, AI systems, and production web experiences built end to end.
            </p>
          </div>

          {projects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
              {projects.map((project, i) => (
                <ShowcaseCard
                  key={project.number}
                  project={project}
                  index={i}
                  featured={i === 0}
                  onSelect={setSelectedProject}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 px-6 border border-dashed border-[#D7E2EA]/20 rounded-2xl">
              <p className="font-ui text-zinc-500 text-sm">No projects added yet</p>
            </div>
          )}
        </div>
      </section>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default ProjectsSection;
