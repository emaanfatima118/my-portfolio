import { useRef } from 'react';
import { useMotionValue, useSpring, useTransform } from 'framer-motion';

/**
 * 3D tilt-on-hover for cards. Returns a ref to attach to the tilting
 * element, motion-value style props to spread onto it, and pointer
 * handlers. Also exposes rawX/rawY (0..1) for driving a spotlight glow.
 */
export function useTilt({ max = 10, scale = 1.02 } = {}) {
  const ref = useRef(null);
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);

  const springConfig = { stiffness: 220, damping: 22, mass: 0.6 };
  const rotateX = useSpring(useTransform(py, [0, 1], [max, -max]), springConfig);
  const rotateY = useSpring(useTransform(px, [0, 1], [-max, max]), springConfig);
  const scaleSpring = useSpring(1, springConfig);

  const glowX = useTransform(px, (v) => `${v * 100}%`);
  const glowY = useTransform(py, (v) => `${v * 100}%`);

  const onPointerMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width);
    py.set((e.clientY - rect.top) / rect.height);
  };

  const onPointerEnter = () => scaleSpring.set(scale);
  const onPointerLeave = () => {
    scaleSpring.set(1);
    px.set(0.5);
    py.set(0.5);
  };

  return {
    ref,
    style: { rotateX, rotateY, scale: scaleSpring, transformPerspective: 800 },
    glowStyle: { '--glow-x': glowX, '--glow-y': glowY },
    handlers: {
      onPointerMove,
      onPointerEnter,
      onPointerLeave,
    },
  };
}
