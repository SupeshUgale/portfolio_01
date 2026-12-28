import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Info,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon, XIcon } from './BrandIcons';
import SectionHeader from './SectionHeader';
import { PROFILE } from '../data/profile';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', text: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);

  const hasEndpoint = Boolean(PROFILE.contact.endpoint);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim() || !emailRegex.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      nextErrors.subject = 'Please provide a brief subject (at least 3 characters).';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please write a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
    if (status.type !== 'idle') {
      setStatus({ type: 'idle', text: '' });
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(`[Portfolio] ${form.subject.trim()}`);
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    );
    return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard API unavailable; mailto link remains available
    }
  };

  const handleCopyDraft = async () => {
    const formatted = `To: ${PROFILE.email}\nFrom: ${form.name.trim()} (${form.email.trim()})\nSubject: ${form.subject.trim()}\n\n${form.message.trim()}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopiedDraft(true);
      window.setTimeout(() => setCopiedDraft(false), 2200);
    } catch {
      // Ignore if clipboard blocked
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        type: 'error',
        text: 'Please fix the highlighted fields before continuing.',
      });
      return;
    }

    if (!hasEndpoint) {
      setStatus({
        type: 'draft',
        text: 'Message validated! No external email backend is connected yet — use the options below to send via your email app or copy the formatted message.',
      });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: 'idle', text: '' });

    try {
      const response = await fetch(PROFILE.contact.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      setStatus({
        type: 'success',
        text: 'Your message was delivered successfully. Thank you for reaching out!',
      });
      setForm(INITIAL_FORM);
    } catch {
      setStatus({
        type: 'error',
        text: 'Could not reach the message service right now. You can still email directly using the mail link.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative z-10 px-4 py-20 sm:px-6 lg:py-28">
      {/* Aurora background orbital accents */}
      <div
        className="aurora-blob-violet pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl opacity-60"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-aurora-violet/15"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-aurora-teal/20"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Get In Touch"
          title="Let's Build"
          highlight="Something Great"
          description={PROFILE.contact.availabilityNote}
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Column: Direct Contact Cards & Socials */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="space-y-5 lg:col-span-5"
          >
            <div className="glass-panel rounded-3xl p-6 sm:p-7">
              <h3 className="font-display text-xl font-bold text-aurora-white">
                Direct Contact
              </h3>
              <p className="mt-1.5 text-sm text-aurora-lavender">
                Reach out directly via email, phone, or GitHub.
              </p>

              <div className="mt-6 space-y-4">
                {/* Email */}
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-aurora-violet/25 bg-aurora-midnight/75 p-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-aurora-teal/35 bg-aurora-teal/15 text-aurora-teal">
                      <Mail className="h-4.5 w-4.5" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] tracking-wider text-aurora-lavender uppercase">
                        Email
                      </p>
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="block truncate text-sm font-medium text-aurora-white hover:text-aurora-teal"
                      >
                        {PROFILE.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-aurora-violet/30 text-aurora-lavender transition hover:border-aurora-teal hover:text-aurora-teal"
                  >
                    {copiedEmail ? (
                      <Check className="h-4 w-4 text-aurora-teal" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>

                {/* Phone */}
                <a
                  href={`tel:${PROFILE.phone}`}
                  className="flex items-center gap-3 rounded-2xl border border-aurora-violet/25 bg-aurora-midnight/75 p-4 transition hover:border-aurora-blue/50"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-aurora-blue/35 bg-aurora-blue/15 text-aurora-blue">
                    <Phone className="h-4.5 w-4.5" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] tracking-wider text-aurora-lavender uppercase">
                      Phone
                    </p>
                    <p className="text-sm font-medium text-aurora-white">{PROFILE.phone}</p>
                  </div>
                </a>

                {/* GitHub */}
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-2xl border border-aurora-violet/25 bg-aurora-midnight/75 p-4 transition hover:border-aurora-violet/60"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-aurora-violet/35 bg-aurora-violet/15 text-aurora-violet">
                    <GitHubIcon className="h-4.5 w-4.5" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] tracking-wider text-aurora-lavender uppercase">
                      GitHub Profile
                    </p>
                    <p className="text-sm font-medium text-aurora-white">
                      @{PROFILE.githubUsername}
                    </p>
                  </div>
                </a>

                {/* Location */}
                <div className="flex items-center gap-3 rounded-2xl border border-aurora-violet/25 bg-aurora-midnight/75 p-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-aurora-teal/35 bg-aurora-teal/15 text-aurora-teal">
                    <MapPin className="h-4.5 w-4.5" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] tracking-wider text-aurora-lavender uppercase">
                      Location
                    </p>
                    <p className="text-sm font-medium text-aurora-white">{PROFILE.location}</p>
                  </div>
                </div>
              </div>

              {/* Social Media Icons */}
              <div className="mt-6 border-t border-aurora-violet/20 pt-5">
                <p className="mb-3 font-mono text-[11px] tracking-wider text-aurora-lavender uppercase">
                  Connect
                </p>
                <div className="flex items-center gap-3">
                  <a
                    href={PROFILE.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub profile"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-aurora-violet/30 bg-aurora-midnight/80 text-aurora-lavender transition hover:-translate-y-0.5 hover:border-aurora-teal hover:text-aurora-teal"
                  >
                    <GitHubIcon className="h-4.5 w-4.5" />
                  </a>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    aria-label="Send Email"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-aurora-violet/30 bg-aurora-midnight/80 text-aurora-lavender transition hover:-translate-y-0.5 hover:border-aurora-teal hover:text-aurora-teal"
                  >
                    <Mail className="h-4.5 w-4.5" />
                  </a>
                  <a
                    href={`tel:${PROFILE.phone}`}
                    aria-label="Call Phone"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-aurora-violet/30 bg-aurora-midnight/80 text-aurora-lavender transition hover:-translate-y-0.5 hover:border-aurora-teal hover:text-aurora-teal"
                  >
                    <Phone className="h-4.5 w-4.5" />
                  </a>
                  {PROFILE.socials.linkedin && (
                    <a
                      href={PROFILE.socials.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn profile"
                      className="flex h-10 w-10 items-center justify-center rounded-xl border border-aurora-violet/30 bg-aurora-midnight/80 text-aurora-lavender transition hover:-translate-y-0.5 hover:border-aurora-teal hover:text-aurora-teal"
                    >
                      <LinkedInIcon className="h-4.5 w-4.5" />
                    </a>
                  )}
                  {PROFILE.socials.twitter && (
                    <a
                      href={PROFILE.socials.twitter}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Twitter profile"
                      className="flex h-10 w-10 items-center justify-center rounded-xl border border-aurora-violet/30 bg-aurora-midnight/80 text-aurora-lavender transition hover:-translate-y-0.5 hover:border-aurora-teal hover:text-aurora-teal"
                    >
                      <XIcon className="h-4.5 w-4.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Validated Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="glass-panel rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            {!hasEndpoint && (
              <div className="mb-5 flex items-start gap-2.5 rounded-2xl border border-aurora-teal/30 bg-aurora-teal/10 p-3.5 text-xs text-aurora-lavender">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-aurora-teal" />
                <p>
                  This form validates your message and prepares an email draft via your mail app (configure{' '}
                  <code className="text-aurora-white">PROFILE.contact.endpoint</code> in{' '}
                  <code className="text-aurora-white">src/data/profile.js</code> to connect an API backend).
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-1.5 block text-xs font-medium text-aurora-lavender">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={handleChange('name')}
                    placeholder="Supesh Ugale"
                    aria-invalid={Boolean(errors.name)}
                    className={`w-full rounded-xl border bg-aurora-midnight/80 px-4 py-3 text-sm text-aurora-white placeholder:text-aurora-lavender/45 outline-none transition focus:border-aurora-teal focus:ring-2 focus:ring-aurora-teal/25 ${
                      errors.name ? 'border-rose-400/75' : 'border-aurora-violet/25'
                    }`}
                  />
                  {errors.name && <p className="mt-1 text-xs text-rose-300">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block text-xs font-medium text-aurora-lavender">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={handleChange('email')}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className={`w-full rounded-xl border bg-aurora-midnight/80 px-4 py-3 text-sm text-aurora-white placeholder:text-aurora-lavender/45 outline-none transition focus:border-aurora-teal focus:ring-2 focus:ring-aurora-teal/25 ${
                      errors.email ? 'border-rose-400/75' : 'border-aurora-violet/25'
                    }`}
                  />
                  {errors.email && <p className="mt-1 text-xs text-rose-300">{errors.email}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="mb-1.5 block text-xs font-medium text-aurora-lavender">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange('subject')}
                  placeholder="Internship inquiry or project collaboration"
                  aria-invalid={Boolean(errors.subject)}
                  className={`w-full rounded-xl border bg-aurora-midnight/80 px-4 py-3 text-sm text-aurora-white placeholder:text-aurora-lavender/45 outline-none transition focus:border-aurora-teal focus:ring-2 focus:ring-aurora-teal/25 ${
                    errors.subject ? 'border-rose-400/75' : 'border-aurora-violet/25'
                  }`}
                />
                {errors.subject && <p className="mt-1 text-xs text-rose-300">{errors.subject}</p>}
              </div>

              <div>
                <label htmlFor="contact-message" className="mb-1.5 block text-xs font-medium text-aurora-lavender">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange('message')}
                  placeholder="Tell me about your project, role, or idea..."
                  aria-invalid={Boolean(errors.message)}
                  className={`w-full resize-none rounded-xl border bg-aurora-midnight/80 px-4 py-3 text-sm text-aurora-white placeholder:text-aurora-lavender/45 outline-none transition focus:border-aurora-teal focus:ring-2 focus:ring-aurora-teal/25 ${
                    errors.message ? 'border-rose-400/75' : 'border-aurora-violet/25'
                  }`}
                />
                {errors.message && <p className="mt-1 text-xs text-rose-300">{errors.message}</p>}
              </div>

              {/* Status Banners */}
              {status.type === 'error' && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border border-rose-400/45 bg-rose-500/10 p-3.5 text-xs text-rose-200"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" />
                  <span>{status.text}</span>
                </div>
              )}

              {status.type === 'success' && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-xl border border-aurora-teal/45 bg-aurora-teal/15 p-3.5 text-xs text-aurora-white"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-aurora-teal" />
                  <span>{status.text}</span>
                </div>
              )}

              {status.type === 'draft' && (
                <div
                  role="status"
                  className="space-y-3 rounded-2xl border border-aurora-teal/40 bg-aurora-teal/10 p-4 text-xs text-aurora-white"
                >
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-aurora-teal" />
                    <span>{status.text}</span>
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    <a
                      href={buildMailtoHref()}
                      className="bg-aurora-secondary inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold text-aurora-midnight transition hover:brightness-110"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      Open Email Client
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyDraft}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-aurora-violet/35 bg-aurora-midnight/80 px-3.5 py-2 text-xs font-semibold text-aurora-white transition hover:border-aurora-teal"
                    >
                      {copiedDraft ? (
                        <Check className="h-3.5 w-3.5 text-aurora-teal" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      {copiedDraft ? 'Copied Draft' : 'Copy Formatted Message'}
                    </button>
                  </div>
                </div>
              )}

              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: 1.015 }}
                whileTap={{ scale: 0.985 }}
                className="bg-aurora-primary inline-flex w-full items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-semibold text-aurora-midnight shadow-[0_12px_35px_-8px_rgba(167,139,250,0.55)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
