import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

interface PageLoaderProps {
  tagline: string;
}

/**
 * Brief, polished intro loader when the portfolio first opens.
 * Automatically skipped when prefers-reduced-motion is enabled.
 */
export const PageLoader: React.FC<PageLoaderProps> = ({ tagline }) => {
  const shouldReduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(() => !shouldReduceMotion);

  useEffect(() => {
    if (shouldReduceMotion) {
      setVisible(false);
      return;
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 700);

    return () => window.clearTimeout(timer);
  }, [shouldReduceMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: 'easeOut' } }}
          className="fixed inset-0 z-[100] bg-[#0C0C0C] flex flex-col items-center justify-center px-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.32, ease: 'easeOut' }}
            className="flex flex-col items-center"
          >
            <div className="w-16 h-16 rounded-2xl p-[1.5px] bg-gradient-to-br from-violet-500 via-purple-500 to-fuchsia-500 shadow-lg shadow-purple-900/40">
              <div className="w-full h-full rounded-[14px] bg-[#111116] flex items-center justify-center">
                <span className="font-display text-2xl font-bold heading-gradient tracking-tight">
                  SD
                </span>
              </div>
            </div>

            <p className="mt-4 text-xs font-mono tracking-[0.2em] uppercase text-purple-200/80">
              {tagline}
            </p>

            <div className="mt-4 w-40 h-1 rounded-full bg-white/10 overflow-hidden">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.62, ease: 'easeInOut' }}
                className="h-full w-full bg-gradient-to-r from-violet-500 via-purple-400 to-fuchsia-500"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
