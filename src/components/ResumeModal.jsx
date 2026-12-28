import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Mail, MapPin, Phone, Printer, X } from 'lucide-react';
import { GitHubIcon } from './BrandIcons';
import { PROFILE } from '../data/profile';
import { SKILLS, SKILL_CATEGORIES } from '../data/skills';
import { PROJECTS } from '../data/projects';

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const groupedSkills = SKILL_CATEGORIES.filter((c) => c.id !== 'All').map((cat) => ({
    category: cat.label,
    items: SKILLS.filter((s) => s.category === cat.id).map((s) => s.name),
  }));

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="resume-print-root fixed inset-0 z-50 flex items-center justify-center bg-aurora-midnight/85 p-4 backdrop-blur-md print:static print:bg-aurora-white print:p-0"
          role="dialog"
          aria-modal="true"
          aria-label="Supesh Ugale Resume Preview"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-3xl p-6 sm:p-8 print:max-h-none print:overflow-visible print:border-0 print:bg-aurora-white print:text-aurora-midnight print:shadow-none"
          >
            {/* Header Controls */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-aurora-violet/25 pb-4 print:hidden">
              <div>
                <p className="font-mono text-xs text-aurora-teal uppercase">Resume Summary</p>
                <p className="text-xs text-aurora-lavender">
                  Compiled from verified portfolio details (configurable PDF URL in{' '}
                  <code className="text-aurora-white">src/data/profile.js</code>)
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="bg-aurora-primary inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-aurora-midnight shadow-[0_0_24px_rgba(167,139,250,0.3)] transition hover:brightness-110"
                >
                  <Printer className="h-4 w-4" />
                  Print / Save PDF
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-aurora-violet/30 text-aurora-lavender transition hover:border-aurora-teal hover:text-aurora-white"
                  aria-label="Close resume modal"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Resume Sheet Content */}
            <div className="space-y-6 text-aurora-white print:text-aurora-midnight">
              <div className="border-b border-aurora-violet/25 pb-5 print:border-aurora-midnight/25">
                <h3 className="font-display text-2xl font-bold text-aurora-white print:text-aurora-midnight">
                  {PROFILE.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-aurora-teal print:text-aurora-midnight">
                  {PROFILE.role} • {PROFILE.education}
                </p>
                <div className="mt-3 flex flex-wrap gap-4 text-xs text-aurora-lavender print:text-aurora-midnight">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-aurora-teal" />
                    {PROFILE.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Mail className="h-3.5 w-3.5 text-aurora-teal" />
                    {PROFILE.email}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Phone className="h-3.5 w-3.5 text-aurora-teal" />
                    {PROFILE.phone}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <GitHubIcon className="h-3.5 w-3.5 text-aurora-teal" />
                    github.com/{PROFILE.githubUsername}
                  </span>
                </div>
              </div>

              <div>
                <h4 className="font-mono text-xs font-semibold tracking-wider text-aurora-teal uppercase print:text-aurora-midnight">
                  Summary
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-aurora-lavender print:text-aurora-midnight">
                  {PROFILE.about.bio}
                </p>
              </div>

              <div>
                <h4 className="font-mono text-xs font-semibold tracking-wider text-aurora-teal uppercase print:text-aurora-midnight">
                  Technical Skills
                </h4>
                <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
                  {groupedSkills.map((group) => (
                    <div
                      key={group.category}
                      className="rounded-xl border border-aurora-violet/25 bg-aurora-midnight/75 p-3 print:border-aurora-midnight/20 print:bg-aurora-white"
                    >
                      <p className="text-xs font-semibold text-aurora-white print:text-aurora-midnight">
                        {group.category}
                      </p>
                      <p className="mt-1 text-xs text-aurora-lavender print:text-aurora-midnight">
                        {group.items.join(' • ')}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-mono text-xs font-semibold tracking-wider text-aurora-teal uppercase print:text-aurora-midnight">
                  Projects
                </h4>
                <div className="mt-2.5 space-y-3">
                  {PROJECTS.map((project) => (
                    <div
                      key={project.id}
                      className="rounded-xl border border-aurora-violet/25 bg-aurora-midnight/70 p-3.5 print:border-aurora-midnight/20 print:bg-aurora-white"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="text-sm font-semibold text-aurora-white print:text-aurora-midnight">
                          {project.title}
                        </p>
                        <span className="font-mono text-[11px] text-aurora-teal print:text-aurora-midnight">
                          {project.category}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-aurora-lavender print:text-aurora-midnight">
                        {project.description}
                      </p>
                      <p className="mt-1.5 font-mono text-[11px] text-aurora-lavender/80 print:text-aurora-midnight">
                        Stack: {project.stack.join(', ')}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-mono text-xs font-semibold tracking-wider text-aurora-teal uppercase print:text-aurora-midnight">
                  Education
                </h4>
                <p className="mt-2 text-sm font-medium text-aurora-white print:text-aurora-midnight">
                  {PROFILE.education}
                </p>
                <p className="text-xs text-aurora-lavender print:text-aurora-midnight">
                  {PROFILE.location}
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
