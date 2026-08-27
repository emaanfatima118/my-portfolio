/** Shared accent-color lookup so cards/badges across sections can share a palette. */
export const ACCENTS = {
  teal: { color: 'var(--teal-light)', glow: 'var(--glow-teal)', solid: 'var(--teal)' },
  coral: { color: 'var(--coral-soft)', glow: 'var(--glow-coral)', solid: 'var(--coral)' },
  gold: { color: 'var(--gold)', glow: 'var(--glow-gold)', solid: 'var(--gold)' },
  indigo: { color: 'var(--indigo)', glow: 'var(--glow-indigo)', solid: 'var(--indigo)' },
};

const ORDER = ['teal', 'coral', 'gold', 'indigo'];

export function accentFor(key, index = 0) {
  return ACCENTS[key] ?? ACCENTS[ORDER[index % ORDER.length]];
}
