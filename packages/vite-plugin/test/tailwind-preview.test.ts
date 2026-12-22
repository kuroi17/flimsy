import { describe, it, expect } from 'vitest';
import {
  buildPreviewRule,
  buildPreviewCssRule,
  composeVariantPrefix,
  prefixClassWithVariant,
  getClientClassCategory,
  parseRotationDeg,
  parseTranslatePx,
  parseInsetPx,
  rgbToHsv,
  hsvToRgb,
  rgbToHex,
  buildClassUpdateAction,
  extractDesignTokensFromCssVars,
  formatElementGrabContext,
} from '../src/client/tailwind-preview.js';

describe('Modular browser studio: tailwind-preview utilities', () => {
  it('resolves arbitrary font sizes and border widths ahead of color brackets', () => {
    expect(buildPreviewRule('text-[52px]')).toContain('font-size: 52px');
    expect(buildPreviewRule('text-[52px]')).not.toContain('color:');
    expect(buildPreviewRule('border-[3px]')).toContain('border-width: 3px');
    expect(buildPreviewRule('bg-[#09090b]/80')).toBe('background-color: rgba(9,9,11,0.8);');
    expect(buildPreviewRule('text-[#ffffff]')).toBe('color: #ffffff;');
    expect(buildPreviewRule('absolute')).toBe('position: absolute;');
    expect(buildPreviewRule('left-[64px]')).toBe('left: 64px;');
    expect(buildPreviewRule('translate-x-[-40px]')).toContain('--flimsy-tx: -40px');
  });

  it('classifies Tailwind utilities and parses transform/inset/color values accurately', () => {
    expect(getClientClassCategory('text-[48px]')).toBe('font-size');
    expect(getClientClassCategory('text-white')).toBe('text-color');
    expect(getClientClassCategory('absolute')).toBe('position');
    expect(getClientClassCategory('left-[24px]')).toBe('inset-left');
    expect(parseRotationDeg('p-4 rotate-[15deg]')).toBe(15);
    expect(parseTranslatePx('translate-x-[-32px] translate-y-[12px]', 'x')).toBe(-32);
    expect(parseInsetPx('absolute left-[80px] top-[20px]', 'left')).toBe(80);

    const [h, s, v] = rgbToHsv(14, 165, 233);
    const [r, g, b] = hsvToRgb(h, s, v);
    expect(rgbToHex(r, g, b)).toMatch(/^#[0-9a-f]{6}$/);

    const diff = buildClassUpdateAction('p-4 bg-white text-4xl sm:text-5xl', 'p-8 bg-zinc-950 text-[64px]');
    expect(diff.newClasses).toBe('p-8 bg-zinc-950 text-[64px]');
    expect(diff.removeClasses).toEqual(['p-4', 'bg-white', 'text-4xl', 'sm:text-5xl']);
  });

  it('composes responsive/state variant prefixes and builds live preview CSS rules', () => {
    expect(composeVariantPrefix('', '', false)).toBe('');
    expect(composeVariantPrefix('md', '', false)).toBe('md');
    expect(composeVariantPrefix('md', 'hover', true)).toBe('md:dark:hover');
    expect(prefixClassWithVariant('bg-[#0ea5e9]', 'md:hover')).toBe('md:hover:bg-[#0ea5e9]');
    expect(prefixClassWithVariant('sm:text-lg', 'md')).toBe('sm:text-lg');

    const mdRule = buildPreviewCssRule('md:bg-[#0ea5e9]');
    expect(mdRule).toContain('@media (min-width: 768px)');
    expect(mdRule).toContain('data-flimsy-preview-bp~="md"');
    expect(mdRule).toContain('background-color: #0ea5e9;');

    const hoverDarkRule = buildPreviewCssRule('dark:hover:text-[#ffffff]');
    expect(hoverDarkRule).toContain('.dark [data-flimsy-file].');
    expect(hoverDarkRule).toContain(':hover');
    expect(hoverDarkRule).toContain('data-flimsy-preview-dark="1"');
    expect(hoverDarkRule).toContain('data-flimsy-preview-state~="hover"');
    expect(hoverDarkRule).toContain('color: #ffffff;');
  });

  it('supports CSS Grid preview, semantic design token extraction, and AI grab formatting', () => {
    expect(buildPreviewRule('grid')).toBe('display: grid;');
    expect(buildPreviewRule('grid-cols-3')).toBe('grid-template-columns: repeat(3, minmax(0, 1fr));');
    expect(getClientClassCategory('grid-cols-2')).toBe('grid-cols');
    expect(buildPreviewRule('bg-primary')).toBe('background-color: var(--color-primary, var(--primary));');
    expect(buildPreviewRule('border-border')).toBe('border-color: var(--color-border, var(--border));');

    const tokens = extractDesignTokensFromCssVars([
      ['--primary', '#18181b'],
      ['--muted-foreground', '#71717a'],
      ['--color-brand', '#0ea5e9'],
      ['--color-zinc-500', '#71717a'], // raw palette scale should be skipped
      ['--random-var', '12px'],
    ]);
    expect(tokens.map((t) => t.name)).toEqual(['primary', 'muted-foreground', 'brand']);

    const grabbed = formatElementGrabContext({
      tagName: 'button',
      componentName: 'Hero',
      filePath: 'src/components/Hero.tsx',
      line: 16,
      column: 9,
      classes: 'px-6 py-3 bg-primary',
      width: 120.4,
      height: 44.2,
      snippet: '<button className="px-6 py-3 bg-primary">Get Started</button>',
    });
    expect(grabbed).toContain('Hero (<button>) — src/components/Hero.tsx:16:9');
    expect(grabbed).toContain('Box: 120x44px');
    expect(grabbed).toContain('Classes: px-6 py-3 bg-primary');
    expect(grabbed).toContain('```tsx');
  });
});
