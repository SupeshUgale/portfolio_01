import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  Bell,
  Building2,
  CalendarClock,
  CheckCircle2,
  Database,
  ExternalLink,
  Info,
  Mic,
  Monitor,
  Server,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { GitHubIcon } from './BrandIcons';
import SectionHeader from './SectionHeader';
import { PROJECTS } from '../data/projects';
import { usePrefersReducedMotion } from '../hooks/useMediaQuery';
import { hexToRgba, theme } from '../styles/theme';

function ProjectVisual({ project }) {
  const { visualType, number, category } = project;

  return (
    <div
      className={`relative h-48 w-full overflow-hidden rounded-2xl border border-aurora-violet/20 bg-gradient-to-br ${project.accentGradient} p-4`}
    >
      {/* Subtle architectural grid overlay */}
      <div className="aurora-grid-bg pointer-events-none absolute inset-0 opacity-45" />

      {/* Top badge bar */}
      <div className="relative z-10 flex items-center justify-between">
        <span className="rounded-lg border border-aurora-violet/25 bg-aurora-midnight/85 px-2.5 py-1 font-mono text-[11px] font-semibold text-aurora-teal backdrop-blur-md">
          {number} // {category}
        </span>
        <span className="flex h-2.5 w-2.5 rounded-full bg-aurora-teal shadow-[0_0_10px_#5EEAD4]" />
      </div>

      {/* Domain-specific 3D-layered preview UI */}
      {visualType === 'industrial' && (
        <div className="relative z-10 mt-4 flex items-center justify-between gap-3">
          <div className="w-2/3 rounded-xl border border-aurora-violet/30 bg-aurora-midnight/90 p-3 shadow-xl transition-transform duration-500 group-hover:-translate-y-1">
            <div className="flex items-center gap-2 border-b border-aurora-violet/20 pb-2">
              <Building2 className="h-4 w-4 text-aurora-teal" />
              <span className="font-mono text-[11px] text-aurora-white">MANVI_PORTAL</span>
            </div>
            <div className="mt-2.5 space-y-1.5">
              <div className="h-2 w-4/5 rounded-full bg-aurora-violet/40" />
              <div className="h-2 w-3/5 rounded-full bg-aurora-blue/35" />
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-aurora-teal/35 bg-aurora-midnight/90 text-aurora-teal shadow-lg transition-transform duration-500 group-hover:translate-x-1">
              <Server className="h-4 w-4" />
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-aurora-violet/35 bg-aurora-midnight/90 text-aurora-violet shadow-lg transition-transform duration-500 group-hover:translate-x-1">
              <Database className="h-4 w-4" />
            </div>
          </div>
        </div>
      )}

      {visualType === 'mobile' && (
        <div className="relative z-10 mt-3 flex items-center justify-center gap-4">
          <div className="w-28 rounded-2xl border border-aurora-teal/40 bg-aurora-midnight/95 p-2.5 shadow-2xl transition-transform duration-500 group-hover:-translate-y-1.5 group-hover:rotate-[-2deg]">
            <div className="mx-auto mb-2 h-1 w-8 rounded-full bg-aurora-violet/45" />
            <div className="rounded-lg bg-gradient-to-r from-aurora-violet/25 to-aurora-teal/25 p-2">
              <Smartphone className="h-4 w-4 text-aurora-teal" />
              <div className="mt-1.5 h-1.5 w-12 rounded-full bg-aurora-teal/65" />
            </div>
            <div className="mt-2 grid grid-cols-2 gap-1.5">
              <div className="h-5 rounded bg-aurora-violet/15" />
              <div className="h-5 rounded bg-aurora-blue/15" />
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-1.5 rounded-lg border border-aurora-teal/30 bg-aurora-midnight/85 px-2.5 py-1.5 text-[11px] text-aurora-white">
              <Sparkles className="h-3.5 w-3.5 text-aurora-teal" />
              Fluid UI
            </div>
            <div className="flex items-center gap-1.5 rounded-lg border border-aurora-blue/30 bg-aurora-midnight/85 px-2.5 py-1.5 text-[11px] text-aurora-lavender">
              <Activity className="h-3.5 w-3.5 text-aurora-blue" />
              Animated Flows
            </div>
          </div>
        </div>
      )}

      {visualType === 'planner' && (
        <div className="relative z-10 mt-4 space-y-2">
          <div className="flex items-center justify-between rounded-xl border border-aurora-violet/35 bg-aurora-midnight/90 px-3 py-2 transition-transform duration-500 group-hover:-translate-y-1">
            <div className="flex items-center gap-2">
              <CalendarClock className="h-4 w-4 text-aurora-violet" />
              <span className="font-mono text-[11px] text-aurora-white">Topic Schedule</span>
            </div>
            <span className="rounded-md bg-aurora-violet/25 px-2 py-0.5 font-mono text-[10px] text-aurora-lavender">
              Focus Mode
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="flex items-center gap-2 rounded-xl border border-aurora-teal/20 bg-aurora-midnight/85 px-3 py-2 text-[11px] text-aurora-lavender">
              <Bell className="h-3.5 w-3.5 text-aurora-teal" />
              Reminders
            </div>
            <div className="flex items-center gap-2 rounded-xl border border-aurora-violet/20 bg-aurora-midnight/85 px-3 py-2 text-[11px] text-aurora-lavender">
              <CheckCircle2 className="h-3.5 w-3.5 text-aurora-violet" />
              Routine Track
            </div>
          </div>
        </div>
      )}

      {visualType === 'assistant' && (
        <div className="relative z-10 mt-3 flex items-center justify-between gap-3 rounded-xl border border-aurora-teal/30 bg-aurora-midnight/90 p-3 shadow-xl transition-transform duration-500 group-hover:-translate-y-1">
          <div className="flex items-center gap-3">
            <div className="relative flex h-12 w-12 items-center justify-center rounded-full border border-aurora-teal/50 bg-gradient-to-br from-aurora-violet/30 via-aurora-blue/25 to-aurora-teal/30 shadow-[0_0_24px_rgba(94,234,212,0.3)]">
              <Mic className="h-5 w-5 text-aurora-white" />
            </div>
            <div>
              <p className="font-mono text-xs font-semibold text-aurora-white">AURA_CORE</p>
              <p className="text-[11px] text-aurora-teal">Offline Voice Engine</p>
            </div>
          </div>
          <div className="flex flex-col items-end gap-1">
            <span className="inline-flex items-center gap-1 rounded-md border border-aurora-violet/35 bg-aurora-violet/20 px-2 py-0.5 font-mono text-[10px] text-aurora-lavender">
              <Monitor className="h-3 w-3" />
              Electron
            </span>
            <div className="flex items-end gap-0.5 pt-1">
              {[10, 18, 12, 22, 14, 9].map((height, idx) => (
                <span
                  key={idx}
                  className="w-1 rounded-full bg-gradient-to-t from-aurora-violet via-aurora-blue to-aurora-teal"
                  style={{ height: `${height}px` }}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ProjectCard({ project, index, reducedMotion }) {
  const cardRef = useRef(null);
  const [tiltStyle, setTiltStyle] = useState({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 50 });
  const [showLinkNotice, setShowLinkNotice] = useState(false);

  const handlePointerMove = (e) => {
    if (reducedMotion || e.pointerType === 'touch' || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateY = (x - 0.5) * 10;
    const rotateX = (0.5 - y) * 10;
    setTiltStyle({
      rotateX,
      rotateY,
      glowX: x * 100,
      glowY: y * 100,
    });
  };

  const handleMouseLeave = () => {
    setTiltStyle({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 50 });
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ delay: index * 0.08, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: '1100px' }}
    >
      <div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handleMouseLeave}
        style={{
          transform: reducedMotion
            ? undefined
            : `rotateX(${tiltStyle.rotateX}deg) rotateY(${tiltStyle.rotateY}deg)`,
          transition: 'transform 0.2s ease-out',
        }}
        className="glass-panel glass-panel-hover group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl p-5 sm:p-6"
      >
        {/* Cursor-tracking aurora hover sheen */}
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(420px circle at ${tiltStyle.glowX}% ${tiltStyle.glowY}%, ${hexToRgba(theme.colors.violet, 0.16)}, ${hexToRgba(theme.colors.teal, 0.08)} 40%, transparent 65%)`,
          }}
        />

        <div className="relative z-10">
          <ProjectVisual project={project} />

          <div className="mt-5">
            <p className="font-mono text-xs text-aurora-teal">{project.subtitle}</p>
            <h3 className="font-display mt-1 text-xl font-bold text-aurora-white sm:text-2xl">
              {project.title}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-aurora-lavender">
              {project.description}
            </p>
          </div>

          {/* Key Feature Highlights */}
          <ul className="mt-4 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
            {project.highlights.map((item) => (
              <li key={item} className="flex items-center gap-2 text-xs text-aurora-lavender">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-aurora-teal" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {/* Tech Stack Tags */}
          <div className="mt-5 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-aurora-violet/25 bg-aurora-midnight/80 px-2.5 py-1 font-mono text-[11px] text-aurora-teal"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="relative z-10 mt-6 border-t border-aurora-violet/20 pt-4">
          <div className="flex flex-wrap items-center gap-3">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-aurora-violet/35 bg-aurora-violet/15 px-4 py-2 text-xs font-semibold text-aurora-white transition hover:border-aurora-teal hover:bg-aurora-teal/15"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>GitHub</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={() => setShowLinkNotice((prev) => !prev)}
                className="inline-flex items-center gap-2 rounded-xl border border-aurora-violet/30 bg-aurora-midnight/80 px-4 py-2 text-xs font-semibold text-aurora-white transition hover:border-aurora-teal/55 hover:text-aurora-teal"
                title="Repository URL is configurable in src/data/projects.js"
              >
                <GitHubIcon className="h-4 w-4 text-aurora-violet" />
                <span>GitHub</span>
                <span className="rounded bg-aurora-violet/15 px-1.5 py-0.5 font-mono text-[10px] text-aurora-lavender">
                  Link Pending
                </span>
              </button>
            )}

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-aurora-secondary inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-aurora-midnight shadow-[0_0_20px_rgba(94,234,212,0.3)] transition hover:brightness-110"
              >
                <ExternalLink className="h-4 w-4" />
                <span>Live Demo</span>
              </a>
            )}
          </div>

          {showLinkNotice && !project.githubUrl && (
            <p className="mt-2.5 flex items-start gap-1.5 rounded-xl border border-aurora-teal/25 bg-aurora-teal/10 px-3 py-2 text-[11px] text-aurora-lavender">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-aurora-teal" />
              <span>
                Repository link not published yet. Add <code className="text-aurora-white">githubUrl</code> (and optional{' '}
                <code className="text-aurora-white">liveUrl</code>) in{' '}
                <code className="text-aurora-white">src/data/projects.js</code>.
              </span>
            </p>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section id="projects" className="relative z-10 px-4 py-20 sm:px-6 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Featured Work"
          title="Selected"
          highlight="Projects"
          description="Real projects spanning industrial business web engineering, Android mobile interfaces, smart productivity planning, and offline desktop voice interaction."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              reducedMotion={reducedMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
