import { marqueeItems, stackCategories } from '../data/content.js';
import { Reveal, StaggerGroup, StaggerItem } from './Reveal.jsx';
import { useTilt } from '../hooks/useTilt.js';
import { useDesktopFX } from '../hooks/useDesktopFX.js';
import { accentFor } from '../utils/accents.js';
import { Icon } from '../utils/icons.jsx';

function StackCard({ cat, index }) {
  const tilt = useTilt({ max: 8, scale: 1.03 });
  const isFine = useDesktopFX();
  const acc = accentFor(cat.accent, index);

  return (
    <StaggerItem
      as="div"
      ref={tilt.ref}
      className="stack-card glass"
      style={{
        ...(isFine ? tilt.style : undefined),
        ...(isFine ? tilt.glowStyle : undefined),
        '--card-accent': acc.color,
        '--card-glow': acc.glow,
      }}
      {...(isFine ? tilt.handlers : {})}
    >
      <div className="stack-card-icon"><Icon name={cat.icon} size={20} /></div>
      <div className="stack-card-name">{cat.name}</div>
      <div>
        {cat.tools.map((tool) => (
          <span className="stack-pill" key={tool}>{tool}</span>
        ))}
      </div>
    </StaggerItem>
  );
}

export function Stack() {
  const loopItems = [...marqueeItems, ...marqueeItems];

  return (
    <section id="stack" className="section section-alt">
      <div className="ambient-blob" style={{ width: 420, height: 420, top: 40, right: -160, background: 'var(--magenta)', opacity: 0.1 }} />
      <div className="ambient-blob" style={{ width: 320, height: 320, bottom: -100, left: -100, background: 'var(--blue)', opacity: 0.1 }} />
      <span className="section-numeral">03</span>

      <div className="section-inner">
        <div className="eyebrow-line">03 — TECH STACK</div>
        <Reveal>
          <div className="section-label">Tools of the trade</div>
          <h2 className="section-title">
            Code is my <span className="accent">medium</span>
          </h2>
        </Reveal>
      </div>

      <div className="marquee">
        <div className="marquee-track">
          {loopItems.map((item, i) => (
            <span className="marquee-item" key={`${item}-${i}`}>{item}</span>
          ))}
        </div>
      </div>
      <div className="marquee">
        <div className="marquee-track reverse">
          {loopItems.slice().reverse().map((item, i) => (
            <span className="marquee-item" key={`${item}-r-${i}`}>{item}</span>
          ))}
        </div>
      </div>

      <div className="section-inner">
        <StaggerGroup className="stack-grid" stagger={0.06} style={{ marginTop: '2.4rem' }}>
          {stackCategories.map((cat, i) => (
            <StackCard cat={cat} index={i} key={cat.name} />
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
