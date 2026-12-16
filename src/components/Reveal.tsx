import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface RevealProps {
  children: ReactNode;
  /** Stagger offset in seconds. Keep under ~0.3s so content never feels slow. */
  delay?: number;
  className?: string;
  y?: number;
  /** Use `li` when revealing a list item, so the list markup stays valid. */
  as?: 'div' | 'li';
}

/**
 * Single entrance animation used site-wide: a short fade and rise, once,
 * when the element scrolls into view. With `prefers-reduced-motion` set it
 * renders statically instead of animating faster.
 */
export function Reveal({ children, delay = 0, className, y = 16, as = 'div' }: RevealProps) {
  const reduced = useReducedMotion();

  if (reduced) {
    return as === 'li' ? (
      <li className={className}>{children}</li>
    ) : (
      <div className={className}>{children}</div>
    );
  }

  const Component = as === 'li' ? motion.li : motion.div;

  return (
    <Component
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </Component>
  );
}
