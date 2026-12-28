import { motion } from 'framer-motion';

export default function SectionHeader({ eyebrow, title, highlight, description, align = 'center' }) {
  const isCentered = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={isCentered ? 'mx-auto mb-14 max-w-2xl text-center' : 'mb-10 max-w-2xl'}
    >
      <div
        className={`mb-3 inline-flex items-center gap-2 rounded-full border border-aurora-violet/30 bg-aurora-violet/10 px-3.5 py-1 font-mono text-xs tracking-wider text-aurora-teal uppercase ${
          isCentered ? 'justify-center' : ''
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-aurora-teal shadow-[0_0_8px_#5EEAD4]" />
        {eyebrow}
      </div>

      <h2 className="font-display text-3xl font-bold tracking-tight text-aurora-white sm:text-4xl lg:text-[2.65rem]">
        {title}{' '}
        {highlight && <span className="text-gradient-aurora">{highlight}</span>}
      </h2>

      {description && (
        <p className="mt-4 text-base leading-relaxed text-aurora-lavender sm:text-lg">
          {description}
        </p>
      )}
    </motion.div>
  );
}
