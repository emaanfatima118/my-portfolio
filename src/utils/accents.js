/** Shared accent-color lookup so cards/badges across sections can share a palette. */
export const ACCENTS = {
  plum: { color: 'var(--plum)', glow: 'var(--glow-plum)', solid: 'var(--plum)' },
  rose: { color: 'var(--rose-ink)', glow: 'var(--glow-rose)', solid: 'var(--rose)' },
  blush: { color: 'var(--blush-ink)', glow: 'var(--glow-blush)', solid: 'var(--blush)' },
  gold: { color: 'var(--gold-ink)', glow: 'var(--glow-gold)', solid: 'var(--gold)' },
};

const ORDER = ['plum', 'rose', 'blush', 'gold'];

export function accentFor(key, index = 0) {
  return ACCENTS[key] ?? ACCENTS[ORDER[index % ORDER.length]];
}
