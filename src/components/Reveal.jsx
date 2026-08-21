import { forwardRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1];

/** Fades + slides a single block up into place once it enters the viewport. */
export function Reveal({ children, delay = 0, y = 28, className, as = 'div', ...rest }) {
  const reduce = useReducedMotion();
  const Comp = motion[as] || motion.div;

  return (
    <Comp
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.7, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </Comp>
  );
}

export const staggerContainer = (stagger = 0.08, delayChildren = 0) => ({
  hidden: {},
  show: {
    transition: { staggerChildren: stagger, delayChildren },
  },
});

export const staggerItem = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
};

/** Wraps a list of children so they fade/pop in one after another on scroll. */
export function StaggerGroup({ children, className, stagger = 0.08, delayChildren = 0, ...rest }) {
  return (
    <motion.div
      className={className}
      variants={staggerContainer(stagger, delayChildren)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 'some' }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export const StaggerItem = forwardRef(function StaggerItem(
  { children, className, as = 'div', ...rest },
  ref
) {
  const Comp = motion[as] || motion.div;
  return (
    <Comp ref={ref} className={className} variants={staggerItem} {...rest}>
      {children}
    </Comp>
  );
});
