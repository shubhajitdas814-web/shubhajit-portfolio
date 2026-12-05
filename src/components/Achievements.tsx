import React from 'react';
import { motion } from 'framer-motion';
import { Award, ExternalLink } from 'lucide-react';
import { AchievementItem } from '../types/portfolio';

interface AchievementsProps {
  heading: string;
  emptyMessage: string;
  items: AchievementItem[];
}

export const Achievements: React.FC<AchievementsProps> = ({
  heading,
  emptyMessage,
  items,
}) => {
  return (
    <section id="achievements" className="scroll-mt-16 py-20 sm:py-24 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
        >
          <div className="flex items-center gap-2.5 text-purple-300 text-sm font-medium mb-2">
            <Award className="w-4 h-4" aria-hidden="true" />
            <span>Milestones</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold heading-gradient">
            {heading}
          </h2>
        </motion.div>

        {items.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            whileHover={{ y: -2 }}
            className="mt-10 card-surface card-interactive p-8 sm:p-10 text-center"
          >
            <motion.div
              whileHover={{ rotate: 10, scale: 1.08 }}
              transition={{ type: 'spring', stiffness: 300, damping: 16 }}
              className="w-12 h-12 mx-auto rounded-2xl bg-purple-500/10 border border-purple-500/25 flex items-center justify-center mb-4"
            >
              <Award className="w-6 h-6 text-purple-300" aria-hidden="true" />
            </motion.div>
            <p className="text-zinc-300 text-base sm:text-lg font-medium">
              {emptyMessage}
            </p>
          </motion.div>
        ) : (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {items.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                whileHover={{ y: -3 }}
                className="card-surface card-interactive p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-lg font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="text-sm text-purple-200 mt-1">{item.issuer}</p>
                  </div>
                  <span className="text-xs font-mono text-zinc-400 shrink-0">
                    {item.date}
                  </span>
                </div>
                {item.description && (
                  <p className="mt-3 text-sm text-zinc-300">{item.description}</p>
                )}
                {item.credentialUrl && (
                  <a
                    href={item.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-purple-300 hover:text-purple-200"
                  >
                    <span>Verify Credential</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
