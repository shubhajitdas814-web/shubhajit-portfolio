import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * Subtle animated purple/violet/magenta gradient ambient layer.
 * Uses GPU-composited transforms and low opacity so the #0C0C0C base remains dominant.
 */
export const AmbientBackground: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Top-left drifting violet aura */}
      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : {
                x: [0, 36, -18, 0],
                y: [0, 24, -14, 0],
                scale: [1, 1.07, 0.96, 1],
              }
        }
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -top-36 -left-24 w-[34rem] h-[34rem] rounded-full bg-violet-600/12 blur-[130px]"
      />

      {/* Mid-right drifting purple/magenta aura */}
      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : {
                x: [0, -32, 20, 0],
                y: [0, -28, 18, 0],
                scale: [1, 0.95, 1.08, 1],
              }
        }
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1.5,
        }}
        className="absolute top-1/3 -right-32 w-[30rem] h-[30rem] rounded-full bg-fuchsia-600/10 blur-[140px]"
      />

      {/* Bottom subtle purple glow */}
      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : {
                x: [0, 22, -22, 0],
                y: [0, -16, 12, 0],
              }
        }
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 3,
        }}
        className="absolute -bottom-40 left-1/3 w-[32rem] h-[26rem] rounded-full bg-purple-700/10 blur-[130px]"
      />
    </div>
  );
};
