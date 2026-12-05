/**
 * Smoothly scrolls to a target section ID or the top of the page,
 * automatically respecting the user's prefers-reduced-motion setting.
 */
export function scrollToSection(id?: string): void {
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const behavior: ScrollBehavior = prefersReducedMotion ? 'auto' : 'smooth';

  if (!id || id === 'top') {
    window.scrollTo({ top: 0, behavior });
    return;
  }

  const target = document.getElementById(id);
  if (target) {
    target.scrollIntoView({ behavior, block: 'start' });
  }
}
