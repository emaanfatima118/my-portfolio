import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { socials } from '../data/content.js';
import { Reveal } from './Reveal.jsx';
import { Magnetic } from './Magnetic.jsx';

const WORDS = ['mind?', 'progress?', 'in motion?'];

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

export function Contact() {
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setWordIndex((i) => (i + 1) % WORDS.length), 2200);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="contact" className="section section-alt">
      <motion.div
        className="ambient-blob"
        style={{ width: 500, height: 500, top: -180, left: '50%', marginLeft: -420, background: 'var(--violet)', opacity: 0.12 }}
        animate={{ x: [0, 40, 0], y: [0, 20, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="ambient-blob"
        style={{ width: 420, height: 420, bottom: -160, left: '50%', marginLeft: 80, background: 'var(--magenta)', opacity: 0.1 }}
        animate={{ x: [0, -30, 0], y: [0, -20, 0] }}
        transition={{ duration: 17, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
      />
      <span className="section-numeral" style={{ right: '50%', marginRight: '-6rem' }}>05</span>

      <div className="section-inner">
        <div className="eyebrow-line" style={{ justifyContent: 'center', maxWidth: 600, margin: '0 auto 1rem' }}>
          05 — CONTACT
        </div>
        <Reveal className="contact-inner">
          <div className="contact-status">
            <span className="contact-status-dot" />
            Open to opportunities
          </div>
          <div className="section-label" style={{ textAlign: 'center' }}>Let's connect</div>
          <h2 className="contact-kinetic">
            Got a project in{' '}
            <span className="contact-word-wrap">
              <AnimatePresence mode="wait">
                <motion.span
                  key={WORDS[wordIndex]}
                  className="contact-word"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                >
                  {WORDS[wordIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
          </h2>
          <p className="contact-sub">
            I'm always open to interesting conversations, collaborations, or just a good tech chat. Find me here:
          </p>

          <div className="contact-links">
            <Magnetic strength={0.25}>
              <a href={socials.github} target="_blank" rel="noreferrer" className="contact-link glass" data-cursor-hover>
                <GithubIcon /> GitHub
              </a>
            </Magnetic>
            <Magnetic strength={0.25}>
              <a href={socials.linkedin} target="_blank" rel="noreferrer" className="contact-link glass" data-cursor-hover>
                <LinkedinIcon /> LinkedIn
              </a>
            </Magnetic>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
