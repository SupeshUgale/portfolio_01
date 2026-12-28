import { Suspense, lazy, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Code2,
  Database,
  FileCode2,
  GitBranch,
  Globe,
  Layers,
  Palette,
  Server,
  Smartphone,
  Terminal,
  Wrench,
} from 'lucide-react';
import { GitHubIcon } from './BrandIcons';
import SectionHeader from './SectionHeader';
import { SKILL_CATEGORIES, SKILLS } from '../data/skills';

const SkillSphere = lazy(() => import('./3d/SkillSphere'));

const SKILL_ICON_MAP = {
  html5: FileCode2,
  css3: Palette,
  javascript: Code2,
  react: Layers,
  tailwind: Palette,
  nodejs: Server,
  express: Terminal,
  'rest-apis': Globe,
  mongodb: Database,
  mysql: Database,
  git: GitBranch,
  github: GitHubIcon,
  vscode: Code2,
  'android-studio': Smartphone,
};

const CATEGORY_ICON_MAP = {
  Frontend: Code2,
  Backend: Server,
  Database: Database,
  Tools: Wrench,
};

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [hoveredSkill, setHoveredSkill] = useState(null);

  const visibleSkills =
    activeCategory === 'All'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === activeCategory);

  const inspectedSkill = hoveredSkill || selectedSkill;

  return (
    <section id="skills" className="relative z-10 px-4 py-20 sm:px-6 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Technical Stack"
          title="Interactive 3D"
          highlight="Skills & Tools"
          description="Organized across Frontend, Backend, Database, and Development Tools — explore the interactive 3D constellation or filter by domain."
        />

        {/* Category Filter Tabs */}
        <div className="mb-10 flex flex-wrap items-center justify-center gap-2.5">
          {SKILL_CATEGORIES.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setActiveCategory(category.id)}
                className={`relative rounded-xl px-4 py-2 text-xs font-semibold tracking-wide transition sm:text-sm ${
                  isActive
                    ? 'text-aurora-white'
                    : 'border border-aurora-violet/20 bg-aurora-midnight/70 text-aurora-lavender hover:border-aurora-teal/45 hover:text-aurora-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="skill-category-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-xl border border-aurora-teal/45 bg-gradient-to-r from-aurora-violet/25 via-aurora-blue/20 to-aurora-teal/20 shadow-[0_0_24px_rgba(167,139,250,0.25)]"
                  />
                )}
                {category.label}
              </button>
            );
          })}
        </div>

        <div className="grid items-center gap-8 lg:grid-cols-12">
          {/* Left: 3D Rotating Skill Sphere + Active Inspector */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="glass-panel rounded-3xl p-4 sm:p-6 lg:col-span-5"
          >
            <Suspense
              fallback={
                <div className="flex h-[340px] items-center justify-center sm:h-[400px] lg:h-[440px]">
                  <span className="font-mono text-xs text-aurora-teal">
                    Loading 3D Skill Sphere...
                  </span>
                </div>
              }
            >
              <SkillSphere
                activeCategory={activeCategory}
                selectedSkill={selectedSkill}
                onSelectSkill={setSelectedSkill}
                onHoverSkill={setHoveredSkill}
              />
            </Suspense>

            {/* Live Node Inspector */}
            <div className="mt-4 rounded-2xl border border-aurora-violet/25 bg-aurora-midnight/80 p-4">
              {inspectedSkill ? (
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-mono text-[11px] tracking-wider text-aurora-teal uppercase">
                      {inspectedSkill.category}
                    </p>
                    <p className="font-display text-base font-bold text-aurora-white">
                      {inspectedSkill.name}
                    </p>
                    <p className="text-xs text-aurora-lavender">{inspectedSkill.focus}</p>
                  </div>
                  <span
                    className="h-3 w-3 shrink-0 rounded-full"
                    style={{
                      backgroundColor: inspectedSkill.accentColor,
                      boxShadow: `0 0 14px ${inspectedSkill.accentColor}`,
                    }}
                  />
                </div>
              ) : (
                <div className="flex items-center justify-between gap-2 text-xs text-aurora-lavender">
                  <span>Click or hover any node on the 3D sphere or card grid</span>
                  <span className="font-mono text-aurora-teal">{visibleSkills.length} active</span>
                </div>
              )}
            </div>
          </motion.div>

          {/* Right: Interactive Categorized Floating Skill Cards */}
          <div className="lg:col-span-7">
            <div className="grid gap-3.5 sm:grid-cols-2 md:grid-cols-3">
              {visibleSkills.map((skill, idx) => {
                const Icon = SKILL_ICON_MAP[skill.id] || Code2;
                const CategoryIcon = CATEGORY_ICON_MAP[skill.category] || Layers;
                const isSelected = selectedSkill?.id === skill.id;

                return (
                  <motion.button
                    key={skill.id}
                    type="button"
                    layout
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ delay: idx * 0.03, duration: 0.35 }}
                    whileHover={{ y: -5, scale: 1.02 }}
                    onClick={() => setSelectedSkill(isSelected ? null : skill)}
                    onMouseEnter={() => setHoveredSkill(skill)}
                    onMouseLeave={() => setHoveredSkill(null)}
                    className={`glass-panel glass-panel-hover group relative flex flex-col items-start rounded-2xl p-4 text-left transition ${
                      isSelected ? 'border-aurora-teal/65 bg-aurora-violet/15' : ''
                    }`}
                  >
                    <div className="mb-3 flex w-full items-center justify-between">
                      <span
                        className="flex h-10 w-10 items-center justify-center rounded-xl border bg-aurora-midnight/80 transition-transform duration-300 group-hover:scale-110"
                        style={{
                          borderColor: `${skill.accentColor}55`,
                          color: skill.accentColor,
                        }}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full border border-aurora-violet/25 bg-aurora-midnight/80 px-2.5 py-0.5 font-mono text-[10px] text-aurora-lavender">
                        <CategoryIcon className="h-2.5 w-2.5 text-aurora-teal" />
                        {skill.category}
                      </span>
                    </div>

                    <h3 className="font-display text-base font-semibold text-aurora-white">
                      {skill.name}
                    </h3>
                    <p className="mt-1 text-xs leading-snug text-aurora-lavender">
                      {skill.focus}
                    </p>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
