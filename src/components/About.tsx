import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, GraduationCap, MapPin, Sparkles, User } from 'lucide-react';
import { ProfileData } from '../types/portfolio';

interface AboutProps {
  profile: ProfileData;
}

const getHighlightIcon = (icon: string) => {
  switch (icon) {
    case 'graduation':
      return <GraduationCap className="w-5 h-5 text-purple-300" aria-hidden="true" />;
    case 'book':
      return <BookOpen className="w-5 h-5 text-violet-300" aria-hidden="true" />;
    case 'map':
      return <MapPin className="w-5 h-5 text-fuchsia-300" aria-hidden="true" />;
    case 'sparkles':
    default:
      return <Sparkles className="w-5 h-5 text-purple-300" aria-hidden="true" />;
  }
};

export const About: React.FC<AboutProps> = ({ profile }) => {
  return (
    <section id="about" className="py-20 sm:py-24 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
        >
          <div className="flex items-center gap-2.5 text-purple-300 text-sm font-medium mb-2">
            <User className="w-4 h-4" aria-hidden="true" />
            <span>Introduction</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold heading-gradient">
            {profile.aboutHeading}
          </h2>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left column: Introduction card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="lg:col-span-7 min-w-0 card-surface p-6 sm:p-8 hover:border-purple-500/30 transition-colors duration-300"
          >
            <div className="space-y-4 text-zinc-300 text-base sm:text-[17px] leading-relaxed">
              {profile.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </motion.div>

          {/* Right column: Clean student snapshot cards */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="lg:col-span-5 min-w-0 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4"
          >
            {profile.aboutHighlights.map((item) => (
              <div
                key={item.label}
                className="card-surface p-5 flex items-start gap-4 hover:border-purple-500/35 hover:bg-[#17171F] transition-all duration-200"
              >
                <div className="p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/20 shrink-0">
                  {getHighlightIcon(item.icon)}
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-zinc-400 font-medium">
                    {item.label}
                  </p>
                  <p className="mt-1 text-sm sm:text-base font-semibold text-white">
                    {item.value}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
