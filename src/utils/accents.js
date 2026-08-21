/** Shared accent-color lookup so cards/badges across sections can share a palette. */
export const ACCENTS = {
  violet: { color: 'var(--violet-light)', glow: 'var(--glow-violet)', solid: 'var(--violet)' },
  magenta: { color: 'var(--magenta-soft)', glow: 'var(--glow-magenta)', solid: 'var(--magenta)' },
  amber: { color: 'var(--amber)', glow: 'var(--glow-amber)', solid: 'var(--amber)' },
  blue: { color: 'var(--blue)', glow: 'var(--glow-blue)', solid: 'var(--blue)' },
};

const ORDER = ['violet', 'magenta', 'amber', 'blue'];

export function accentFor(key, index = 0) {
  return ACCENTS[key] ?? ACCENTS[ORDER[index % ORDER.length]];
}
