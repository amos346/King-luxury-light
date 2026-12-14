import { ReactNode } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';

export const ARCHITECTURAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function ScrollLuminanceRule() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2px] bg-[#B68D40] origin-left z-50 pointer-events-none"
      style={{ scaleX }}
    />
  );
}

interface RevealBlockProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function ArchitecturalReveal({ children, delay = 0, className = '' }: RevealBlockProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, delay, ease: ARCHITECTURAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface HairlineRuleProps {
  className?: string;
  dark?: boolean;
}

export function AnimatedHairlineRule({ className = '', dark = false }: HairlineRuleProps) {
  return (
    <motion.div
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.85, ease: ARCHITECTURAL_EASE }}
      className={`h-px origin-left ${dark ? 'bg-white/15' : 'bg-[#141412]/12'} ${className}`}
    />
  );
}
