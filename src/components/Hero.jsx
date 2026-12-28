import { Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Mail, MapPin, Sparkles } from 'lucide-react';
import { GitHubIcon } from './BrandIcons';
import { PROFILE } from '../data/profile';
import { usePrefersReducedMotion } from '../hooks/useMediaQuery';

const HeroScene = lazy(() => import('./3d/HeroScene'));

export default function Hero({ onOpenResume, onSceneReady }) {
  const reducedMotion = usePrefersReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: reducedMotion ? 0 : 0.1,
        delayChildren: reducedMotion ? 0 : 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: reducedMotion ? 0 : 22 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const scrollToSection = (sectionId) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleResumeClick = () => {
    if (PROFILE.resume.downloadUrl) {
      const link = document.createElement('a');
      link.href = PROFILE.resume.downloadUrl;
      link.download = PROFILE.resume.fileName || 'resume.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return;
    }
    onOpenResume?.();
  };

  return (
    <section
      id="home"
      className="relative z-10 flex min-h-screen items-center px-4 pt-28 pb-16 sm:px-6 lg:pt-28 lg:pb-16"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-12 lg:gap-8">
        {/* Left Column: Identity, Roles, Headline, Tagline & CTAs */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="order-1 lg:col-span-6"
        >
          <motion.div
            variants={itemVariants}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-aurora-violet/35 bg-aurora-violet/10 px-4 py-1.5 backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5 text-aurora-teal" />
            <span className="font-mono text-xs font-medium tracking-wide text-aurora-lavender">
              {PROFILE.hero.badge}
            </span>
          </motion.div>

          <motion.p
            variants={itemVariants}
            className="font-display text-lg font-semibold text-aurora-teal sm:text-xl"
          >
            {PROFILE.hero.greeting}
          </motion.p>

          <motion.p
            variants={itemVariants}
            className="font-display mt-1 text-base font-medium text-aurora-violet sm:text-lg"
          >
            {PROFILE.hero.roleTitle}
          </motion.p>

          <motion.h1
            variants={itemVariants}
            className="font-display mt-2.5 text-4xl font-bold leading-[1.08] tracking-tight text-aurora-white sm:text-5xl lg:text-[3.35rem]"
          >
            Building Modern Web Experiences with{' '}
            <span className="text-gradient-aurora">Code &amp; Creativity.</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mt-5 max-w-xl text-base leading-relaxed text-aurora-lavender sm:text-lg"
          >
            {PROFILE.hero.tagline}
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            variants={itemVariants}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <motion.button
              type="button"
              whileHover={reducedMotion ? undefined : { scale: 1.03, y: -2 }}
              whileTap={reducedMotion ? undefined : { scale: 0.98 }}
              onClick={() => scrollToSection('projects')}
              className="bg-aurora-primary group inline-flex items-center gap-2.5 rounded-2xl px-6 py-3.5 text-sm font-semibold text-aurora-midnight shadow-[0_12px_35px_-8px_rgba(167,139,250,0.55)] transition hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-aurora-teal/60"
            >
              <span>{PROFILE.hero.primaryCta}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </motion.button>

            <motion.button
              type="button"
              whileHover={reducedMotion ? undefined : { scale: 1.03, y: -2 }}
              whileTap={reducedMotion ? undefined : { scale: 0.98 }}
              onClick={handleResumeClick}
              className="glass-panel inline-flex items-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-semibold text-aurora-white transition hover:border-aurora-teal/55 hover:text-aurora-teal focus:outline-none focus:ring-2 focus:ring-aurora-violet/50"
            >
              <Download className="h-4 w-4 text-aurora-teal" />
              <span>{PROFILE.hero.resumeCta}</span>
            </motion.button>

            <motion.button
              type="button"
              whileHover={reducedMotion ? undefined : { scale: 1.03, y: -2 }}
              whileTap={reducedMotion ? undefined : { scale: 0.98 }}
              onClick={() => scrollToSection('contact')}
              className="inline-flex items-center gap-2 rounded-2xl border border-aurora-teal/40 bg-aurora-teal/10 px-5 py-3.5 text-sm font-semibold text-aurora-white transition hover:border-aurora-teal hover:bg-aurora-teal/20 focus:outline-none focus:ring-2 focus:ring-aurora-teal/50"
            >
              <Mail className="h-4 w-4 text-aurora-teal" />
              <span>{PROFILE.hero.secondaryCta}</span>
            </motion.button>
          </motion.div>

          {/* Verified Meta Chips */}
          <motion.div
            variants={itemVariants}
            className="mt-8 flex flex-wrap items-center gap-3 text-xs text-aurora-lavender"
          >
            <span className="inline-flex items-center gap-1.5 rounded-xl border border-aurora-violet/25 bg-aurora-midnight/75 px-3 py-1.5">
              <MapPin className="h-3.5 w-3.5 text-aurora-teal" />
              {PROFILE.location}
            </span>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-aurora-violet/25 bg-aurora-midnight/75 px-3 py-1.5 transition hover:border-aurora-teal/50 hover:text-aurora-white"
            >
              <GitHubIcon className="h-3.5 w-3.5 text-aurora-violet" />
              github.com/{PROFILE.githubUsername}
            </a>
          </motion.div>
        </motion.div>

        {/* Right Column: Interactive 360° 3D Aurora Core */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="order-2 lg:col-span-6"
        >
          <Suspense
            fallback={
              <div className="glass-panel flex h-[380px] w-full items-center justify-center rounded-3xl sm:h-[460px] lg:h-[550px]">
                <div className="text-center">
                  <div className="mx-auto h-12 w-12 animate-spin rounded-full border-2 border-aurora-violet/25 border-t-aurora-teal" />
                  <p className="mt-3 font-mono text-xs text-aurora-lavender">
                    Loading 3D Core...
                  </p>
                </div>
              </div>
            }
          >
            <HeroScene onReady={onSceneReady} />
          </Suspense>
        </motion.div>
      </div>
    </section>
  );
}
