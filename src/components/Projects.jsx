import { useState } from 'react';
import { projects } from '../data/content.js';
import { Reveal, StaggerGroup, StaggerItem } from './Reveal.jsx';
import { VideoModal } from './VideoModal.jsx';
import { useTilt } from '../hooks/useTilt.js';
import { useDesktopFX } from '../hooks/useDesktopFX.js';
import { accentFor } from '../utils/accents.js';
import { Icon } from '../utils/icons.jsx';

function ArrowIcon() {
  return (
    <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M2 10L10 2M10 2H5M10 2v5" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 12 12" fill="currentColor">
      <path d="M3 2.2v7.6a.5.5 0 00.77.42l6-3.8a.5.5 0 000-.84l-6-3.8a.5.5 0 00-.77.42z" />
    </svg>
  );
}

function ProjectCard({ project, index, onPlayVideo }) {
  const tilt = useTilt({ max: 5, scale: 1.015 });
  const isFine = useDesktopFX();
  const acc = accentFor(project.accent, index);

  return (
    <StaggerItem
      as="article"
      ref={tilt.ref}
      className={`project-card glass${project.featured ? ' featured' : ''}`}
      style={{
        ...(isFine ? tilt.style : undefined),
        ...(isFine ? tilt.glowStyle : undefined),
        '--card-accent': acc.color,
        '--card-glow': acc.glow,
        '--card-accent-solid': acc.solid,
      }}
      {...(isFine ? tilt.handlers : {})}
    >
      <span className="project-index">{String(index + 1).padStart(2, '0')}</span>
      <div className="project-card-top">
        <span className="project-emoji-badge">
          <Icon name={project.icon} size={22} />
        </span>
        {project.featured && <span className="project-featured-badge">Featured</span>}
      </div>
      <div className="project-name">{project.name}</div>
      <p className="project-desc">{project.desc}</p>
      <div className="project-tags">
        {project.tags.map((tag) => (
          <span className={`project-tag${tag.hot ? ' hot' : ''}`} key={tag.label}>{tag.label}</span>
        ))}
      </div>
      <div className="project-links">
        {project.video && (
          <button
            type="button"
            className="project-link project-link-video"
            onClick={() => onPlayVideo(project.video)}
            data-cursor-hover
          >
            <PlayIcon /> Watch demo
          </button>
        )}
        {project.link && (
          <a href={project.link} target="_blank" rel="noreferrer" className="project-link" data-cursor-hover>
            View on GitHub <ArrowIcon />
          </a>
        )}
      </div>
    </StaggerItem>
  );
}

export function Projects() {
  const [activeVideo, setActiveVideo] = useState(null);

  return (
    <section id="projects" className="section">
      <div className="ambient-blob" style={{ width: 460, height: 460, top: -120, right: -140, background: 'var(--indigo)', opacity: 0.1 }} />
      <div className="ambient-blob" style={{ width: 340, height: 340, bottom: 40, left: -160, background: 'var(--gold)', opacity: 0.08 }} />
      <span className="section-numeral">04</span>

      <div className="section-inner">
        <div className="eyebrow-line">04 — PROJECTS</div>
        <Reveal>
          <div className="section-label">Things I've built</div>
          <h2 className="section-title">
            Real problems, <span className="accent">real solutions</span>
          </h2>
        </Reveal>

        <StaggerGroup className="projects-grid" stagger={0.08}>
          {projects.map((project, i) => (
            <ProjectCard project={project} index={i} key={project.name} onPlayVideo={setActiveVideo} />
          ))}
        </StaggerGroup>
      </div>

      <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
    </section>
  );
}
