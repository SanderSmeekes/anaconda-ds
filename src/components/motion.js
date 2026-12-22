// Movement that needs the size of a part, so CSS cannot do it alone.

export const lessMotion = matchMedia('(prefers-reduced-motion: reduce)');

/** The time and the easing for something that moves, from the tokens. With `bounce`, it goes a little too far and comes back. A build can write the time in seconds, to make it shorter. */
export const movement = (element, bounce = false) => {
  const tokens = getComputedStyle(element);
  const time = tokens.getPropertyValue(bounce ? '--ana-motion-duration-spring' : '--ana-motion-duration-move').trim();
  return {
    // Something that is already gone from the page has no tokens, so it does not move.
    duration: (parseFloat(time) || 0) * (time.endsWith('ms') ? 1 : 1000),
    easing: tokens.getPropertyValue(bounce ? '--ana-motion-easing-spring' : '--ana-motion-easing-out') || 'linear',
  };
};

/**
 * Lets the mark of a choice slide from the old option to the new one. The mark is the `::after` of the option, so without movement it is just there.
 * `before` is the place of the old option, from `getBoundingClientRect`.
 */
export const slideFrom = (before, option) => {
  if (!before || !option || lessMotion.matches) return;
  const now = option.getBoundingClientRect();
  const { top, right, bottom, left } = getComputedStyle(option, '::after');
  // `calc` with the place it already has, so the mark can also be a bit outside the option.
  const move = (side, distance) => `calc(${side} + ${distance}px)`;
  option.animate(
    {
      top: [move(top, before.top - now.top), top],
      right: [move(right, now.right - before.right), right],
      bottom: [move(bottom, now.bottom - before.bottom), bottom],
      left: [move(left, before.left - now.left), left],
    },
    { ...movement(option), pseudoElement: '::after' },
  );
};
