import fs from 'node:fs';
import path from 'node:path';

export interface InitFlimsyResult {
  framework: 'nextjs' | 'vite' | 'unknown';
  configPath?: string;
  changed: boolean;
  message: string;
}

const NEXT_CONFIGS = [
  'next.config.ts',
  'next.config.mjs',
  'next.config.js',
  'next.config.cjs',
];

const VITE_CONFIGS = [
  'vite.config.ts',
  'vite.config.mts',
  'vite.config.js',
  'vite.config.mjs',
];

export function initFlimsyProject(cwd: string): InitFlimsyResult {
  for (const fname of NEXT_CONFIGS) {
    const full = path.resolve(cwd, fname);
    if (!fs.existsSync(full)) continue;

    const src = fs.readFileSync(full, 'utf-8');
    if (src.includes('withFlimsy')) {
      return {
        framework: 'nextjs',
        configPath: full,
        changed: false,
        message: `${fname} is already configured with withFlimsy().`,
      };
    }

    const isCjs = fname.endsWith('.cjs') || (/module\.exports\s*=/.test(src) && !/export\s+default\s+/.test(src));
    let nextSrc = src;

    if (isCjs) {
      nextSrc = `const { withFlimsy } = require('flimsy-dev/next');\n${nextSrc}`;
      nextSrc = nextSrc.replace(
        /module\.exports\s*=\s*([^;\n]+)(;?)/,
        'module.exports = withFlimsy($1)$2',
      );
    } else {
      nextSrc = `import { withFlimsy } from 'flimsy-dev/next';\n${nextSrc}`;
      if (/export\s+default\s+([^;\n]+)(;?)/.test(nextSrc)) {
        nextSrc = nextSrc.replace(
          /export\s+default\s+([^;\n]+)(;?)/,
          'export default withFlimsy($1)$2',
        );
      } else {
        return {
          framework: 'nextjs',
          configPath: full,
          changed: false,
          message: `Could not auto-wrap ${fname}. Wrap your exported config manually with withFlimsy(nextConfig).`,
        };
      }
    }

    if (nextSrc === src) {
      return {
        framework: 'nextjs',
        configPath: full,
        changed: false,
        message: `Could not auto-wrap ${fname}. Wrap your exported config manually with withFlimsy(nextConfig).`,
      };
    }

    fs.writeFileSync(full, nextSrc, 'utf-8');
    return {
      framework: 'nextjs',
      configPath: full,
      changed: true,
      message: `Configured ${fname} with withFlimsy(). Run \`npm run dev\` to start editing.`,
    };
  }

  for (const fname of VITE_CONFIGS) {
    const full = path.resolve(cwd, fname);
    if (!fs.existsSync(full)) continue;

    const src = fs.readFileSync(full, 'utf-8');
    if (/\bflimsy\s*\(/.test(src)) {
      return {
        framework: 'vite',
        configPath: full,
        changed: false,
        message: `${fname} is already configured with flimsy().`,
      };
    }

    let nextSrc = `import { flimsy } from 'flimsy-dev/vite';\n${src}`;
    if (/plugins\s*:\s*\[/.test(nextSrc)) {
      nextSrc = nextSrc.replace(/plugins\s*:\s*\[/, 'plugins: [flimsy(), ');
    } else if (/defineConfig\s*\(\s*\{/.test(nextSrc)) {
      nextSrc = nextSrc.replace(
        /defineConfig\s*\(\s*\{/,
        'defineConfig({\n  plugins: [flimsy()],',
      );
    } else {
      return {
        framework: 'vite',
        configPath: full,
        changed: false,
        message: `Could not auto-patch ${fname}. Add flimsy() from 'flimsy-dev/vite' to your Vite plugins array.`,
      };
    }

    fs.writeFileSync(full, nextSrc, 'utf-8');
    return {
      framework: 'vite',
      configPath: full,
      changed: true,
      message: `Configured ${fname} with flimsy(). Run your dev server and press Alt+X to inspect.`,
    };
  }

  return {
    framework: 'unknown',
    changed: false,
    message:
      'No next.config.* or vite.config.* found in this directory. Run `npx flimsy-dev dev` for zero-config Vite projects.',
  };
}
