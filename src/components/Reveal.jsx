import { motion, useReducedMotion } from 'framer-motion';

/**
 * Entrance animation wrapper.
 * - Fades in and slides up 16px the first time it enters the viewport.
 * - Respects prefers-reduced-motion: renders children with no animation.
 * - `once` is true so re-scrolling does not replay the animation.
 *
 * Props:
 *   delay   — seconds; use for stagger (index * 0.06 typical)
 *   as      — tag name to render (default "div")
 *   className
 *   children
 */
export default function Reveal({
  children,
  delay = 0,
  as = 'div',
  className,
  ...rest
}) {
  const prefersReducedMotion = useReducedMotion();
  const MotionTag = motion[as] ?? motion.div;

  if (prefersReducedMotion) {
    const Tag = as;
    return (
      <Tag className={className} {...rest}>
        {children}
      </Tag>
    );
  }

  return (
    <MotionTag
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
      className={className}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}