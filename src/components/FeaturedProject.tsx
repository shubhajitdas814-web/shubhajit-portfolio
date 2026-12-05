import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ExternalLink, FolderGit2, Github, Terminal, Users } from 'lucide-react';
import { ProjectItem } from '../types/portfolio';

interface FeaturedProjectProps {
  heading: string;
  subtitle: string;
  projects: ProjectItem[];
}

export const FeaturedProject: React.FC<FeaturedProjectProps> = ({
  heading,
  subtitle,
  projects,
}) => {
  return (
    <section id="projects" className="py-20 sm:py-24 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
        >
          <div className="flex items-center gap-2.5 text-purple-300 text-sm font-medium mb-2">
            <FolderGit2 className="w-4 h-4" aria-hidden="true" />
            <span>Collaborative Work</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold heading-gradient">
            {heading}
          </h2>
          <p className="mt-3 text-zinc-400 text-base max-w-2xl">{subtitle}</p>
        </motion.div>

        <div className="mt-10 space-y-8">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="card-surface overflow-hidden hover:border-purple-500/35 transition-colors duration-300"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Left details column */}
                <div className="lg:col-span-7 min-w-0 p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 mb-4">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-purple-500/15 text-purple-200 border border-purple-500/30">
                        <Users className="w-3.5 h-3.5 text-purple-300" aria-hidden="true" />
                        <span>{project.role}</span>
                      </span>
                      {project.subtitle && (
                        <span className="text-xs font-mono text-zinc-400">
                          {project.subtitle}
                        </span>
                      )}
                    </div>

                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-zinc-300 text-sm sm:text-base leading-relaxed">
                      {project.description}
                    </p>

                    <p className="mt-3 text-xs sm:text-sm text-purple-200/80 bg-purple-500/5 border border-purple-500/15 rounded-xl px-4 py-2.5">
                      {project.collaborationNote}
                    </p>

                    {/* Verified features */}
                    <div className="mt-6">
                      <h4 className="text-xs uppercase tracking-wider font-semibold text-zinc-400 mb-3">
                        Key Verified Features
                      </h4>
                      <ul className="space-y-2.5">
                        {project.features.map((feature, i) => (
                          <li key={i} className="flex items-start gap-2.5 text-sm text-zinc-300">
                            <CheckCircle2
                              className="w-4 h-4 text-purple-400 shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Verified tech stack */}
                    <div className="mt-6">
                      <h4 className="text-xs uppercase tracking-wider font-semibold text-zinc-400 mb-2.5">
                        Technology Stack
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 rounded-lg text-xs font-mono font-medium bg-[#0E0E13] text-purple-200 border border-white/10"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Action buttons */}
                  <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center gap-3.5">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-gradient inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white shadow-md shadow-purple-950/30 transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
                    >
                      <Github className="w-4 h-4" aria-hidden="true" />
                      <span>GitHub Repository</span>
                      <ExternalLink className="w-3.5 h-3.5 opacity-80" aria-hidden="true" />
                    </a>

                    {project.liveDemoUrl && (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-white bg-[#171720] border border-white/15 hover:border-purple-400/50 transition-all duration-200 hover:-translate-y-0.5"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Right column: Code-accurate workflow preview (since repo has no screenshot) */}
                {project.previewSample && (
                  <div className="lg:col-span-5 min-w-0 bg-[#0E0E13] border-t lg:border-t-0 lg:border-l border-white/10 p-6 sm:p-8 flex flex-col justify-center">
                    <div className="rounded-xl bg-[#14141B] border border-purple-500/20 overflow-hidden shadow-inner">
                      <div className="px-4 py-2.5 bg-[#191923] border-b border-white/10 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Terminal className="w-3.5 h-3.5 text-purple-300" aria-hidden="true" />
                          <span className="text-xs font-mono text-zinc-300">
                            SKU Pipeline Preview
                          </span>
                        </div>
                        <span className="text-[11px] font-mono text-purple-300/80">
                          POST /generate
                        </span>
                      </div>

                      <div className="p-4 space-y-3">
                        <div className="rounded-lg bg-[#0C0C10] border border-white/10 p-3">
                          <p className="text-[11px] uppercase tracking-wider text-zinc-500">
                            Raw Description
                          </p>
                          <p className="mt-0.5 text-sm font-mono text-zinc-200">
                            &quot;{project.previewSample.rawInput}&quot;
                          </p>
                        </div>

                        <div className="space-y-2">
                          {project.previewSample.steps.map((step) => {
                            const isLast = step.step === project.previewSample!.steps.length;
                            return (
                              <div
                                key={step.step}
                                className={`flex items-center justify-between gap-3 px-3 py-2 rounded-lg text-xs font-mono border ${
                                  isLast
                                    ? 'bg-purple-500/15 border-purple-500/35 text-purple-100'
                                    : 'bg-[#101016] border-white/5 text-zinc-400'
                                }`}
                              >
                                <span className="truncate">
                                  {step.step}. {step.label}
                                </span>
                                <span
                                  className={`shrink-0 font-semibold ${
                                    isLast ? 'text-fuchsia-300' : 'text-zinc-200'
                                  }`}
                                >
                                  {step.output}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    <p className="mt-3 text-center text-xs text-zinc-500">
                      Illustrative pipeline preview based on <code className="text-zinc-400">services.py</code>
                    </p>
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
