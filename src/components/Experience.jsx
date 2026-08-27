import { motion } from 'framer-motion';
import { experience, honors } from '../data/content.js';
import { Reveal, StaggerGroup, StaggerItem } from './Reveal.jsx';
import { Icon } from '../utils/icons.jsx';
import { accentFor } from '../utils/accents.js';

const FLOATERS = [
  { name: 'rocket', top: '4%', left: '2%', accent: 'coral', size: 26, dur: 9 },
  { name: 'sparkles', top: '16%', left: '92%', accent: 'gold', size: 20, dur: 11 },
  { name: 'zap', top: '46%', left: '95%', accent: 'teal', size: 22, dur: 8 },
  { name: 'branch', top: '72%', left: '3%', accent: 'indigo', size: 20, dur: 10 },
  { name: 'terminal', top: '92%', left: '90%', accent: 'coral', size: 24, dur: 12 },
  { name: 'brain', top: '30%', left: '5%', accent: 'gold', size: 18, dur: 13 },
];

function Floaters() {
  return (
    <div className="exp-floaters" aria-hidden="true">
      {FLOATERS.map((f, i) => {
        const acc = accentFor(f.accent);
        return (
          <motion.span
            key={i}
            className="exp-floater"
            style={{ top: f.top, left: f.left, color: acc.color }}
            animate={{ y: [0, -18, 0], x: [0, 8, 0], opacity: [0.18, 0.5, 0.18], rotate: [0, 6, 0] }}
            transition={{ duration: f.dur, repeat: Infinity, ease: 'easeInOut', delay: i * 0.7 }}
          >
            <Icon name={f.name} size={f.size} />
          </motion.span>
        );
      })}
    </div>
  );
}

function ExperienceItem({ job, index }) {
  const acc = accentFor(job.accent, index);
  return (
    <StaggerItem
      as="article"
      className={`exp-item${job.current ? ' is-current' : ''}`}
      style={{ '--card-accent': acc.color, '--card-glow': acc.glow }}
    >
      <span className="exp-dot" />
      <div className="exp-card glass">
        <div className="exp-card-head">
          <div>
            <div className="exp-role">{job.role}</div>
            <div className="exp-company">
              <Icon name="building" size={13} />
              {job.company}
            </div>
          </div>
          <span className={`exp-period${job.current ? ' current' : ''}`}>
            {job.current && <span className="exp-period-dot" />}
            {job.period}
          </span>
        </div>
        <p className="exp-desc">{job.desc}</p>
        <div className="exp-tags">
          {job.tags.map((tag) => (
            <span className="exp-tag" key={tag}>{tag}</span>
          ))}
        </div>
      </div>
    </StaggerItem>
  );
}

function HonorCard({ honor }) {
  const acc = accentFor(honor.accent);
  return (
    <StaggerItem className="honor-card glass" style={{ '--card-accent': acc.color, '--card-glow': acc.glow }}>
      <span className="honor-icon"><Icon name={honor.icon} size={20} /></span>
      <div>
        <div className="honor-title">{honor.title}</div>
        <div className="honor-desc">{honor.desc}</div>
      </div>
    </StaggerItem>
  );
}

export function Experience() {
  return (
    <section id="experience" className="section section-alt">
      <motion.div
        className="ambient-blob"
        style={{ width: 440, height: 440, top: -140, right: -160, background: 'var(--gold)', opacity: 0.09 }}
        animate={{ x: [0, -30, 0], y: [0, 24, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="ambient-blob"
        style={{ width: 340, height: 340, bottom: -120, left: -140, background: 'var(--teal)', opacity: 0.11 }}
        animate={{ x: [0, 26, 0], y: [0, -20, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      />
      <Floaters />
      <span className="section-numeral">02</span>

      <div className="section-inner">
        <div className="eyebrow-line">02 — EXPERIENCE</div>
        <Reveal>
          <div className="section-label">Where I've worked</div>
          <h2 className="section-title">
            Shipping code, <span className="accent">on real teams</span>
          </h2>
        </Reveal>

        <StaggerGroup className="exp-list" stagger={0.09}>
          {experience.map((job, i) => (
            <ExperienceItem job={job} index={i} key={`${job.company}-${job.role}`} />
          ))}
        </StaggerGroup>

        <Reveal delay={0.1} className="honors-block">
          <div className="honors-label">Honors & Awards</div>
          <StaggerGroup className="honors-grid" stagger={0.08}>
            {honors.map((honor) => (
              <HonorCard honor={honor} key={honor.title} />
            ))}
          </StaggerGroup>
        </Reveal>
      </div>
    </section>
  );
}
