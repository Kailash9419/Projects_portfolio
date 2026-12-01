/**
 * Colour palettes (60 / 30 / 10). Keep in sync with styles/tokens.css.
 * `activePalette` is what the site ships with; others can be previewed with ?palette=<id>.
 */
export const palettes = [
  { id: 'pine', name: 'Pine & Tangerine', mood: 'Warm, local, trustworthy', base: '#f2eee5', ink: '#0f2a20', accent: '#ff5a1f' },
  { id: 'navy', name: 'Navy & Lime', mood: 'Techy, fresh, confident', base: '#f3f3ee', ink: '#0e1b33', accent: '#c8f25c' },
  { id: 'plum', name: 'Plum & Saffron', mood: 'Festive, premium, Indian warmth', base: '#f7f1e8', ink: '#2a1433', accent: '#ffb21e' },
  { id: 'teal', name: 'Teal & Coral', mood: 'Calm, friendly, approachable', base: '#eef2ef', ink: '#0d3b40', accent: '#ff7a5c' },
  { id: 'graphite', name: 'Graphite & Sunflower', mood: 'Bold, modern, high contrast', base: '#f0efea', ink: '#18181b', accent: '#ffd23f' },
] as const;

export type PaletteId = (typeof palettes)[number]['id'];

/** The palette the site ships with. Change this one line to switch the whole site. */
export const activePalette: PaletteId = 'pine';
