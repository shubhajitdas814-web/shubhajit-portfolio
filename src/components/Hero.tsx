import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Code2, Github, Mail, Sparkles, Terminal } from 'lucide-react';
import { ProfileData, SocialLinks } from '../types/portfolio';

interface HeroProps {
  profile: ProfileData;
  social: SocialLinks;
}

export const Hero: React.FC<HeroProps> = ({ profile, social }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="home"
      className="relative min-h-[calc(100vh-2rem)] pt-28 pb-16 sm:pt-32 sm:pb-24 flex items-center overflow-hidden"
    >
      {/* Subtle purple radial backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[42rem] h-[26rem] rounded-full bg-purple-600/15 blur-[130px]"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left column: text content */}
          <motion.div
            initial={{ opacity: 1, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="lg:col-span-7 min-w-0 text-left"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/25 text-purple-200 text-xs sm:text-sm font-medium mb-6">
              <Sparkles className="w-3.5 h-3.5 text-fuchsia-400" aria-hidden="true" />
              <span>{profile.tagline}</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.12]">
              Hi, I&apos;m{' '}
              <span className="heading-gradient">{profile.fullName}</span>
            </h1>

            <p className="mt-4 text-base sm:text-lg lg:text-xl font-medium text-purple-200/90">
              {profile.title}
            </p>

            <p className="mt-5 text-zinc-400 text-base sm:text-lg leading-relaxed max-w-2xl">
              {profile.heroIntro}
            </p>

            {/* Hero action buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="btn-gradient inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm sm:text-base font-semibold text-white shadow-lg shadow-purple-900/30 transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
              >
                <span>View My Projects</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm sm:text-base font-medium text-white bg-[#15151C] border border-white/15 hover:border-purple-400/50 hover:bg-[#1B1B24] transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
              >
                <Mail className="w-4 h-4 text-purple-300" aria-hidden="true" />
                <span>Contact Me</span>
              </a>

              <a
                href={social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm sm:text-base font-medium text-zinc-200 bg-transparent border border-white/10 hover:border-purple-400/40 hover:text-white hover:bg-white/5 transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
              >
                <Github className="w-4 h-4 text-purple-300" aria-hidden="true" />
                <span>GitHub Profile</span>
              </a>
            </div>
          </motion.div>

          {/* Right column: 3D illustrated developer avatar */}
          <motion.div
            initial={{ opacity: 1, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="lg:col-span-5 min-w-0 flex justify-center lg:justify-end"
          >
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96 flex items-center justify-center">
              {/* Soft purple ambient aura */}
              <div
                aria-hidden="true"
                className="absolute inset-4 rounded-full bg-gradient-to-tr from-violet-600/25 via-purple-500/20 to-fuchsia-500/25 blur-2xl"
              />

              {/* Avatar container */}
              <div className="relative w-full h-full rounded-3xl p-[1.5px] bg-gradient-to-br from-purple-400/40 via-violet-500/20 to-fuchsia-500/35 shadow-2xl shadow-purple-950/40">
                <div className="w-full h-full rounded-[22px] bg-[#111116] overflow-hidden flex items-center justify-center relative">
                  {!imgError ? (
                    <img
                      src={profile.avatarPath}
                      alt={profile.avatarAlt}
                      onError={() => setImgError(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    /* Clean illustrated SVG fallback if image is missing or replaced */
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
                      <circle cx="120" cy="86" r="36" fill="#2A2438" stroke="url(#avatarGrad)" strokeWidth="2.5" />
                      <path
                        d="M62 194C62 158 88 136 120 136C152 136 178 158 178 194"
                        fill="#1D1A29"
                        stroke="url(#avatarGrad)"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                      <rect x="76" y="152" width="88" height="50" rx="8" fill="#13121B" stroke="#A855F7" strokeWidth="2" />
                      <circle cx="120" cy="177" r="6" fill="url(#avatarGrad)" />
                    </svg>
                  )}

                  {/* Subtle bottom gradient vignette */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0C0C0C]/70 to-transparent"
                  />
                </div>
              </div>

              {/* Floating tech badge 1 */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl bg-[#15151E]/95 border border-purple-500/30 shadow-lg shadow-black/50 backdrop-blur-md absolute -left-4 top-8"
              >
                <Code2 className="w-4 h-4 text-purple-300" aria-hidden="true" />
                <span className="text-xs font-mono text-zinc-200">B.Tech · 2nd Yr</span>
              </motion.div>

              {/* Floating tech badge 2 */}
              <motion.div
                animate={{ y: [0, 6, 0] }}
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
    </section>
  );
};
