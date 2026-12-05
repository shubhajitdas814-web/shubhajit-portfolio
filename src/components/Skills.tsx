import React from 'react';
import { motion } from 'framer-motion';
import { Layers } from 'lucide-react';
import { SkillCategory } from '../types/portfolio';
import { TechIcon } from './TechIcon';

interface SkillsProps {
  heading: string;
  subtitle: string;
  categories: SkillCategory[];
}

export const Skills: React.FC<SkillsProps> = ({ heading, subtitle, categories }) => {
  return (
    <section id="skills" className="scroll-mt-16 py-20 sm:py-24 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
        >
          <div className="flex items-center gap-2.5 text-purple-300 text-sm font-medium mb-2">
            <Layers className="w-4 h-4" aria-hidden="true" />
            <span>Technical Foundation</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold heading-gradient">
            {heading}
          </h2>
          <p className="mt-3 text-zinc-400 text-base max-w-2xl">{subtitle}</p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {categories.map((group, groupIndex) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: groupIndex * 0.08 }}
              whileHover={{ y: -3 }}
              className="card-surface card-interactive p-6 flex flex-col"
            >
              <div className="pb-4 border-b border-white/10">
                <h3 className="font-display text-lg font-semibold text-white">
                  {group.category}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-zinc-400">
                  {group.description}
                </p>
              </div>

              <div className="mt-5 space-y-3">
                {group.items.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.35,
                      delay: groupIndex * 0.08 + skillIndex * 0.06,
                    }}
                    whileHover={{ x: 4 }}
                    className="group flex items-center gap-3.5 p-3.5 rounded-xl bg-[#0F0F14] border border-white/10 hover:border-purple-500/45 hover:bg-[#171722] transition-colors duration-200"
                  >
                    <motion.div
                      whileHover={{ rotate: 8, scale: 1.12 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 16 }}
                      className="w-10 h-10 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center shrink-0 transition-all duration-200 group-hover:scale-110 group-hover:rotate-6 group-hover:border-purple-400/50 group-hover:bg-purple-500/20"
                    >
                      <TechIcon iconKey={skill.iconKey} className="w-6 h-6" />
                    </motion.div>
                    <div className="min-w-0">
                      <p className="font-semibold text-white text-sm sm:text-base group-hover:text-purple-100 transition-colors">
                        {skill.name}
                      </p>
                      <p className="text-xs text-zinc-400 truncate">{skill.note}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
