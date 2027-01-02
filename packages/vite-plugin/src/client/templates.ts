import { ICONS } from './icons.js';

const caret = `<span class="section-caret">${ICONS.chevronDown}</span>`;

function field(label: string, id: string, placeholder: string, tip: string, extra = ''): string {
  return `<label class="field-box" data-tip="${tip}"><span class="field-k">${label}</span><input type="text" id="${id}" class="field-input" placeholder="${placeholder}">${extra}</label>`;
}

function sideInput(tag: string, id: string, label: string): string {
  return `<label class="side-input-wrap"><span class="side-tag">${tag}</span><input type="text" class="side-input" id="${id}" placeholder="0" aria-label="${label}"></label>`;
}

function select(id: string, label: string, options: Array<[string, string]>, selected: string): string {
  const opts = options
    .map(([value, text]) => `<option value="${value}"${value === selected ? ' selected' : ''}>${text}</option>`)
    .join('');
  return `<label class="field-box select-box"><span class="field-k">${label}</span><select class="field-select" id="${id}" aria-label="${label}">${opts}</select><span class="select-caret">${ICONS.chevronDown}</span></label>`;
}

export function createDockHTML(): string {
  return `
    <span class="brand-mark" aria-hidden="true">${ICONS.brand}</span>
    <button class="dock-tool dock-btn" data-tip="Select (V or Alt+X)" aria-label="Toggle studio">${ICONS.cursor}</button>
    <div class="dock-extra" id="flimsy-dock-extra">
      <button class="dock-tool" id="flimsy-hand-tool" data-tip="Pan (H or hold Space)" aria-label="Pan canvas">${ICONS.hand}</button>
      <button class="dock-tool" id="flimsy-insert-btn" data-tip="Insert element (I)" aria-label="Insert element">${ICONS.plus}</button>
      <button class="dock-tool" id="flimsy-text-tool" data-tip="Edit text" aria-label="Edit text">${ICONS.text}</button>
      <div class="dock-divider"></div>
      <button class="dock-tool subtle-active" id="flimsy-layers-toggle" data-tip="Layers" aria-label="Toggle layers">${ICONS.layers}</button>
      <button class="dock-tool subtle-active" id="flimsy-snap-toggle" data-tip="Snap to Tailwind scale (hold Ctrl to bypass)" aria-label="Toggle snap">${ICONS.snap}</button>
      <div class="dock-divider"></div>
      <div class="dock-seg" role="group" aria-label="Preview width">
        <button class="dock-tool dock-text subtle-active" id="flimsy-vp-full" data-vp="full" data-tip="Full width">Desktop</button>
        <button class="dock-tool dock-text" id="flimsy-vp-tablet" data-vp="768" data-tip="Limit page width to 768px">768</button>
        <button class="dock-tool dock-text" id="flimsy-vp-mobile" data-vp="390" data-tip="Limit page width to 390px">390</button>
      </div>
      <div class="dock-divider"></div>
      <button class="dock-tool" id="flimsy-undo-btn" data-tip="Undo (Ctrl+Z)" aria-label="Undo" disabled>${ICONS.undo}</button>
      <button class="dock-tool" id="flimsy-redo-btn" data-tip="Redo (Ctrl+Y)" aria-label="Redo" disabled>${ICONS.redo}</button>
      <div class="dock-divider"></div>
      <button class="dock-tool" id="flimsy-grab-btn" data-tip="Copy element context (Alt+C)" aria-label="Copy element context">${ICONS.grab}</button>
      <button class="dock-tool" id="flimsy-dock-ai-btn" data-tip="Agent prompt" aria-label="Agent prompt">${ICONS.prompt}</button>
      <div class="dock-divider"></div>
      <button class="zoom-pill" id="flimsy-zoom-pill" data-tip="Zoom (Ctrl+Scroll, Ctrl+0 resets)">100%</button>
      <button class="dock-tool" id="flimsy-theme-toggle" data-tip="Theme: auto" aria-label="Switch studio theme">${ICONS.sun}</button>
    </div>
    <div class="dock-divider"></div>
    <button class="sync-status-badge" id="flimsy-dock-sync-status" data-tip="Sync changes to code (Shift+S)">
      <span class="dot"></span>
      <span class="text">In sync</span>
    </button>
  `;
}

export function createInsertPopoverHTML(): string {
  return `
    <div class="insert-header">
      <span class="pop-title">Insert</span>
      <div class="segmented seg-compact" id="flimsy-insert-pos">
        <button class="seg-btn active" data-pos="inside" data-tip="Insert inside the selection">Inside</button>
        <button class="seg-btn" data-pos="after" data-tip="Insert after the selection">After</button>
      </div>
    </div>
    <div class="insert-grid">
      <button class="insert-item" data-preset="box">
        <span class="insert-icon">${ICONS.box}</span>
        <span class="insert-label">Box</span>
      </button>
      <button class="insert-item" data-preset="text">
        <span class="insert-icon">${ICONS.text}</span>
        <span class="insert-label">Text</span>
      </button>
      <button class="insert-item" data-preset="button">
        <span class="insert-icon">${ICONS.buttonEl}</span>
        <span class="insert-label">Button</span>
      </button>
      <button class="insert-item" data-preset="image">
        <span class="insert-icon">${ICONS.image}</span>
        <span class="insert-label">Image</span>
      </button>
    </div>
  `;
}

export function createHighlightBoxHTML(): string {
  return `
    <div class="handle-rotate-stem"></div>
    <div class="handle-rotate" id="flimsy-rotate-handle" data-tip="Drag to rotate (Shift snaps to 15 deg)"></div>
    <div class="handle handle-tl" data-handle="tl"></div>
    <div class="handle handle-tc" data-handle="tc"></div>
    <div class="handle handle-tr" data-handle="tr"></div>
    <div class="handle handle-ml" data-handle="ml"></div>
    <div class="handle handle-mr" data-handle="mr"></div>
    <div class="handle handle-bl" data-handle="bl"></div>
    <div class="handle handle-bc" data-handle="bc"></div>
    <div class="handle handle-br" data-handle="br"></div>
    <div class="handle-pad" id="flimsy-pad-handle" data-tip="Drag to scrub padding"></div>
    <div class="box-tooltip">
      <span class="tag-name"></span>
      <span class="loc"></span>
    </div>
    <div class="dim-pill"></div>
  `;
}

export function createLayersPanelHTML(): string {
  return `
    <div class="rail-header">
      <span class="rail-title">Layers</span>
      <div class="rail-actions">
        <button class="icon-btn" id="flimsy-layers-insert" data-tip="Insert element (I)" aria-label="Insert element">${ICONS.plus}</button>
        <button class="icon-btn" id="flimsy-layers-refresh" data-tip="Refresh tree" aria-label="Refresh layers">${ICONS.refresh}</button>
        <button class="icon-btn" id="flimsy-layers-close" data-tip="Hide layers" aria-label="Hide layers">${ICONS.close}</button>
      </div>
    </div>
    <div class="trail" id="flimsy-trail" role="tree" aria-label="Layers"></div>
  `;
}

export function createInspectorPanelHTML(): string {
  return `
    <div class="rail-header studio-header">
      <div class="studio-header-left">
        <span class="studio-tag-badge" id="flimsy-elem-tag">Inspector</span>
        <span class="studio-loc-badge" id="flimsy-elem-loc"></span>
        <span class="instance-badge" id="flimsy-instance-badge"></span>
      </div>
      <button class="icon-btn" id="flimsy-close-btn" data-tip="Deselect (Esc)" aria-label="Deselect">${ICONS.close}</button>
    </div>

    <div class="panel-empty">
      <span class="panel-empty-icon">${ICONS.cursor}</span>
      <p class="panel-empty-title">Nothing selected</p>
      <p class="panel-empty-text">Click any element on the page, or pick one in Layers.</p>
    </div>

    <div class="panel-scroll">
      <div class="scope-bar" id="flimsy-scope-bar">
        <div class="segmented" id="seg-edit-scope">
          <button type="button" class="seg-btn active" data-scope="shared" id="flimsy-scope-shared">Shared</button>
          <button type="button" class="seg-btn" data-scope="instance" id="flimsy-scope-instance">This instance</button>
        </div>
        <div class="scope-hint" id="flimsy-scope-hint">Edits apply to all rendered instances</div>
      </div>

      <div class="prop-section variant-section">
        <div class="prop-row">
          <span class="prop-sub">Breakpoint</span>
          <div class="segmented" id="seg-variant-bp">
            <button class="seg-btn active" data-bp="" data-tip="Unprefixed styles">Base</button>
            <button class="seg-btn" data-bp="sm" data-tip="sm: 640px and up">sm</button>
            <button class="seg-btn" data-bp="md" data-tip="md: 768px and up">md</button>
            <button class="seg-btn" data-bp="lg" data-tip="lg: 1024px and up">lg</button>
          </div>
        </div>
        <div class="prop-row">
          <span class="prop-sub">State</span>
          <div class="segmented" id="seg-variant-state">
            <button class="seg-btn active" data-state="" data-tip="Default state">Default</button>
            <button class="seg-btn" data-state="hover" data-tip="Writes hover: classes">Hover</button>
            <button class="seg-btn" data-state="focus" data-tip="Writes focus: classes">Focus</button>
          </div>
          <button type="button" class="pill-toggle" id="flimsy-variant-dark" data-tip="Writes dark: classes">Dark</button>
        </div>
        <div class="variant-indicator" id="flimsy-variant-indicator">
          <span id="flimsy-variant-label">Target: md:</span>
          <button class="variant-reset-btn" id="flimsy-variant-reset" type="button">Reset to base</button>
        </div>
      </div>

      <div class="prop-section" id="flimsy-text-group">
        <label class="field-box field-text">
          <span class="field-k">Text</span>
          <input type="text" id="flimsy-text-input" class="field-input" placeholder="Double-click on the page to edit">
        </label>
      </div>

      <div class="prop-section" data-section="layout">
        <button type="button" class="section-head" aria-expanded="true"><span class="prop-label">Layout</span>${caret}</button>
        <div class="section-body">
          <div class="prop-row">
            <span class="prop-sub">Display</span>
            <div class="segmented" id="seg-flex-dir">
              <button class="seg-btn" data-class="flex" data-tip="Flexbox">Flex</button>
              <button class="seg-btn" data-class="grid" data-tip="CSS grid" aria-label="Grid">${ICONS.grid}</button>
              <button class="seg-btn" data-class="flex-row" data-auto-flex="1" data-tip="Row" aria-label="Row">${ICONS.flowRow}</button>
              <button class="seg-btn" data-class="flex-col" data-auto-flex="1" data-tip="Column" aria-label="Column">${ICONS.flowCol}</button>
              <button class="seg-btn" data-class="flex-wrap" data-auto-flex="1" data-tip="Wrap" aria-label="Wrap">${ICONS.flowWrap}</button>
            </div>
          </div>
          <div class="prop-row" id="flimsy-grid-cols-row">
            <span class="prop-sub">Columns</span>
            <div class="segmented" id="seg-grid-cols">
              <button class="seg-btn" data-class="grid-cols-1" data-auto-grid="1">1</button>
              <button class="seg-btn" data-class="grid-cols-2" data-auto-grid="1">2</button>
              <button class="seg-btn" data-class="grid-cols-3" data-auto-grid="1">3</button>
              <button class="seg-btn" data-class="grid-cols-4" data-auto-grid="1">4</button>
            </div>
          </div>
          <div class="prop-row">
            <span class="prop-sub">Distribute</span>
            <div class="segmented" id="seg-justify">
              <button class="seg-btn" data-class="justify-start" data-auto-flex="1" data-tip="Pack to start" aria-label="Justify start">${ICONS.justifyStart}</button>
              <button class="seg-btn" data-class="justify-center" data-auto-flex="1" data-tip="Center" aria-label="Justify center">${ICONS.justifyCenter}</button>
              <button class="seg-btn" data-class="justify-between" data-auto-flex="1" data-tip="Space between" aria-label="Justify between">${ICONS.justifyBetween}</button>
              <button class="seg-btn" data-class="justify-end" data-auto-flex="1" data-tip="Pack to end" aria-label="Justify end">${ICONS.justifyEnd}</button>
            </div>
          </div>
          <div class="align-row">
            <div class="align-grid" id="flimsy-align-grid" role="group" aria-label="Alignment">
              <button type="button" class="align-cell" data-align="items-start justify-start" data-tip="Top left" aria-label="Top left"></button>
              <button type="button" class="align-cell" data-align="items-start justify-center" data-tip="Top center" aria-label="Top center"></button>
              <button type="button" class="align-cell" data-align="items-start justify-end" data-tip="Top right" aria-label="Top right"></button>
              <button type="button" class="align-cell" data-align="items-center justify-start" data-tip="Center left" aria-label="Center left"></button>
              <button type="button" class="align-cell" data-align="items-center justify-center" data-tip="Center" aria-label="Center"></button>
              <button type="button" class="align-cell" data-align="items-center justify-end" data-tip="Center right" aria-label="Center right"></button>
              <button type="button" class="align-cell" data-align="items-end justify-start" data-tip="Bottom left" aria-label="Bottom left"></button>
              <button type="button" class="align-cell" data-align="items-end justify-center" data-tip="Bottom center" aria-label="Bottom center"></button>
              <button type="button" class="align-cell" data-align="items-end justify-end" data-tip="Bottom right" aria-label="Bottom right"></button>
            </div>
            <div class="align-fields">
              ${field('Gap', 'flimsy-gap-input', '0px', 'Gap between children, e.g. 16px or 4')}
              ${field('Pad X', 'flimsy-padx-input', '0px', 'Horizontal padding, e.g. 24px or 6')}
              ${field('Pad Y', 'flimsy-pady-input', '0px', 'Vertical padding, e.g. 12px or 3', `<button type="button" class="mini-toggle-btn" id="flimsy-pad-link-btn" data-tip="Edit each side" aria-label="Edit each padding side">${ICONS.sides}</button>`)}
            </div>
          </div>
          <div class="side-box-grid" id="flimsy-pad-grid">
            ${sideInput('T', 'pad-top', 'Padding top')}
            ${sideInput('R', 'pad-right', 'Padding right')}
            ${sideInput('B', 'pad-bottom', 'Padding bottom')}
            ${sideInput('L', 'pad-left', 'Padding left')}
          </div>
        </div>
      </div>

      <div class="prop-section" data-section="size">
        <button type="button" class="section-head" aria-expanded="true"><span class="prop-label">Size and position</span>${caret}</button>
        <div class="section-body">
          <div class="grid-2">
            ${field('Width', 'flimsy-width-input', 'auto', 'px, full, fit or auto')}
            ${field('Height', 'flimsy-height-input', 'auto', 'px, full, fit or auto')}
          </div>
          <div class="prop-row">
            <span class="prop-sub">Sizing</span>
            <div class="segmented" id="seg-sizing">
              <button class="seg-btn" data-class="w-fit" data-tip="Shrink to content">Hug</button>
              <button class="seg-btn" data-class="w-full" data-tip="Fill the parent">Fill</button>
              <button class="seg-btn" data-class="w-auto">Auto</button>
            </div>
          </div>
          <div class="grid-2">
            ${field('X', 'flimsy-pos-x-input', '0px', 'Horizontal offset')}
            ${field('Y', 'flimsy-pos-y-input', '0px', 'Vertical offset')}
          </div>
          <div class="prop-row">
            <span class="prop-sub">Position</span>
            <div class="segmented" id="seg-position">
              <button class="seg-btn" data-class="relative" data-tip="Offset within the normal flow">Relative</button>
              <button class="seg-btn" data-class="absolute" data-tip="Free coordinates inside the parent">Absolute</button>
            </div>
          </div>
        </div>
      </div>

      <div class="prop-section" data-section="appearance">
        <button type="button" class="section-head" aria-expanded="true"><span class="prop-label">Appearance</span>${caret}</button>
        <div class="section-body">
          <div class="grid-2">
            ${field('Radius', 'flimsy-radius-input', '0px', 'Corner radius, e.g. 12px, lg or full', `<button type="button" class="mini-toggle-btn" id="flimsy-radius-link-btn" data-tip="Edit each corner" aria-label="Edit each corner">${ICONS.corners}</button>`)}
            ${field('Rotate', 'flimsy-rotate-input', '0deg', 'Rotation in degrees')}
          </div>
          <div class="side-box-grid" id="flimsy-radius-grid">
            ${sideInput('TL', 'rad-tl', 'Radius top left')}
            ${sideInput('TR', 'rad-tr', 'Radius top right')}
            ${sideInput('BR', 'rad-br', 'Radius bottom right')}
            ${sideInput('BL', 'rad-bl', 'Radius bottom left')}
          </div>
          <div class="prop-row">
            <span class="prop-sub">Opacity</span>
            <input type="range" min="0" max="100" step="5" value="100" class="mini-slider" id="flimsy-opacity-slider" aria-label="Opacity">
            <span class="prop-val" id="flimsy-opacity-val">100%</span>
          </div>
        </div>
      </div>

      <div class="prop-section" data-section="color">
        <button type="button" class="section-head" aria-expanded="true"><span class="prop-label">Color</span>${caret}</button>
        <div class="section-body">
          <div class="segmented" id="seg-color-target">
            <button class="seg-btn active" id="flimsy-target-fill">Fill</button>
            <button class="seg-btn" id="flimsy-target-text">Text</button>
            <button class="seg-btn" id="flimsy-target-stroke">Stroke</button>
          </div>
          <button type="button" class="color-preview-trigger" id="flimsy-color-trigger" aria-label="Open color picker">
            <span class="color-preview-thumb" id="flimsy-color-thumb"></span>
            <span class="color-preview-hex" id="flimsy-color-hex-label">#1E293B</span>
            <span class="prop-val" id="flimsy-color-opacity-label">100%</span>
            <span class="select-caret">${ICONS.chevronDown}</span>
          </button>
        </div>
      </div>

      <div class="prop-section" data-section="type">
        <button type="button" class="section-head" aria-expanded="true"><span class="prop-label">Typography</span>${caret}</button>
        <div class="section-body">
          <button type="button" class="font-select-trigger" id="flimsy-font-trigger">
            <span class="field-k">Font</span>
            <span class="font-current" id="flimsy-current-font-name">Inter</span>
            <span class="select-caret">${ICONS.chevronDown}</span>
          </button>
          <div class="grid-2">
            ${select('flimsy-weight-select', 'Weight', [
              ['font-light', 'Light'],
              ['font-normal', 'Regular'],
              ['font-medium', 'Medium'],
              ['font-semibold', 'Semibold'],
              ['font-bold', 'Bold'],
              ['font-extrabold', 'Extrabold'],
            ], 'font-normal')}
            ${field('Size', 'flimsy-size-input', '16px', 'Font size, e.g. 16px, lg or 2xl')}
          </div>
          <div class="grid-2">
            ${select('seg-leading', 'Line', [
              ['leading-none', '1.0'],
              ['leading-tight', '1.25'],
              ['leading-snug', '1.375'],
              ['leading-normal', '1.5'],
              ['leading-relaxed', '1.625'],
              ['leading-loose', '2.0'],
            ], 'leading-normal')}
            ${select('seg-tracking', 'Track', [
              ['tracking-tighter', '-5%'],
              ['tracking-tight', '-2.5%'],
              ['tracking-normal', '0%'],
              ['tracking-wide', '+2.5%'],
              ['tracking-wider', '+5%'],
              ['tracking-widest', '+10%'],
            ], 'tracking-normal')}
          </div>
          <div class="grid-2 grid-align">
            <div class="segmented" id="seg-text-align">
              <button class="seg-btn" data-class="text-left" data-tip="Align left" aria-label="Align left">${ICONS.alignL}</button>
              <button class="seg-btn" data-class="text-center" data-tip="Align center" aria-label="Align center">${ICONS.alignC}</button>
              <button class="seg-btn" data-class="text-right" data-tip="Align right" aria-label="Align right">${ICONS.alignR}</button>
              <button class="seg-btn" data-class="text-justify" data-tip="Justify" aria-label="Justify">${ICONS.alignJ}</button>
            </div>
            <div class="segmented" id="seg-text-transform">
              <button class="seg-btn" data-class="normal-case" data-tip="As typed">Aa</button>
              <button class="seg-btn" data-class="uppercase" data-tip="Uppercase">AA</button>
              <button class="seg-btn" data-class="capitalize" data-tip="Capitalize">Ab</button>
            </div>
          </div>
        </div>
      </div>

      <div class="prop-section" data-section="border">
        <button type="button" class="section-head" id="flimsy-border-accordion-btn" aria-expanded="false"><span class="prop-label">Border</span><span class="section-caret" id="flimsy-border-accordion-icon">${ICONS.chevronDown}</span></button>
        <div class="section-body" id="flimsy-border-body">
          <div class="prop-row">
            <span class="prop-sub">Width</span>
            <div class="segmented" id="seg-border-width">
              <button class="seg-btn" data-class="border-0">0</button>
              <button class="seg-btn" data-class="border">1</button>
              <button class="seg-btn" data-class="border-2">2</button>
              <button class="seg-btn" data-class="border-4">4</button>
            </div>
            <button type="button" class="mini-toggle-btn" id="flimsy-border-side-btn" data-tip="Edit each side" aria-label="Edit each border side">${ICONS.sides}</button>
          </div>
          <div class="side-box-grid" id="flimsy-border-side-grid">
            ${sideInput('T', 'bdr-t', 'Border top')}
            ${sideInput('R', 'bdr-r', 'Border right')}
            ${sideInput('B', 'bdr-b', 'Border bottom')}
            ${sideInput('L', 'bdr-l', 'Border left')}
          </div>
          <div class="prop-row">
            <span class="prop-sub">Style</span>
            <div class="segmented" id="seg-border-style">
              <button class="seg-btn" data-class="border-solid">Solid</button>
              <button class="seg-btn" data-class="border-dashed">Dashed</button>
              <button class="seg-btn" data-class="border-dotted">Dotted</button>
            </div>
          </div>
        </div>
      </div>

      <div class="prop-section" data-section="effects">
        <button type="button" class="section-head" id="flimsy-effects-accordion-btn" aria-expanded="false"><span class="prop-label">Effects</span><span class="section-caret" id="flimsy-effects-accordion-icon">${ICONS.chevronDown}</span></button>
        <div class="section-body" id="flimsy-effects-body">
          <div class="prop-stack">
            <span class="prop-sub">Shadow</span>
            <div class="segmented" id="seg-shadow">
              <button class="seg-btn" data-class="shadow-none">None</button>
              <button class="seg-btn" data-class="shadow-sm">sm</button>
              <button class="seg-btn" data-class="shadow-md">md</button>
              <button class="seg-btn" data-class="shadow-lg">lg</button>
              <button class="seg-btn" data-class="shadow-xl">xl</button>
              <button class="seg-btn" data-class="shadow-inner">Inner</button>
            </div>
          </div>
          <div class="prop-row">
            <span class="prop-sub">Blur</span>
            <div class="segmented" id="seg-layer-blur">
              <button class="seg-btn" data-class="blur-none">None</button>
              <button class="seg-btn" data-class="blur-sm">sm</button>
              <button class="seg-btn" data-class="blur-md">md</button>
              <button class="seg-btn" data-class="blur-lg">lg</button>
            </div>
          </div>
          <div class="prop-row">
            <span class="prop-sub">Backdrop</span>
            <div class="segmented" id="seg-blur">
              <button class="seg-btn" data-class="backdrop-blur-none">None</button>
              <button class="seg-btn" data-class="backdrop-blur-sm">sm</button>
              <button class="seg-btn" data-class="backdrop-blur-md">md</button>
              <button class="seg-btn" data-class="backdrop-blur-lg">lg</button>
            </div>
          </div>
        </div>
      </div>

      <div class="prop-section no-divider">
        <div class="drawer-pills">
          <button type="button" class="pill-toggle" id="flimsy-ai-toggle">${ICONS.prompt}<span>Agent prompt</span></button>
          <button type="button" class="pill-toggle" id="flimsy-classes-toggle">${ICONS.code}<span>Classes</span></button>
        </div>

        <div id="flimsy-ai-drawer" class="ai-drawer">
          <p class="drawer-note">Describe the change. Flimsy copies a prompt with this element's file, line and classes for your coding agent.</p>
          <div class="drawer-row">
            <input type="text" id="flimsy-ai-input" class="clean-input" placeholder="e.g. make this a compact pill button" aria-label="Change description">
            <button type="button" id="flimsy-voice-btn" class="voice-btn" data-tip="Dictate (Alt+V)" aria-label="Dictate">${ICONS.mic}</button>
          </div>
          <div class="drawer-row">
            <button type="button" id="flimsy-ai-copy" class="action-btn">${ICONS.copy}<span>Copy prompt</span></button>
            <button type="button" id="flimsy-ai-generate" class="ghost-btn" data-tip="Match keywords to Tailwind classes locally. No model is called.">Apply</button>
          </div>
          <div id="flimsy-ai-feedback" class="drawer-feedback" role="status"></div>
        </div>

        <div id="flimsy-classes-drawer" class="classes-drawer">
          <input type="text" id="flimsy-classes-raw" class="clean-input mono" placeholder="Tailwind classes" aria-label="Tailwind classes">
        </div>
      </div>
    </div>

    <div class="sync-footer">
      <div id="flimsy-diff-box" class="diff-container"></div>
      <div class="sync-row">
        <button type="button" id="flimsy-discard-btn" class="discard-btn" data-tip="Discard unsynced changes">Reset</button>
        <button type="button" id="flimsy-sync-btn" class="sync-btn" data-tip="Write changes to source (Shift+S)">Sync to code</button>
      </div>
      <div id="flimsy-sync-status" class="sync-status" role="status"></div>
    </div>
  `;
}

export function createColorModalHTML(): string {
  return `
    <div class="pop-header">
      <span class="pop-title">Color</span>
      <button class="icon-btn" id="flimsy-color-close" aria-label="Close color picker">${ICONS.close}</button>
    </div>
    <div class="color-canvas-wrap" id="flimsy-canvas-wrap">
      <canvas class="color-canvas" id="flimsy-color-canvas" width="220" height="130"></canvas>
      <div class="canvas-thumb" id="flimsy-canvas-thumb"></div>
    </div>
    <input type="range" min="0" max="360" value="217" class="hue-slider" id="flimsy-hue-slider" aria-label="Hue">
    <input type="range" min="0" max="100" value="100" class="alpha-slider" id="flimsy-alpha-slider" aria-label="Opacity">
    <div class="pop-row">
      <button class="icon-btn" id="flimsy-eyedropper-btn" data-tip="Pick a color from the screen" aria-label="Eyedropper">${ICONS.eyedropper}</button>
      <input type="text" id="flimsy-modal-hex" class="clean-input mono upper" value="#1E293B" aria-label="Hex color">
      <span class="prop-val" id="flimsy-modal-alpha-text">100%</span>
    </div>
    <div class="pop-group" id="flimsy-tokens-section">
      <span class="pop-label">Design tokens</span>
      <div class="token-chips-grid" id="flimsy-tokens-grid"></div>
    </div>
    <div class="pop-group">
      <span class="pop-label">On this page</span>
      <div class="doc-colors-grid" id="flimsy-doc-colors"></div>
    </div>
  `;
}

export function createFontModalHTML(): string {
  return `
    <div class="pop-header">
      <span class="pop-title">Font</span>
      <button class="icon-btn" id="flimsy-font-close" aria-label="Close font list">${ICONS.close}</button>
    </div>
    <input type="text" class="clean-input" id="flimsy-font-search" placeholder="Search fonts" aria-label="Search fonts">
    <div class="font-list-scroll" id="flimsy-font-list"></div>
  `;
}
