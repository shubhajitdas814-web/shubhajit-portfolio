import React from 'react';
import { Code2, Database } from 'lucide-react';

interface TechIconProps {
  iconKey: string;
  className?: string;
}

/**
 * Renders crisp technology icons for the portfolio skills section,
 * with a clean Lucide fallback for any newly added skills in portfolio.json.
 */
export const TechIcon: React.FC<TechIconProps> = ({ iconKey, className = 'w-6 h-6' }) => {
  switch (iconKey.toLowerCase()) {
    case 'c':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M16 3L27.5 9.5V22.5L16 29L4.5 22.5V9.5L16 3Z"
            fill="rgba(139, 92, 246, 0.16)"
            stroke="#A855F7"
            strokeWidth="1.75"
          />
          <path
            d="M20.2 12.6C19.3 11.4 17.8 10.7 16.1 10.7C13 10.7 10.8 12.9 10.8 16C10.8 19.1 13 21.3 16.1 21.3C17.8 21.3 19.3 20.6 20.2 19.4"
            stroke="#E9D5FF"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'python':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M15.8 4C11.6 4 12 5.8 12 5.8V8.5H16.2V9.5H10.2C10.2 9.5 6 9 6 14.5C6 20 9.6 19.8 9.6 19.8H11.5V17.1C11.5 17.1 11.4 13.8 14.8 13.8H19.4C19.4 13.8 22.2 13.9 22.2 11.1V6.8C22.2 6.8 22.6 4 15.8 4Z"
            fill="#A855F7"
            fillOpacity="0.85"
          />
          <path
            d="M16.2 28C20.4 28 20 26.2 20 26.2V23.5H15.8V22.5H21.8C21.8 22.5 26 23 26 17.5C26 12 22.4 12.2 22.4 12.2H20.5V14.9C20.5 14.9 20.6 18.2 17.2 18.2H12.6C12.6 18.2 9.8 18.1 9.8 20.9V25.2C9.8 25.2 9.4 28 16.2 28Z"
            fill="#D946EF"
            fillOpacity="0.75"
          />
          <circle cx="13.8" cy="6.6" r="1.1" fill="#0C0C0C" />
          <circle cx="18.2" cy="25.4" r="1.1" fill="#0C0C0C" />
        </svg>
      );

    case 'html':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M6 4.5H26L24.2 24.4L16 27.5L7.8 24.4L6 4.5Z"
            fill="rgba(217, 70, 239, 0.14)"
            stroke="#D946EF"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M21 10.5H11.4L11.8 15H20.6L19.9 21.2L16 22.4L12.1 21.2L11.8 18.5"
            stroke="#F5D0FE"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'css':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M6 4.5H26L24.2 24.4L16 27.5L7.8 24.4L6 4.5Z"
            fill="rgba(139, 92, 246, 0.16)"
            stroke="#8B5CF6"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M11.2 10.5H20.8L20.3 15H13.5M20.3 15L19.8 21.2L16 22.4L12.2 21.2L11.9 18.4"
            stroke="#DDD6FE"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'sql':
      return <Database className={`${className} text-purple-300`} aria-hidden="true" />;

    default:
      return <Code2 className={`${className} text-purple-300`} aria-hidden="true" />;
  }
};
