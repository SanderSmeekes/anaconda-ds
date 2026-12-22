import { css } from 'lit';

// The look of glass, made with the tokens in `color.gloss`. In a theme without gloss they are all zero.
// Then every part here is see-through, and you see the normal colour below it.
// `--halo` is the soft light around a focus ring. Set it to `--glass-halo` when something has the focus.

const light = (part) => css`color-mix(in srgb, white calc(${part} * var(--ana-color-gloss-shine)), transparent)`;
const edge = css`color-mix(in srgb, white calc(100% * var(--ana-color-gloss-rim)), transparent)`;
const shade = css`color-mix(in srgb, black calc(100% * var(--ana-color-gloss-depth)), transparent)`;

/** For something with a colour, like the main button. The light is only at the top and the bottom, so the sides stay sharp. Set `--fill` to that colour. */
export const shine = css`
  background:
    radial-gradient(90% 70% at 50% 118%, ${light(css`100%`)}, transparent) border-box,
    linear-gradient(transparent, ${shade}) border-box,
    var(--fill);
  box-shadow:
    inset 0 2px 1px -1px ${light(css`180%`)},
    inset 0 -3px 3px -2px ${light(css`100%`)},
    0 10px 20px -8px color-mix(in srgb, var(--fill) calc(100% * var(--ana-color-gloss-glow)), transparent),
    var(--halo, 0 0 transparent);
`;

/** For navigation that stays in place while the page moves below it, like the header. Not for content. */
export const glass = css`
  border-color: color-mix(in srgb, white calc(100% * var(--ana-color-gloss-rim)), var(--ana-color-border-default));
  background: color-mix(in srgb, transparent calc(100% * var(--ana-color-gloss-clear)), var(--ana-color-surface-raised));
  backdrop-filter: var(--glass-filter);
`;

/** For a surface with content, like a card or the results of a search. You do not see through it, so the text stays easy to read. */
export const solidGlass = css`
  border-color: color-mix(in srgb, white calc(100% * var(--ana-color-gloss-rim)), var(--ana-color-border-default));
  background: var(--ana-color-surface-raised);
`;

/** The light along the top of that surface, and a very thin line around it. Put it before the shadow of the surface. */
export const topLight = css`inset 0 1px 0 ${edge}, 0 0 0 1px color-mix(in srgb, black calc(40% * var(--ana-color-gloss-depth)), transparent)`;

/** For a small light surface that you press, like the secondary button. Set `--fill` to its colour. */
export const frost = css`
  background: color-mix(
    in srgb,
    transparent calc(100% * var(--ana-color-gloss-clear)),
    color-mix(in srgb, white calc(100% * var(--ana-color-gloss-rim)), var(--fill))
  );
  box-shadow:
    inset 0 0 0 1px ${edge},
    0 1px 2px ${shade},
    0 6px 14px -8px ${shade},
    var(--halo, 0 0 transparent);
`;

/** For something you type in. It lies a bit deeper than the surface around it. Set `--fill` to its colour. */
export const well = css`
  background: var(--fill);
  box-shadow:
    inset 0 1px 2px ${shade},
    var(--halo, 0 0 transparent);
`;

/** A soft shadow below a small part, like the thumb of a switch. */
export const lift = css`0 1px 3px ${shade}`;

/** For a message or a small label with a soft colour. The edge has the colour of its text. */
export const tint = css`
  background-image: linear-gradient(color-mix(in srgb, white calc(18% * var(--ana-color-gloss-rim)), transparent), transparent);
  box-shadow:
    inset 0 0 0 1px color-mix(in srgb, currentColor calc(18% * var(--ana-color-gloss-rim)), transparent),
    inset 0 1px 0 1px ${edge};
  /* In high contrast there is no soft colour, so it gets a line. */
  @media (forced-colors: active) {
    outline: var(--ana-border-width-default) solid;
    outline-offset: calc(-1 * var(--ana-border-width-default));
  }
`;

/** The light on a small dark surface, like a tooltip. */
export const darkGlass = css`
  background-image: linear-gradient(${light(css`70%`)}, transparent 60%);
  box-shadow:
    inset 0 1px 0 ${light(css`100%`)},
    0 8px 20px -8px ${shade};
  /* In high contrast it is as light as the page, so it gets a line. */
  @media (forced-colors: active) {
    outline: var(--ana-border-width-default) solid;
    outline-offset: calc(-1 * var(--ana-border-width-default));
  }
`;

/** The shadow in its own colour, for a thin line. Set `--fill` to that colour. */
export const glow = css`0 2px 8px color-mix(in srgb, var(--fill) calc(100% * var(--ana-color-gloss-glow)), transparent)`;

/** For a button while you press it. The light goes away and the surface goes in, so the text can stay in its place. */
export const pressed = css`
  box-shadow:
    inset 0 2px 5px color-mix(in srgb, black calc(250% * var(--ana-color-gloss-depth)), transparent),
    0 2px 6px -4px color-mix(in srgb, var(--fill, transparent) calc(100% * var(--ana-color-gloss-glow)), transparent),
    var(--halo, 0 0 transparent);
`;
