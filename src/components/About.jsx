import { Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import { Cpu, GraduationCap, Layers, MapPin, Sparkles, Terminal } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { PROFILE } from '../data/profile';
import { PROJECTS } from '../data/projects';
import { SKILLS, SKILL_CATEGORIES } from '../data/skills';

const FloatingObjects = lazy(() => import('./3d/FloatingObjects'));

export default function About() {
  const domainCount = SKILL_CATEGORIES.filter((c) => c.id !== 'All').length;

  // Derived strictly from verified portfolio entities
  const developerStats = [
    {
      label: 'Featured Projects',
      value: `${PROJECTS.length}`,
      detail: 'Web, Android, Planner & Desktop',
    },
    {
      label: 'Core Technologies',
      value: `${SKILLS.length}`,
      detail: `Across ${domainCount} engineering domains`,
    },
    {
      label: 'Academic Standing',
      value: '3rd Year',
      detail: 'Diploma in Information Technology',
    },
    {
      label: 'Primary Focus',
      value: 'MERN',
      detail: 'Full Stack Web & Modern UI',
    },
  ];

  const focusIcons = [Layers, Cpu, Sparkles];

  return (
    <section id="about" className="relative z-10 px-4 py-20 sm:px-6 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="About Me"
          title="Crafting Ideas Into"
          highlight="Functional Products"
          description="Blending solid engineering fundamentals with expressive interactive UI."
        />

        <div className="grid items-start gap-8 lg:grid-cols-12">
          {/* Animated Profile Card + 3D Floating Objects */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="glass-panel glass-panel-hover relative overflow-hidden rounded-3xl p-6 sm:p-8 lg:col-span-5"
          >
            <div className="aurora-blob-violet pointer-events-none absolute -top-20 -right-20 h-48 w-48 rounded-full blur-3xl" />

            <div className="flex items-center gap-4">
              <div className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-aurora-teal/40 bg-gradient-to-br from-aurora-violet/30 via-aurora-blue/25 to-aurora-teal/25 shadow-[0_0_30px_rgba(167,139,250,0.3)]">
                <span className="font-display text-xl font-bold text-aurora-white">
                  {PROFILE.initials}
                </span>
                <span
                  className="absolute -right-1 -bottom-1 h-4 w-4 rounded-full border-2 border-aurora-midnight bg-aurora-teal shadow-[0_0_10px_#5EEAD4]"
                  title="Active Developer"
                />
              </div>

              <div>
                <h3 className="font-display text-xl font-bold text-aurora-white">
                  {PROFILE.name}
                </h3>
                <p className="text-sm font-medium text-aurora-teal">{PROFILE.role}</p>
                <div className="mt-1 flex items-center gap-1.5 text-xs text-aurora-lavender">
                  <MapPin className="h-3.5 w-3.5 text-aurora-violet" />
                  <span>{PROFILE.location}</span>
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-aurora-violet/25 bg-aurora-midnight/75 p-4">
              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-aurora-blue/35 bg-aurora-blue/15 text-aurora-blue">
                  <GraduationCap className="h-4.5 w-4.5" />
                </div>
                <div>
                  <p className="font-mono text-[11px] tracking-wider text-aurora-teal uppercase">
                    Education
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-aurora-white">
                    {PROFILE.education}
                  </p>
                  <p className="mt-0.5 text-xs text-aurora-lavender">{PROFILE.location}</p>
                </div>
              </div>
            </div>

            {/* Lazy-loaded 3D Floating Tech Elements */}
            <div className="mt-5 overflow-hidden rounded-2xl border border-aurora-teal/20 bg-aurora-midnight/70">
              <Suspense
                fallback={
                  <div className="flex h-56 items-center justify-center font-mono text-xs text-aurora-lavender">
                    Loading 3D geometry...
                  </div>
                }
              >
                <FloatingObjects />
              </Suspense>
            </div>
          </motion.div>

          {/* Right Column: Narrative Bio, Stats, and Interactive Focus Cards */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6 lg:col-span-7"
          >
            <div className="glass-panel rounded-3xl p-6 sm:p-8">
              <div className="mb-4 inline-flex items-center gap-2 font-mono text-xs text-aurora-teal">
                <Terminal className="h-4 w-4 text-aurora-violet" />
                <span>developer_profile.md</span>
              </div>
              <p className="text-base leading-relaxed text-aurora-lavender sm:text-lg">
                {PROFILE.about.bio}
              </p>
            </div>

            {/* Verified Developer Stats Grid */}
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {developerStats.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ delay: idx * 0.07, duration: 0.45 }}
                  whileHover={{ y: -4 }}
                  className="glass-panel glass-panel-hover rounded-2xl p-4"
                >
                  <p className="font-display text-2xl font-bold text-gradient-aurora sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-aurora-white">{stat.label}</p>
                  <p className="mt-1 text-[11px] leading-snug text-aurora-lavender">{stat.detail}</p>
                </motion.div>
              ))}
            </div>

            {/* Interactive Capability Cards */}
            <div className="grid gap-4 sm:grid-cols-3">
              {PROFILE.about.focusAreas.map((area, idx) => {
                const Icon = focusIcons[idx % focusIcons.length];
                return (
                  <motion.div
                    key={area.title}
                    whileHover={{ y: -4 }}
                    className="glass-panel glass-panel-hover rounded-2xl p-5"
                  >
                    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-aurora-violet/30 bg-gradient-to-br from-aurora-violet/20 to-aurora-teal/15 text-aurora-teal">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h4 className="font-display text-sm font-semibold text-aurora-white">
                      {area.title}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-aurora-lavender">
                      {area.detail}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
