import { ArrowUp, Code2, Mail, Phone } from 'lucide-react';
import { GitHubIcon } from './BrandIcons';
import { PROFILE } from '../data/profile';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-aurora-violet/20 bg-aurora-midnight/90 backdrop-blur-lg">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 py-10 sm:flex-row sm:px-6">
        <div className="flex flex-col items-center gap-2 text-center sm:items-start sm:text-left">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-aurora-teal/35 bg-aurora-violet/15 text-aurora-teal">
              <Code2 className="h-4 w-4" />
            </span>
            <span className="font-display text-base font-bold text-aurora-white">
              {PROFILE.name}
            </span>
          </div>
          <p className="text-xs text-aurora-lavender">
            {PROFILE.hero.tagline} • {PROFILE.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-aurora-violet/25 bg-aurora-midnight/80 px-3 py-2 text-xs text-aurora-lavender transition hover:border-aurora-teal hover:text-aurora-teal"
          >
            <GitHubIcon className="h-3.5 w-3.5" />
            {PROFILE.githubUsername}
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-1.5 rounded-xl border border-aurora-violet/25 bg-aurora-midnight/80 px-3 py-2 text-xs text-aurora-lavender transition hover:border-aurora-teal hover:text-aurora-teal"
          >
            <Mail className="h-3.5 w-3.5" />
            Email
          </a>
          <a
            href={`tel:${PROFILE.phone}`}
            className="inline-flex items-center gap-1.5 rounded-xl border border-aurora-violet/25 bg-aurora-midnight/80 px-3 py-2 text-xs text-aurora-lavender transition hover:border-aurora-teal hover:text-aurora-teal"
          >
            <Phone className="h-3.5 w-3.5" />
            {PROFILE.phone}
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-aurora-teal/35 bg-aurora-violet/15 text-aurora-teal transition hover:-translate-y-0.5 hover:bg-aurora-teal/20"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="border-t border-aurora-violet/15 py-4 text-center text-xs text-aurora-lavender/75">
        © {new Date().getFullYear()} {PROFILE.name}. Built with React, Three.js &amp; Tailwind CSS.
      </div>
    </footer>
  );
}
