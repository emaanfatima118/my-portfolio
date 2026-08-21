import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { navLinks, resumeUrl, socials } from '../data/content.js';
import { useActiveSection } from '../hooks/useActiveSection.js';

const NAV_IDS = navLinks.map((l) => l.id);

export function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useActiveSection(NAV_IDS);

  const links = useMemo(() => navLinks, []);

  const handleLinkClick = () => setMenuOpen(false);

  return (
    <>
      <header className="nav">
        <div className="nav-inner">
          <a href="#home" className="nav-logo" data-cursor-hover>
            <span className="nav-mark">Ef</span>
            <span className="nav-word">emaan.dev</span>
          </a>

          <nav>
            <ul className="nav-links glass">
              {links.map((link) => (
                <li key={link.id} className="nav-link-item">
                  <a
                    href={`#${link.id}`}
                    className={`nav-link${active === link.id ? ' is-active' : ''}`}
                    data-cursor-hover
                  >
                    {active === link.id && (
                      <motion.span
                        layoutId="nav-pill"
                        className="nav-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className="nav-link-label">{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="nav-right">
            <a href={resumeUrl} download className="btn btn-ghost nav-resume" data-cursor-hover>
              Resume ↓
            </a>
            <a href="#contact" className="btn btn-ghost" data-cursor-hover>
              Say hi ↗
            </a>
            <button
              className={`nav-toggle${menuOpen ? ' is-open' : ''}`}
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              data-cursor-hover
            >
              <span />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="nav-mobile-panel"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            {links.map((link, i) => (
              <motion.a
                key={link.id}
                href={`#${link.id}`}
                className={`nav-mobile-link${active === link.id ? ' is-active' : ''}`}
                onClick={handleLinkClick}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.06 * i, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                {link.label}
              </motion.a>
            ))}
            <motion.div
              className="nav-mobile-foot"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.06 * links.length, duration: 0.45 }}
            >
              <a href={resumeUrl} download className="btn btn-primary">Resume ↓</a>
              <a href={socials.github} target="_blank" rel="noreferrer" className="btn btn-ghost">GitHub ↗</a>
              <a href={socials.linkedin} target="_blank" rel="noreferrer" className="btn btn-ghost">LinkedIn ↗</a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
