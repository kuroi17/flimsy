import { injectSourceLocations } from 'flimsy-core';

interface WebpackLoaderContext {
  resourcePath: string;
  getOptions?: () => {
    rootDir?: string;
    injectClientBootstrap?: boolean;
    apiUrl?: string;
  };
}

function buildInlineClientBootstrap(apiUrl: string): string {
  const scriptUrl = apiUrl.replace(/\/$/, '') + '/@flimsy/client.js';
  return `\nif (typeof window !== 'undefined' && typeof document !== 'undefined' && !window.__FLIMSY_NEXT_BOOTSTRAPPED__) { window.__FLIMSY_NEXT_BOOTSTRAPPED__ = true; var __flimsyEl = document.createElement('script'); __flimsyEl.type = 'module'; __flimsyEl.src = ${JSON.stringify(scriptUrl)}; (document.head || document.documentElement).appendChild(__flimsyEl); }\n`;
}

/**
 * Webpack / Turbopack pre-loader that stamps `data-flimsy-*` source coordinates
 * onto JSX/TSX elements during Next.js development builds only.
 * Under Turbopack, also auto-injects the Flimsy client studio loader into App Router
 * `layout.tsx`, Pages Router `_app.tsx`, or `'use client'` modules.
 */
function flimsyNextLoader(this: WebpackLoaderContext, source: string): string {
  const resourcePath = this?.resourcePath || '';
  if (!resourcePath || resourcePath.includes('node_modules')) {
    return source;
  }

  const opts = typeof this?.getOptions === 'function' ? this.getOptions() : {};
  const rootDir = opts?.rootDir || process.cwd();
  const result = injectSourceLocations(source, resourcePath, { rootDir });
  let output = result.code;

  if (opts?.injectClientBootstrap) {
    const apiUrl = opts.apiUrl || 'http://127.0.0.1:4193';
    const scriptUrl = apiUrl.replace(/\/$/, '') + '/@flimsy/client.js';
    const isAppLayout = /(?:^|[\\/])layout\.[jt]sx$/i.test(resourcePath);
    const isPagesApp = /(?:^|[\\/])_app\.[jt]sx$/i.test(resourcePath);
    const isUseClient = /^\s*['"]use client['"]\s*;?/.test(source);

    if (isAppLayout && /<\/body>/i.test(output) && !output.includes('/@flimsy/client.js')) {
      output = output.replace(
        /<\/body>/i,
        `<script type="module" src="${scriptUrl}" async /></body>`
      );
    } else if ((isPagesApp || isUseClient) && !output.includes('__FLIMSY_NEXT_BOOTSTRAPPED__')) {
      output += buildInlineClientBootstrap(apiUrl);
    }
  }

  return output;
}

module.exports = flimsyNextLoader;
