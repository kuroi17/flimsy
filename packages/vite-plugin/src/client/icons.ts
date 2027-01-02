// Flimsy Studio icon set v2. 16x16 grid, 1.5px stroke, round caps and joins,
// 1.5px safe margin (live area 1.5..14.5), no fills, currentColor only.
const S = (d: string) =>
  `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const P = (...d: string[]) => d.map((x) => `<path d="${x}"/>`).join('');
const R = (x: number, y: number, w: number, h: number, rx: number) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/>`;

export const ICONS_V2: Record<string, string> = {
  // Tools
  cursor: S(P('M3 2.5l10.5 4.2-4.6 1.6-1.6 4.7z')),
  hand: S(P('M5.5 8.5V4a1 1 0 0 1 2 0v3.5', 'M7.5 7V3a1 1 0 0 1 2 0v4', 'M9.5 7.5v-3a1 1 0 0 1 2 0v5c0 2.5-1.6 4-4 4-1.6 0-2.7-.6-3.5-1.8L2.7 9.9a1 1 0 0 1 1.6-1.2l1.2 1.4')),
  text: S(P('M3.5 5V3.5h9V5', 'M8 3.5v9', 'M6.25 12.5h3.5')),
  plus: S(P('M8 3v10', 'M3 8h10')),
  minus: S(P('M3 8h10')),
  layers: S(P('M8 2.5l5.5 3-5.5 3-5.5-3z', 'M2.5 8.5l5.5 3 5.5-3', 'M2.5 11l5.5 3 5.5-3')),
  snap: S(R(1.5, 5, 13, 6, 1.5) + P('M4.5 5v2', 'M8 5v3', 'M11.5 5v2')),
  // Viewports
  desktop: S(R(1.5, 2.5, 13, 8.5, 1.5) + P('M5.5 13.5h5', 'M8 11v2.5')),
  tablet: S(R(3, 1.5, 10, 13, 1.5) + P('M7.25 11.75h1.5')),
  mobile: S(R(4.5, 1.5, 7, 13, 1.5) + P('M7.25 11.75h1.5')),
  // History and agent hand-off
  undo: S(P('M5.5 3l-3 3 3 3', 'M2.5 6H10a3.5 3.5 0 0 1 0 7H7.5')),
  redo: S(P('M10.5 3l3 3-3 3', 'M13.5 6H6a3.5 3.5 0 0 0 0 7h2.5')),
  grab: S(P('M2.5 5V3.5a1 1 0 0 1 1-1H5', 'M11 2.5h1.5a1 1 0 0 1 1 1V5', 'M13.5 11v1.5a1 1 0 0 1-1 1H11', 'M5 13.5H3.5a1 1 0 0 1-1-1V11', 'M6.5 6.25L4.75 8 6.5 9.75', 'M9.5 6.25L11.25 8 9.5 9.75')),
  prompt: S(P('M2.5 3.5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v6.5a1 1 0 0 1-1 1H8l-3 2.5V11H3.5a1 1 0 0 1-1-1z', 'M5.5 5.25L7 6.75 5.5 8.25', 'M8.5 8.25h2')),
  mic: S(R(6, 1.5, 4, 8, 2) + P('M3.5 7.5a4.5 4.5 0 0 0 9 0', 'M8 12v2.5')),
  // Chrome
  close: S(P('M4 4l8 8', 'M12 4l-8 8')),
  refresh: S(P('M13.5 8a5.5 5.5 0 1 1-1.6-3.9L13.5 5.7', 'M13.5 2.5v3.2h-3.2')),
  chevronDown: S(P('M4 6l4 4 4-4')),
  chevronUp: S(P('M4 10l4-4 4 4')),
  chevronRight: S(P('M6 4l4 4-4 4')),
  check: S(P('M3 8.5l3.25 3.25L13 5')),
  copy: S(R(5.5, 5.5, 8, 8, 1.5) + P('M10.5 5.5v-2a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2')),
  trash: S(P('M2.5 4.5h11', 'M6 4.5V3a.5.5 0 0 1 .5-.5h3a.5.5 0 0 1 .5.5v1.5', 'M4 4.5l.55 8.1a1 1 0 0 0 1 .9h4.9a1 1 0 0 0 1-.9L12 4.5')),
  code: S(P('M5.5 4.5L2 8l3.5 3.5', 'M10.5 4.5L14 8l-3.5 3.5')),
  eyedropper: S(P('M9.25 4.25l2.5 2.5', 'M10 5L4 11v2h2l6-6', 'M10 3.5l.75-.75a1.77 1.77 0 0 1 2.5 2.5L12.5 6')),
  // Layout direction
  grid: S(R(2, 2, 5, 5, 1) + R(9, 2, 5, 5, 1) + R(2, 9, 5, 5, 1) + R(9, 9, 5, 5, 1)),
  flowRow: S(P('M2.5 8h11', 'M9.5 4l4 4-4 4')),
  flowCol: S(P('M8 2.5v11', 'M4 9.5l4 4 4-4')),
  flowWrap: S(P('M2.5 4.5H11a2.5 2.5 0 0 1 0 5H5.5', 'M7.5 7.5l-2 2 2 2', 'M2.5 13.5h3')),
  // Main-axis distribution (replaces the S / C / B / E letters)
  justifyStart: S(P('M2.5 2.5v11') + R(5, 5, 2.5, 6, 0.75) + R(9.5, 5, 2.5, 6, 0.75)),
  justifyCenter: S(P('M8 2v1.5', 'M8 12.5V14') + R(4, 5, 2.5, 6, 0.75) + R(9.5, 5, 2.5, 6, 0.75)),
  justifyBetween: S(P('M1.75 2.5v11', 'M14.25 2.5v11') + R(4.25, 5, 2.5, 6, 0.75) + R(9.25, 5, 2.5, 6, 0.75)),
  justifyEnd: S(P('M13.5 2.5v11') + R(4, 5, 2.5, 6, 0.75) + R(8.5, 5, 2.5, 6, 0.75)),
  // Text alignment
  alignL: S(P('M2.5 4h11', 'M2.5 8h7', 'M2.5 12h9')),
  alignC: S(P('M2.5 4h11', 'M4.5 8h7', 'M3.5 12h9')),
  alignR: S(P('M2.5 4h11', 'M6.5 8h7', 'M4.5 12h9')),
  alignJ: S(P('M2.5 4h11', 'M2.5 8h11', 'M2.5 12h11')),
  // Per-side and per-corner toggles
  sides: S(P('M5.5 2.5h5', 'M5.5 13.5h5', 'M2.5 5.5v5', 'M13.5 5.5v5')),
  corners: S(P('M2.5 13.5V7A4.5 4.5 0 0 1 7 2.5h6.5')),
  link: S(P('M6.5 9.5l3-3', 'M7.25 4.75l1-1a2.83 2.83 0 0 1 4 4l-1 1', 'M8.75 11.25l-1 1a2.83 2.83 0 0 1-4-4l1-1')),
  // Layer types and insert presets
  component: S(P('M8 2l6 6-6 6-6-6z')),
  frame: S(P('M5 2v12', 'M11 2v12', 'M2 5h12', 'M2 11h12')),
  box: S(R(2.5, 2.5, 11, 11, 2)),
  buttonEl: S(R(1.5, 4.5, 13, 7, 3.5) + P('M6 8h4')),
  image: S(R(2.5, 2.5, 11, 11, 2) + '<circle cx="6" cy="6" r="1.25"/>' + P('M13.5 10L10.75 7.25 4 13.5')),
};

// Filled product mark: a sheet lifting off a solid base. currentColor only.
export const BRAND_MARK =
  '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 9.25 8.75 7l4.25 3.25L7.25 13.5z" fill="currentColor"/><path d="M2 6.5 8.75 3.5c.8 2.6 2.25 3.85 4.25 4.3L7 11.5C4.85 11.1 3.3 9.45 2 6.5Z" fill="var(--flimsy-mark-sheet, #ffffff)" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>';

const sun = S('<circle cx="8" cy="8" r="2.75"/>' + P('M8 1.5v1.25', 'M8 13.25v1.25', 'M1.5 8h1.25', 'M13.25 8h1.25', 'M3.4 3.4l.9.9', 'M11.7 11.7l.9.9', 'M3.4 12.6l.9-.9', 'M11.7 4.3l.9-.9'));
const moon = S(P('M13.5 9.25A5.75 5.75 0 1 1 6.75 2.5a4.5 4.5 0 0 0 6.75 6.75z'));

// ICONS keeps every pre-v2 key as an alias so existing call sites keep working.
export const ICONS: Record<string, string> = {
  ...ICONS_V2,
  sun,
  moon,
  brand: BRAND_MARK,
  ai: ICONS_V2.prompt,
  up: ICONS_V2.chevronUp,
  down: ICONS_V2.chevronDown,
  compDiamond: ICONS_V2.component,
  frameBracket: ICONS_V2.frame,
};

export interface FontOption {
  name: string;
  family: string;
  category: string;
}

export const FONTS: FontOption[] = [
    { name: 'Inter', category: 'Sans', family: "'Inter', sans-serif" },
    { name: 'Roboto', category: 'Sans', family: "'Roboto', sans-serif" },
    { name: 'Poppins', category: 'Sans', family: "'Poppins', sans-serif" },
    { name: 'Montserrat', category: 'Sans', family: "'Montserrat', sans-serif" },
    { name: 'Plus Jakarta Sans', category: 'Sans', family: "'Plus Jakarta Sans', sans-serif" },
    { name: 'Open Sans', category: 'Sans', family: "'Open Sans', sans-serif" },
    { name: 'Playfair Display', category: 'Serif', family: "'Playfair Display', serif" },
    { name: 'Merriweather', category: 'Serif', family: "'Merriweather', serif" },
    { name: 'Inria Serif', category: 'Serif', family: "'Inria Serif', serif" },
    { name: 'Fira Code', category: 'Mono', family: "'Fira Code', monospace" },
    { name: 'JetBrains Mono', category: 'Mono', family: "'JetBrains Mono', monospace" },
    { name: 'System Sans', category: 'System', family: 'system-ui, -apple-system, sans-serif' },
    { name: 'System Serif', category: 'System', family: 'Georgia, Cambria, serif' },
    { name: 'System Mono', category: 'System', family: 'ui-monospace, monospace' },
  ];
