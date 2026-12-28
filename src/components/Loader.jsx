import { AnimatePresence, motion } from 'framer-motion';
import { PROFILE } from '../data/profile';

export default function Loader({ isVisible }) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="portfolio-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: 'easeInOut' } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-aurora-midnight/98 px-6 backdrop-blur-xl"
          role="status"
          aria-live="polite"
          aria-label="Loading 3D developer portfolio"
        >
          {/* Aurora glow behind loader */}
          <div className="aurora-blob-violet pointer-events-none absolute h-72 w-72 rounded-full blur-3xl" />
          <div className="aurora-blob-teal pointer-events-none absolute h-56 w-56 translate-x-10 translate-y-8 rounded-full blur-3xl" />

          <div className="relative flex items-center justify-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
              className="h-24 w-24 rounded-full border-2 border-transparent border-t-aurora-violet border-r-aurora-blue"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
              className="absolute h-16 w-16 rounded-full border-2 border-transparent border-b-aurora-teal border-l-aurora-lavender"
            />
            <span className="font-mono text-sm font-semibold tracking-wider text-aurora-teal">
              {PROFILE.initials}
            </span>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="mt-6 text-center"
          >
            <p className="font-display text-base font-semibold tracking-wide text-aurora-white">
              {PROFILE.name}
            </p>
            <p className="mt-1 font-mono text-xs text-aurora-lavender">
              Initializing Aurora 3D Experience...
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
