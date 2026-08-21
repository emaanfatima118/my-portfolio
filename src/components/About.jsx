import { motion } from 'framer-motion';
import { aboutFeatures, aboutStats, interests, quickFacts } from '../data/content.js';
import { Reveal, StaggerGroup, StaggerItem } from './Reveal.jsx';
import { useTilt } from '../hooks/useTilt.js';
import { useDesktopFX } from '../hooks/useDesktopFX.js';
import { accentFor } from '../utils/accents.js';
import { Icon } from '../utils/icons.jsx';

function FeatureCard({ feature }) {
  const acc = accentFor(feature.accent);
  return (
    <StaggerItem className="feature-card" style={{ '--card-accent': acc.color, '--card-glow': acc.glow }}>
      <span className="feature-icon"><Icon name={feature.icon} size={17} /></span>
      <div>
        <div className="feature-title">{feature.title}</div>
        <div className="feature-desc">{feature.desc}</div>
      </div>
    </StaggerItem>
  );
}

export function About() {
  const tilt = useTilt({ max: 6, scale: 1.015 });
  const isFine = useDesktopFX();

  return (
    <section id="about" className="section">
      <div className="ambient-blob" style={{ width: 480, height: 480, top: -160, left: -180, background: 'var(--violet)', opacity: 0.14 }} />
      <div className="ambient-blob" style={{ width: 360, height: 360, bottom: -140, right: -120, background: 'var(--magenta)', opacity: 0.1 }} />
      <span className="section-numeral">01</span>

      <div className="section-inner">
        <div className="eyebrow-line">01 — ABOUT</div>
        <Reveal>
          <div className="section-label">Who I am</div>
          <h2 className="section-title">
            Building things that <span className="accent">actually matter</span>
          </h2>
        </Reveal>

        <div className="about-grid">
          <Reveal delay={0.08} className="about-copy">
            <p className="about-lede">
              I'm <strong>Emaan Fatima</strong>, a Computer Science student who turns ideas into
              working software — and I love where <strong>AI meets practical, real-world use</strong>.
            </p>

            <StaggerGroup className="feature-grid" stagger={0.07}>
              {aboutFeatures.map((f) => (
                <FeatureCard feature={f} key={f.title} />
              ))}
            </StaggerGroup>

            <div className="about-stats about-stats--last">
              {aboutStats.map((s) => (
                <div className="about-stat" key={s.label}>
                  <span className="about-stat-val">{s.value}</span>
                  <span className="about-stat-label">{s.label}</span>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.16}>
            <motion.div
              ref={tilt.ref}
              className="about-panel glass"
              style={isFine ? { ...tilt.style, ...tilt.glowStyle } : undefined}
              {...(isFine ? tilt.handlers : {})}
            >
              <div className="about-avatar-wrap">
                <div className="about-avatar">
                  <span className="about-avatar-ring" />
                  <span className="about-avatar-fill" />
                  <span>Ef</span>
                </div>
                <div>
                  <div className="about-avatar-name">emaanfatima118</div>
                  <div className="about-avatar-role">Developer & AI Enthusiast</div>
                </div>
              </div>

              <div className="fact-list">
                {quickFacts.map((fact) => (
                  <div className="fact-row" key={fact.text}>
                    <span className="fact-icon"><Icon name={fact.icon} size={14} /></span>
                    <span>{fact.text}</span>
                  </div>
                ))}
              </div>

              <div className="tag-cloud-label">Interests & Vibes</div>
              <StaggerGroup className="tag-cloud" stagger={0.04}>
                {interests.map((tag) => (
                  <StaggerItem
                    as="span"
                    key={tag.label}
                    className={`tag${tag.hot ? ' hot' : ''}`}
                    whileHover={{ y: -2, scale: 1.04 }}
                  >
                    {tag.label}
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </motion.div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
