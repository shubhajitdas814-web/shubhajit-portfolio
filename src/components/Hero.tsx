import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ChevronDown,
  Code2,
  Github,
  Mail,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { ProfileData, SocialLinks } from '../types/portfolio';
import { scrollToSection } from '../utils/scroll';

interface HeroProps {
  profile: ProfileData;
  social: SocialLinks;
}

export const Hero: React.FC<HeroProps> = ({ profile, social }) => {
  const [imgError, setImgError] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const textContainer = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.08,
        delayChildren: shouldReduceMotion ? 0 : 0.04,
      },
    },
  };

  const textItem = {
    hidden: shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0.85, y: 14 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.45, ease: 'easeOut' },
    },
  };

  return (
    <section
      id="home"
      className="relative min-h-[calc(100vh-1rem)] pt-28 pb-16 sm:pt-32 sm:pb-20 flex flex-col justify-center overflow-hidden"
    >
      {/* Subtle purple radial backdrop */}
      <motion.div
        aria-hidden="true"
        animate={
          shouldReduceMotion
            ? undefined
            : { scale: [1, 1.06, 1], opacity: [0.7, 0.95, 0.7] }
        }
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[42rem] h-[26rem] rounded-full bg-purple-600/15 blur-[130px]"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 w-full my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left column: animated hero text content */}
          <motion.div
            variants={textContainer}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 min-w-0 text-left"
          >
            <motion.div
              variants={textItem}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/25 text-purple-200 text-xs sm:text-sm font-medium mb-6"
            >
              <Sparkles className="w-3.5 h-3.5 text-fuchsia-400" aria-hidden="true" />
              <span>{profile.tagline}</span>
              <span
                aria-hidden="true"
                className="w-1.5 h-1.5 rounded-full bg-fuchsia-400 animate-pulse"
              />
            </motion.div>

            <motion.h1
              variants={textItem}
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.12]"
            >
              Hi, I&apos;m{' '}
              <span className="bg-gradient-to-r from-purple-200 via-violet-300 to-fuchsia-400 bg-clip-text text-transparent animate-gradient-flow">
                {profile.fullName}
              </span>
            </motion.h1>

            <motion.p
              variants={textItem}
              className="mt-4 text-base sm:text-lg lg:text-xl font-medium text-purple-200/90"
            >
              {profile.title}
            </motion.p>

            <motion.p
              variants={textItem}
              className="mt-5 text-zinc-400 text-base sm:text-lg leading-relaxed max-w-2xl"
            >
              {profile.heroIntro}
            </motion.p>

            {/* Interactive hero action buttons */}
            <motion.div
              variants={textItem}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <motion.a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('projects');
                }}
                whileHover={shouldReduceMotion ? undefined : { y: -2, scale: 1.02 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                className="group btn-gradient inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm sm:text-base font-semibold text-white shadow-lg shadow-purple-900/30 transition-shadow duration-200 hover:shadow-purple-700/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
              >
                <span>View My Projects</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </motion.a>

              <motion.a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('contact');
                }}
                whileHover={shouldReduceMotion ? undefined : { y: -2, scale: 1.02 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm sm:text-base font-medium text-white bg-[#15151C] border border-white/15 hover:border-purple-400/50 hover:bg-[#1B1B24] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
              >
                <Mail className="w-4 h-4 text-purple-300" aria-hidden="true" />
                <span>Contact Me</span>
              </motion.a>

              <motion.a
                href={social.github}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={shouldReduceMotion ? undefined : { y: -2, scale: 1.02 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm sm:text-base font-medium text-zinc-200 bg-transparent border border-white/10 hover:border-purple-400/40 hover:text-white hover:bg-white/5 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
              >
                <Github className="w-4 h-4 text-purple-300" aria-hidden="true" />
                <span>GitHub Profile</span>
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Right column: 3D illustrated developer avatar + floating decorative elements */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="lg:col-span-5 min-w-0 flex justify-center lg:justify-end"
          >
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96 flex items-center justify-center">
              {/* Soft purple ambient aura */}
              <motion.div
                aria-hidden="true"
                animate={
                  shouldReduceMotion
                    ? undefined
                    : { scale: [1, 1.07, 1], opacity: [0.65, 0.9, 0.65] }
                }
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute inset-4 rounded-full bg-gradient-to-tr from-violet-600/25 via-purple-500/20 to-fuchsia-500/25 blur-2xl"
              />

              {/* Subtle floating decorative dots */}
              <motion.span
                aria-hidden="true"
                animate={shouldReduceMotion ? undefined : { y: [0, -8, 0], opacity: [0.4, 0.85, 0.4] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
                className="hidden sm:block absolute -top-2 right-12 w-2 h-2 rounded-full bg-purple-400/70"
              />
              <motion.span
                aria-hidden="true"
                animate={shouldReduceMotion ? undefined : { y: [0, 7, 0], opacity: [0.35, 0.8, 0.35] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="hidden sm:block absolute bottom-4 left-8 w-1.5 h-1.5 rounded-full bg-fuchsia-400/70"
              />

              {/* Avatar container */}
              <motion.div
                whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                className="relative w-full h-full rounded-3xl p-[1.5px] bg-gradient-to-br from-purple-400/45 via-violet-500/25 to-fuchsia-500/40 shadow-2xl shadow-purple-950/40"
              >
                <div className="w-full h-full rounded-[22px] bg-[#111116] overflow-hidden flex items-center justify-center relative">
                  {!imgError ? (
                    <img
                      src={profile.avatarPath}
                      alt={profile.avatarAlt}
                      onError={() => setImgError(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <svg
                      viewBox="0 0 240 240"
                      className="w-4/5 h-4/5"
                      role="img"
                      aria-label={profile.avatarAlt}
                    >
                      <defs>
                        <linearGradient id="avatarGrad" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stopColor="#8B5CF6" />
                          <stop offset="100%" stopColor="#D946EF" />
                        </linearGradient>
                      </defs>
                      <circle
                        cx="120"
                        cy="86"
                        r="36"
                        fill="#2A2438"
                        stroke="url(#avatarGrad)"
                        strokeWidth="2.5"
                      />
                      <path
                        d="M62 194C62 158 88 136 120 136C152 136 178 158 178 194"
                        fill="#1D1A29"
                        stroke="url(#avatarGrad)"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                      <rect
                        x="76"
                        y="152"
                        width="88"
                        height="50"
                        rx="8"
                        fill="#13121B"
                        stroke="#A855F7"
                        strokeWidth="2"
                      />
                      <circle cx="120" cy="177" r="6" fill="url(#avatarGrad)" />
                    </svg>
                  )}

                  {/* Subtle bottom gradient vignette */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0C0C0C]/70 to-transparent"
                  />
                </div>
              </motion.div>

              {/* Floating tech badge 1 */}
              <motion.div
                animate={shouldReduceMotion ? undefined : { y: [0, -7, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl bg-[#15151E]/95 border border-purple-500/30 shadow-lg shadow-black/50 backdrop-blur-md absolute -left-4 top-8"
              >
                <Code2 className="w-4 h-4 text-purple-300" aria-hidden="true" />
                <span className="text-xs font-mono text-zinc-200">B.Tech · 2nd Yr</span>
              </motion.div>

              {/* Floating tech badge 2 */}
              <motion.div
                animate={shouldReduceMotion ? undefined : { y: [0, 7, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
                className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl bg-[#15151E]/95 border border-fuchsia-500/30 shadow-lg shadow-black/50 backdrop-blur-md absolute -right-3 bottom-10"
              >
                <Terminal className="w-4 h-4 text-fuchsia-300" aria-hidden="true" />
                <span className="text-xs font-mono text-zinc-200">AI &amp; Code</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Professional animated scroll indicator */}
      <div className="relative z-10 mt-10 sm:mt-12 flex justify-center">
        <a
          href="#about"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('about');
          }}
          aria-label="Scroll down to About section"
          className="group inline-flex flex-col items-center gap-2 text-xs font-medium text-zinc-400 hover:text-purple-200 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 rounded-lg px-3 py-1"
        >
          <span className="tracking-wider uppercase text-[11px]">Scroll to explore</span>
          <span className="w-6 h-9 rounded-full border border-white/20 group-hover:border-purple-400/60 flex justify-center pt-1.5 transition-colors">
            <motion.span
              animate={shouldReduceMotion ? undefined : { y: [0, 10, 0], opacity: [1, 0.35, 1] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="w-1 h-2 rounded-full bg-purple-400"
            />
          </span>
          <motion.span
            animate={shouldReduceMotion ? undefined : { y: [0, 3, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ChevronDown className="w-3.5 h-3.5 text-purple-300/70" aria-hidden="true" />
          </motion.span>
        </a>
      </div>
    </section>
  );
};
