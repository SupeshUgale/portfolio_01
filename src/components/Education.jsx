import { motion } from 'framer-motion';
import { Briefcase, Calendar, Compass, GraduationCap, MapPin } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { EDUCATION_TIMELINE, EXPERIENCE_TIMELINE } from '../data/education';
import { PROFILE } from '../data/profile';

function TimelineCard({ item, icon: Icon, variant = 'teal', index }) {
  const isViolet = variant === 'violet';
  const nodeClass = isViolet
    ? 'border-aurora-violet/70 bg-aurora-violet/20 text-aurora-violet shadow-[0_0_20px_rgba(167,139,250,0.4)]'
    : 'border-aurora-teal/70 bg-aurora-teal/20 text-aurora-teal shadow-[0_0_20px_rgba(94,234,212,0.4)]';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ delay: index * 0.08, duration: 0.5 }}
      className="relative pl-10"
    >
      {/* Glowing Timeline Node */}
      <span
        className={`absolute top-1.5 left-0 flex h-7 w-7 items-center justify-center rounded-full border ${nodeClass}`}
      >
        <Icon className="h-3.5 w-3.5" />
      </span>

      <div className="glass-panel glass-panel-hover rounded-2xl p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-aurora-teal">
            <Calendar className="h-3.5 w-3.5" />
            {item.period}
          </span>
          <span
            className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] tracking-wide uppercase ${
              item.isOpenOpportunity
                ? 'border-aurora-violet/45 bg-aurora-violet/15 text-aurora-white'
                : 'border-aurora-teal/35 bg-aurora-teal/15 text-aurora-teal'
            }`}
          >
            {item.badge}
          </span>
        </div>

        <h3 className="font-display mt-3 text-lg font-bold text-aurora-white sm:text-xl">
          {item.title}
        </h3>
        <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-aurora-lavender">
          <MapPin className="h-3.5 w-3.5 text-aurora-blue" />
          <span>{item.institution || item.organization}</span>
        </p>

        <p className="mt-3 text-sm leading-relaxed text-aurora-lavender">{item.description}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {item.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-lg border border-aurora-violet/25 bg-aurora-midnight/75 px-2.5 py-1 font-mono text-[11px] text-aurora-lavender"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Education() {
  return (
    <section id="education" className="relative z-10 px-4 py-20 sm:px-6 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Background & Journey"
          title="Education &"
          highlight="Experience"
          description="Verified academic progression and project-driven development experience, with internships and freelance collaborations open."
        />

        <div className="grid gap-10 lg:grid-cols-2">
          {/* Education Column */}
          <div>
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-aurora-teal/40 bg-aurora-teal/15 text-aurora-teal">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-aurora-white">Education</h3>
                <p className="text-xs text-aurora-lavender">{PROFILE.location}</p>
              </div>
            </div>

            <div className="relative space-y-6 before:absolute before:top-3 before:bottom-3 before:left-[13px] before:w-0.5 before:bg-gradient-to-b before:from-aurora-teal before:via-aurora-blue before:to-aurora-violet/20">
              {EDUCATION_TIMELINE.map((item, index) => (
                <TimelineCard
                  key={item.id}
                  item={item}
                  icon={GraduationCap}
                  variant="teal"
                  index={index}
                />
              ))}
            </div>
          </div>

          {/* Development Experience & Internships Column */}
          <div>
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-aurora-violet/40 bg-aurora-violet/15 text-aurora-violet">
                <Briefcase className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-aurora-white">
                  Development Experience &amp; Internships
                </h3>
                <p className="text-xs text-aurora-lavender">
                  Verified project builds &amp; current availability
                </p>
              </div>
            </div>

            <div className="relative space-y-6 before:absolute before:top-3 before:bottom-3 before:left-[13px] before:w-0.5 before:bg-gradient-to-b before:from-aurora-violet before:via-aurora-blue before:to-aurora-teal/20">
              {EXPERIENCE_TIMELINE.map((item, index) => (
                <TimelineCard
                  key={item.id}
                  item={item}
                  icon={item.isOpenOpportunity ? Compass : Briefcase}
                  variant="violet"
                  index={index}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
