import { css } from 'lit';

// Everything here is calculated from one colour, `--fill`. That is the colour the part already has.
// So it works in every theme and in both modes, and a theme does not need new colours.
const calculated = css`
  :host {
    /* Light that goes in at the top and comes out at the bottom. */
    --lit: color-mix(in oklab, var(--fill), white 26%);
    --deep: color-mix(in oklab, var(--fill), black var(--depth));
    --glow: color-mix(in oklab, var(--fill) 42%, transparent);
    /* The same light on glass that has no colour of its own. */
    --rim: rgb(255 255 255 / var(--rim-strength));
    --frost: color-mix(in srgb, var(--ana-color-surface-raised) var(--frost-amount), transparent);
  }
`;

const fills = {
  'ana-button': css`
    :host {
      --fill: var(--main);
    }
    :host([variant='critical']) {
      --fill: var(--ana-color-action-critical-default);
    }
    :host(:is([variant='primary'], [variant='critical'], :not([variant]))) button {
      color: var(--main-text);
    }
    :host([variant='critical']) button {
      color: var(--ana-color-action-critical-text);
    }
  `,
  'ana-switch': css`
    :host {
      --fill: var(--ana-color-selected-default);
    }
  `,
  'ana-checkbox': css`
    :host {
      --fill: var(--ana-color-selected-default);
    }
  `,
  'ana-stepper': css`
    :host {
      --fill: var(--ana-color-selected-default);
    }
  `,
};

// Glass without a colour: you see a bit of what is behind it. This is the same in both looks.
const frosted = {
  'ana-card': css`
    :host {
      border-color: var(--rim);
      background: var(--frost);
      box-shadow:
        inset 0 1px 0 var(--rim),
        0 24px 48px -24px var(--shade);
      backdrop-filter: blur(24px) saturate(1.7);
    }
  `,
  'ana-app-header': css`
    header {
      border-color: var(--rim);
      background: var(--frost);
      backdrop-filter: blur(24px) saturate(1.7);
    }
  `,
  'ana-search': css`
    .bar {
      background: color-mix(in srgb, var(--ana-color-surface-raised) 55%, transparent);
      box-shadow:
        inset 0 1px 2px var(--shade),
        inset 0 -1px 0 var(--rim);
    }
    .panel {
      border-color: var(--rim);
      background: var(--frost);
      backdrop-filter: blur(24px) saturate(1.7);
    }
  `,
  'ana-text-field': css`
    input {
      background: color-mix(in srgb, var(--ana-color-surface-default) 70%, transparent);
      box-shadow: inset 0 2px 4px -1px var(--shade);
    }
  `,
  'ana-button': css`
    :host([variant='secondary']) button {
      background: var(--frost);
      box-shadow:
        inset 0 0 0 1px var(--rim),
        inset 0 1px 0 1px var(--rim),
        0 6px 16px -8px var(--shade);
      backdrop-filter: blur(12px) saturate(1.7);
    }
  `,
};

const button = ':host(:is([variant="primary"], [variant="critical"], :not([variant])):not([disabled])) button';
const parts = {
  glass: {
    // Soft: the light is along the inside of the edge, and under the button is a shadow in its own colour.
    'ana-button': `
      ${button} {
        background:
          radial-gradient(90% 70% at 50% 118%, var(--lit), transparent),
          linear-gradient(var(--fill), var(--deep));
        box-shadow:
          inset 0 1px 1px color-mix(in oklab, var(--lit) 90%, transparent),
          inset 0 -1px 3px color-mix(in oklab, var(--lit) 80%, transparent),
          0 10px 20px -8px var(--glow);
      }
      ${button}:hover {
        background:
          radial-gradient(110% 90% at 50% 110%, var(--lit), transparent),
          linear-gradient(var(--fill), var(--deep));
      }`,
    'ana-switch': `
      :host([checked]:not([disabled])) .track {
        background: radial-gradient(90% 80% at 50% 120%, var(--lit), transparent), linear-gradient(var(--deep), var(--fill));
        box-shadow: inset 0 1px 3px var(--deep), 0 4px 10px -4px var(--glow);
      }
      .thumb { box-shadow: 0 1px 3px var(--shade), inset 0 -2px 3px rgb(0 0 0 / 0.08); }`,
    'ana-checkbox': `
      input:checked:not(:disabled) {
        background: radial-gradient(90% 80% at 50% 120%, var(--lit), transparent), linear-gradient(var(--fill), var(--deep));
        box-shadow: 0 3px 8px -3px var(--glow);
      }`,
    'ana-stepper': `.done .mark { background: radial-gradient(90% 80% at 50% 120%, var(--lit), transparent), linear-gradient(var(--fill), var(--deep)); box-shadow: 0 4px 10px -4px var(--glow); }`,
  },
  aqua: {
    // Wet: a shine with a hard edge on the top half, and light that comes out at the bottom.
    'ana-button': `
      ${button} {
        overflow: clip;
        background:
          radial-gradient(75% 60% at 50% 112%, color-mix(in oklab, var(--fill), white 52%), transparent),
          linear-gradient(var(--deep), var(--fill));
        box-shadow:
          inset 0 0 0 1px var(--deep),
          0 8px 18px -8px var(--glow);
      }
      ${button}::before {
        content: '';
        position: absolute;
        inset: 2px 3px auto;
        height: 42%;
        border-radius: calc(var(--ana-radius-md) - 2px) calc(var(--ana-radius-md) - 2px) 40% 40% / calc(var(--ana-radius-md) - 2px) calc(var(--ana-radius-md) - 2px) 6px 6px;
        background: linear-gradient(rgb(255 255 255 / 0.62), rgb(255 255 255 / 0.08));
        pointer-events: none;
      }
      ${button} .label { position: relative; }
      ${button}:hover {
        background:
          radial-gradient(90% 80% at 50% 108%, color-mix(in oklab, var(--fill), white 52%), transparent),
          linear-gradient(var(--deep), var(--fill));
      }`,
    'ana-switch': `
      .track { position: relative; }
      :host([checked]:not([disabled])) .track {
        background: radial-gradient(75% 60% at 50% 112%, color-mix(in oklab, var(--fill), white 52%), transparent), linear-gradient(var(--deep), var(--fill));
      }
      .thumb {
        background: radial-gradient(70% 45% at 50% 18%, white, transparent), linear-gradient(#fdfdfd, #cfd3da) !important;
        box-shadow: 0 1px 2px rgb(0 0 0 / 0.45);
      }`,
    'ana-checkbox': `
      input:checked:not(:disabled) {
        background: linear-gradient(rgb(255 255 255 / 0.5), rgb(255 255 255 / 0.05) 46%, transparent 47%), linear-gradient(var(--deep), var(--fill));
      }`,
    'ana-stepper': `.done .mark { background: linear-gradient(rgb(255 255 255 / 0.5), rgb(255 255 255 / 0.05) 46%, transparent 47%), linear-gradient(var(--deep), var(--fill)); }`,
  },
};

// Some people turn off see-through parts, because the text is easier to read. Then the glass is solid.
const solid = css`
  @media (prefers-reduced-transparency: reduce) {
    :host {
      --frost: var(--ana-color-surface-raised) !important;
    }
  }
`;

const sheets = new Map();
const sheet = (text) => {
  if (!sheets.has(text)) {
    const made = new CSSStyleSheet();
    made.replaceSync(text);
    sheets.set(text, made);
  }
  return sheets.get(text);
};

/** Puts the look on one component on this page. The component itself does not change. */
export function gloss(element, look) {
  const root = element.shadowRoot;
  if (!root) return;
  const name = element.localName;
  element.ownSheets ??= root.adoptedStyleSheets;
  const extra =
    look === 'off' ? [] : [calculated.cssText, fills[name]?.cssText, frosted[name]?.cssText, parts[look][name], solid.cssText].filter(Boolean);
  root.adoptedStyleSheets = [...element.ownSheets, ...extra.map(sheet)];
}
