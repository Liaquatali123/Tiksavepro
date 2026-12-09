'use client';
import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';

export default function Reveal({ children, className = '', delay = 0, y = 18 }: { children: ReactNode; className?: string; delay?: number; y?: number }) {
  const reduceMotion = useReducedMotion();
  return <motion.div
    className={className}
    initial={reduceMotion ? false : { opacity: 0, y }}
    whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.16, margin: '0px 0px -36px 0px' }}
    transition={reduceMotion ? { duration: 0 } : { duration: 0.52, delay, ease: [0.22, 1, 0.36, 1] }}
  >{children}</motion.div>;
}
