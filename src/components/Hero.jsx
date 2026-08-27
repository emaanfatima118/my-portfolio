import { useEffect, useRef, Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import { heroStats, snippets } from '../data/content.js';
import { Magnetic } from './Magnetic.jsx';
import { ErrorBoundary } from './ErrorBoundary.jsx';
import { useDesktopFX } from '../hooks/useDesktopFX.js';
import { useCountUp } from '../hooks/useCountUp.js';
import { useMediaQuery } from '../hooks/useMediaQuery.js';

const Hero3D = lazy(() => import('./Hero3D.jsx'));

const EASE = [0.22, 1, 0.36, 1];

const titleContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
};
const titleLine = {
  hidden: { y: '110%' },
  show: { y: '0%', transition: { duration: 0.9, ease: EASE } },
};
const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, delay, ease: EASE } },
});

function StatItem({ stat, delay }) {
  const [ref, value] = useCountUp(stat.value, { delay });
  return (
    <motion.div className="stat-item" variants={fadeUp(delay)} ref={ref}>
      <div className="stat-val">
        {stat.value == null ? stat.display : `${value}${stat.suffix ?? ''}`}
      </div>
      <div className="stat-label">{stat.label}</div>
    </motion.div>
  );
}

export function Hero() {
  const heroRef = useRef(null);
  const isFine = useDesktopFX();
  const canRender3D = useMediaQuery('(min-width: 1100px)');
  const reduceMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const show3D = canRender3D && !reduceMotion;

  useEffect(() => {
    if (!isFine) return undefined;
    const el = heroRef.current;
    if (!el) return undefined;
    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      el.style.setProperty('--my', `${e.clientY - rect.top}px`);
    };
    el.addEventListener('pointermove', onMove);
    return () => el.removeEventListener('pointermove', onMove);
  }, [isFine]);

  return (
    <section className={`hero${show3D ? ' hero--with-3d' : ''}`} id="home" ref={heroRef}>
      <div className="hero-bg" aria-hidden="true">
        <motion.div
          className="blob blob-1"
          animate={{ x: [0, 30, 0], y: [0, 20, 0], scale: [1, 1.08, 1] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="blob blob-2"
          animate={{ x: [0, -24, 0], y: [0, -16, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        />
        <motion.div
          className="blob blob-3"
          animate={{ x: [0, 18, 0], y: [0, -22, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        />
      </div>

      <div className="hero-spotlight" aria-hidden="true" />

      {show3D && (
        <>
          <div className="hero-3d-backdrop" aria-hidden="true" />
          <div className="hero-3d-stage" aria-hidden="true">
            <ErrorBoundary>
              <Suspense fallback={null}>
                <Hero3D />
              </Suspense>
            </ErrorBoundary>
          </div>
        </>
      )}

      <div className="code-floats" aria-hidden="true">
        {snippets.map((s, i) => {
          const colorClass = i % 5 === 0 ? 'pink' : i % 7 === 0 ? 'amber' : '';
          return (
            <span
              key={s}
              className={`cf ${colorClass}`}
              style={{
                left: `${8 + ((i * 37) % 84)}%`,
                bottom: `${(i * 23) % 60}%`,
                '--dur': `${13 + (i % 6) * 1.5}s`,
                '--delay': `${-(i * 1.3)}s`,
              }}
            >
              {s}
            </span>
          );
        })}
      </div>

      <div className="hero-content">
        <motion.div
          className="hero-eyebrow"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <span className="hero-eyebrow-dot" />
          CS Student · Mobile Dev · AI Enthusiast
        </motion.div>

        <motion.h1 className="hero-title" variants={titleContainer} initial="hidden" animate="show">
          <span className="hero-title-row">
            <motion.span style={{ display: 'inline-block' }} variants={titleLine}>Emaan</motion.span>
          </span>
          <span className="hero-title-row">
            <motion.span className="accent-italic" style={{ display: 'inline-block' }} variants={titleLine}>
              Fatima.
            </motion.span>
          </span>
        </motion.h1>

        <motion.p className="hero-sub" variants={fadeUp(0.5)} initial="hidden" animate="show">
          Building <strong>smart, real-world applications</strong> — from mobile apps
          to intelligent systems. Based in <strong>Islamabad</strong>, always curious, always shipping.
        </motion.p>

        <motion.div className="hero-ctas" variants={fadeUp(0.62)} initial="hidden" animate="show">
          <Magnetic>
            <a href="#projects" className="btn btn-primary" data-cursor-hover>View Projects</a>
          </Magnetic>
          <Magnetic>
            <a href="https://github.com/emaanfatima118" target="_blank" rel="noreferrer" className="btn btn-ghost" data-cursor-hover>
              GitHub ↗
            </a>
          </Magnetic>
          <Magnetic>
            <a href="https://www.linkedin.com/in/emaan-fatima-42723a311" target="_blank" rel="noreferrer" className="btn btn-ghost" data-cursor-hover>
              LinkedIn ↗
            </a>
          </Magnetic>
        </motion.div>

        <motion.div
          className="hero-stats"
          initial="hidden"
          animate="show"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 0.75 } } }}
        >
          {heroStats.map((stat, i) => (
            <StatItem key={stat.label} stat={stat} delay={0.75 + i * 0.1} />
          ))}
        </motion.div>
      </div>

      <motion.div
        className="scroll-cue"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
      >
        <span className="scroll-cue-label">Scroll</span>
        <motion.span
          className="scroll-cue-line"
          animate={{ scaleY: [1, 0.4, 1], opacity: [0.8, 0.3, 0.8] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
    </section>
  );
}
