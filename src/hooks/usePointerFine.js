import { useEffect, useState } from 'react';

/**
 * True when the device has a precise pointer (mouse/trackpad) — used to
 * gate cursor-follow effects that make no sense on touch devices.
 */
export function usePointerFine() {
  const [isFine, setIsFine] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)');
    setIsFine(mq.matches);
    const handler = (e) => setIsFine(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  return isFine;
}
