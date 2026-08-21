import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useDesktopFX } from '../hooks/useDesktopFX.js';

const INTERACTIVE_SELECTOR = 'a, button, [data-cursor-hover], input, textarea';

export function CustomCursor() {
  const isFine = useDesktopFX();
  const [isActive, setIsActive] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const dotX = useMotionValue(-100);
  const dotY = useMotionValue(-100);
  const ringX = useSpring(dotX, { stiffness: 500, damping: 40 });
  const ringY = useSpring(dotY, { stiffness: 500, damping: 40 });

  useEffect(() => {
    if (!isFine) return undefined;

    const move = (e) => {
      dotX.set(e.clientX);
      dotY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
      const target = e.target;
      setIsActive(Boolean(target?.closest?.(INTERACTIVE_SELECTOR)));
    };
    const hide = () => setIsVisible(false);

    window.addEventListener('pointermove', move);
    window.addEventListener('pointerleave', hide);
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerleave', hide);
    };
  }, [isFine, dotX, dotY, isVisible]);

  if (!isFine) return null;

  return (
    <>
      <motion.div
        className="cursor-dot"
        style={{ x: dotX, y: dotY, opacity: isVisible ? 1 : 0 }}
      />
      <motion.div
        className={`cursor-ring${isActive ? ' is-active' : ''}`}
        style={{ x: ringX, y: ringY, opacity: isVisible ? 1 : 0 }}
      />
    </>
  );
}
