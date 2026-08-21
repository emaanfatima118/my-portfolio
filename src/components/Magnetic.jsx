import { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useDesktopFX } from '../hooks/useDesktopFX.js';

/**
 * Wraps a button/link and nudges it toward the cursor on hover, snapping
 * back with a spring on leave. No-op on touch devices or narrow viewports.
 */
export function Magnetic({ children, strength = 0.35, className, style }) {
  const ref = useRef(null);
  const isFine = useDesktopFX();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 200, damping: 15, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 200, damping: 15, mass: 0.4 });

  const onPointerMove = (e) => {
    if (!isFine || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left - rect.width / 2) * strength);
    y.set((e.clientY - rect.top - rect.height / 2) * strength);
  };

  const onPointerLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ ...style, x: springX, y: springY }}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      {children}
    </motion.div>
  );
}
