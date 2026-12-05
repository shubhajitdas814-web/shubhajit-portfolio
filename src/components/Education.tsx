import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, GraduationCap, MapPin } from 'lucide-react';
import { EducationItem } from '../types/portfolio';

interface EducationProps {
  heading: string;
  items: EducationItem[];
}

export const Education: React.FC<EducationProps> = ({ heading, items }) => {
  return (
    <section id="education" className="scroll-mt-16 py-20 sm:py-24 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
        >
          <div className="flex items-center gap-2.5 text-purple-300 text-sm font-medium mb-2">
            <GraduationCap className="w-4 h-4" aria-hidden="true" />
            <span>Academic Background</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold heading-gradient">
            {heading}
          </h2>
        </motion.div>

        <div className="mt-10 relative pl-6 sm:pl-8 border-l border-purple-500/30 space-y-6">
          {items.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              whileHover={{ y: -3 }}
              className="relative card-surface card-interactive p-6 sm:p-8"
            >
              {/* Timeline marker */}
              <span
                aria-hidden="true"
                className="absolute -left-[31px] sm:-left-[39px] top-8 w-3.5 h-3.5 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 ring-4 ring-[#0C0C0C]"
              />

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                    {item.institution}
                  </h3>
                  <p className="mt-1 text-base sm:text-lg text-purple-200 font-medium">
                    {item.degree}
                  </p>
                </div>

                <span className="self-start inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold bg-purple-500/15 text-purple-200 border border-purple-500/30">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-300 animate-pulse" aria-hidden="true" />
                  {item.status}
                </span>
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-5 border-t border-white/10">
                <div className="flex items-center gap-2.5 text-sm text-zinc-300">
                  <GraduationCap className="w-4 h-4 text-purple-400 shrink-0" aria-hidden="true" />
                  <span>
                    <span className="text-zinc-400">Current Year:</span>{' '}
                    <strong className="font-semibold text-white">{item.currentYear}</strong>
                  </span>
                </div>

                <div className="flex items-center gap-2.5 text-sm text-zinc-300">
                  <Calendar className="w-4 h-4 text-purple-400 shrink-0" aria-hidden="true" />
                  <span>
                    <span className="text-zinc-400">Expected Graduation:</span>{' '}
                    <strong className="font-semibold text-white">{item.expectedGraduation}</strong>
                  </span>
                </div>

                <div className="flex items-center gap-2.5 text-sm text-zinc-300">
                  <MapPin className="w-4 h-4 text-purple-400 shrink-0" aria-hidden="true" />
                  <span>{item.location}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
