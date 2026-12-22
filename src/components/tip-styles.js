import { darkGlass } from './gloss-styles.js';
import { css } from 'lit';

const GAP = 8;

// The look, the movement and the place that ana-tooltip and ana-toggletip share.
export const tipStyles = css`
  :host {
    display: inline-block;
  }
  .tip {
    position: fixed;
    inset: auto;
    box-sizing: border-box;
    width: max-content;
    max-width: min(240px, calc(100vw - var(--ana-space-4)));
    margin: 0;
    padding: var(--ana-space-1) var(--ana-space-2);
    border: 0;
    border-radius: var(--ana-radius-sm);
    background-color: var(--ana-color-surface-inverse);
    ${darkGlass}
    color: var(--ana-color-text-inverse);
    font: var(--ana-font-weight-regular) var(--ana-font-size-sm) / var(--ana-font-line-height-sm)
      var(--ana-font-family-body);
    text-wrap: balance;
  }

  /* Grows from the control, never from nothing. Leaves faster than it came. */
  @media (prefers-reduced-motion: no-preference) {
    .tip {
      opacity: 0;
      transform: scale(var(--ana-motion-scale-enter));
      transition-property: opacity, transform, display, overlay;
      transition-duration: var(--ana-motion-duration-exit);
      transition-timing-function: var(--ana-motion-easing-out);
      transition-behavior: allow-discrete;
    }
    .tip:popover-open {
      opacity: 1;
      transform: none;
      transition-duration: var(--ana-motion-duration-enter);
    }
    @starting-style {
      .tip:popover-open {
        opacity: 0;
        transform: scale(var(--ana-motion-scale-enter));
      }
    }
    .tip[data-instant] {
      transition: none;
    }
  }
`;

/** Puts the tip above or below the control. It moves to the other side if there is no room. */
export function placeTip(tip, controlElement, placement) {
  const control = controlElement.getBoundingClientRect();
  const { offsetWidth: width, offsetHeight: height } = tip;
  const above = control.top - GAP - height;
  const below = control.bottom + GAP;
  const onTop = placement === 'top' ? above >= 0 : below + height > innerHeight && above >= 0;
  const center = control.left + control.width / 2;
  const left = Math.max(GAP, Math.min(center - width / 2, document.documentElement.clientWidth - width - GAP));
  tip.style.left = `${left}px`;
  tip.style.top = `${onTop ? above : below}px`;
  tip.style.transformOrigin = `${center - left}px ${onTop ? height + GAP : -GAP}px`;
}
