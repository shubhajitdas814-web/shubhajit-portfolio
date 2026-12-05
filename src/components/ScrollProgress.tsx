import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

/**
 * Thin gradient scroll progress indicator pinned to the top edge of the viewport.
 */
export const ScrollProgress: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2.5px] z-[60] origin-left bg-gradient-to-r from-violet-500 via-purple-400 to-fuchsia-500"
    />
  );
};
