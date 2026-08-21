import { Magnetic } from './Magnetic.jsx';

export function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="site-footer">
      <span>Designed &amp; built with intention — Emaan Fatima © {new Date().getFullYear()}</span>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem' }}>
        <a href="https://github.com/emaanfatima118" target="_blank" rel="noreferrer">
          emaanfatima118 ↗
        </a>
        <Magnetic strength={0.4}>
          <button className="back-to-top" onClick={scrollTop} aria-label="Back to top" data-cursor-hover>
            <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M7 12V2M2 6l5-5 5 5" />
            </svg>
          </button>
        </Magnetic>
      </div>
    </footer>
  );
}
