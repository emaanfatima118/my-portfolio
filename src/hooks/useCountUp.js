import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';

/**
 * Animates a number counting up from 0 to `target` once the ref'd element
 * scrolls into view. Returns [ref, displayValue].
 */
export function useCountUp(target, { duration = 1.4, delay = 0 } = {}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-10% 0px' });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!isInView || target == null) return undefined;

    let raf;
    let start;
    const timeout = setTimeout(() => {
      const step = (timestamp) => {
        if (start === undefined) start = timestamp;
        const elapsed = (timestamp - start) / 1000;
        const progress = Math.min(elapsed / duration, 1);
        // ease-out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        setValue(Math.round(eased * target));
        if (progress < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, delay * 1000);

    return () => {
      clearTimeout(timeout);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [isInView, target, duration, delay]);

  return [ref, value];
}
