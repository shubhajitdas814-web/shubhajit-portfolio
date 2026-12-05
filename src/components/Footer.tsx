import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { NavItem, SocialLinks } from '../types/portfolio';

interface FooterProps {
  fullName: string;
  tagline: string;
  navItems: NavItem[];
  social: SocialLinks;
  copyright: string;
}

export const Footer: React.FC<FooterProps> = ({
  fullName,
  tagline,
  navItems,
  social,
  copyright,
}) => {
  return (
    <footer className="border-t border-white/10 bg-[#09090B]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <p className="font-display text-lg font-bold heading-gradient">
              {fullName}
            </p>
            <p className="mt-1 text-sm text-zinc-400">{tagline}</p>
          </div>

          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-zinc-400">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="hover:text-purple-300 transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={social.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="p-2.5 rounded-xl bg-[#131318] border border-white/10 text-zinc-300 hover:text-white hover:border-purple-500/40 transition-colors"
            >
              <Github className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="p-2.5 rounded-xl bg-[#131318] border border-white/10 text-zinc-300 hover:text-white hover:border-purple-500/40 transition-colors"
            >
              <Linkedin className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${social.email}`}
              aria-label="Send Email"
              className="p-2.5 rounded-xl bg-[#131318] border border-white/10 text-zinc-300 hover:text-white hover:border-purple-500/40 transition-colors"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/5 text-center sm:text-left">
          <p className="text-xs text-zinc-500">{copyright}</p>
        </div>
      </div>
    </footer>
  );
};
