import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  hoverEffect?: boolean;
}

export function GlassCard({
  children,
  className = '',
  delay = 0,
  hoverEffect = true,
}: GlassCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay, ease: 'easeOut' }}
      className={`group relative rounded-2xl border border-white/10 bg-[#0b0b12]/90 p-6 backdrop-blur-md transition-all duration-300 ${
        hoverEffect
          ? 'hover:-translate-y-1 hover:border-purple-500/40 hover:shadow-[0_0_35px_-10px_rgba(139,92,246,0.35)]'
          : ''
      } ${className}`}
    >
      {children}
    </motion.div>
  );
}
