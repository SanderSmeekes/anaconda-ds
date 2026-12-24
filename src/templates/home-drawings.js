import { html, svg } from 'lit';

// Every drawing here is made for one tile, with the colours of the theme. The text of the tile says the same, so a screen reader skips them.

/** The day runs from 7:05 to 21:35, so low water is in the middle. All times are in hours. */
const day = { start: 7 + 5 / 60, length: 14.5, low: 14 + 20 / 60, wave: 12.5 };
const across = (time) => (time - day.start) / day.length;
const level = (time) => (1 - Math.cos(((time - day.low) / day.wave) * 2 * Math.PI)) / 2;
// 0 is the top of the drawing and 1 the bottom.
const down = (time) => 0.86 - 0.72 * level(time);
const place = (time) => `inset-inline-start: ${across(time) * 100}%; top: ${down(time) * 100}%`;

export const tide = ({ now }) => {
  const points = Array.from({ length: 73 }, (_, index) => {
    const time = day.start + (index / 72) * day.length;
    return `${(across(time) * 1000).toFixed(1)} ${(down(time) * 1000).toFixed(1)}`;
  });
  return html`
    <div slot="media-end" class="tide" aria-hidden="true">
      <svg viewBox="0 0 1000 1000" preserveAspectRatio="none">
        <defs>
          <linearGradient id="tide-light" x1="0" x2="0" y1="0" y2="1">
            <stop class="light" offset="0" />
            <stop class="light end" offset="0.6" />
          </linearGradient>
        </defs>
        <path class="water" d=${`M${points.join('L')}V1000H0Z`} />
        <path fill="url(#tide-light)" d=${`M${points.join('L')}V1000H0Z`} />
      </svg>
      <span class="now" style=${place(now)}></span>
      <span class="ana-text-sm-semibold now-text" style=${place(now)}>Now</span>
      <span class="ana-text-sm-semibold low-text" style=${place(day.low)}>14:20</span>
    </div>
  `;
};

const point = (radius, angle) => `${(200 + radius * Math.sin(angle)).toFixed(1)} ${(470 - radius * Math.cos(angle)).toFixed(1)}`;

/** A cockle from very close by. Every rib is a slice, and every ring goes a bit out on the middle of a rib. */
export const cockle = () => {
  const ribs = 19;
  const slice = 2.5 / ribs;
  const ring = (radius) => {
    let path = `M${point(radius, -1.25)}`;
    for (let rib = 0; rib < ribs; rib += 1) {
      const start = -1.25 + rib * slice;
      path += `Q${point(radius * 1.045, start + slice / 2)} ${point(radius, start + slice)}`;
    }
    return path;
  };
  return html`
    <div slot="media-end" class="cockle" aria-hidden="true">
      <svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMin slice">
        <path class="shell" d=${`${ring(440)}L200 470Z`} />
        ${Array.from({ length: ribs }, (_, rib) => {
          const start = -1.25 + rib * slice;
          return svg`<path class="rib" d=${`M200 470L${point(440, start + slice * 0.55)}L${point(440, start + slice)}Z`} />`;
        })}
        ${[130, 165, 200, 235, 262, 315, 372, 418].map((radius) => svg`<path class="ring" d=${ring(radius)} />`)}
        ${[288, 344, 396].map((radius) => svg`<path class="ring winter" d=${ring(radius)} />`)}
        <path class="ring edge" d=${ring(440)} />
      </svg>
    </div>
  `;
};

/** The moon on five nights. `light` is how much of it you see, from 0 to 1. */
export const moons = (nights) => html`
  <div class="moons" aria-hidden="true">
    ${nights.map(
      (light) => html`
        <svg viewBox="0 0 24 24">
          <circle class="dark-side" cx="12" cy="12" r="11" />
          <path class="light-side" d=${`M12 1A11 11 0 0 1 12 23A${(11 * Math.abs(2 * light - 1)).toFixed(2)} 11 0 0 ${light > 0.5 ? 1 : 0} 12 1Z`} />
        </svg>
      `,
    )}
  </div>
`;

// One letter is one stitch. An x is the new wool.
const mend = ['.....xx....x..', '...xxxxxxxxx..', '..xxxxxxxxxxx.', '..xxxxxxxxxx..', '.xxxxxxxxxxxx.', '..xxxxxxxxxxx.', '...xxxxxxxx...', '....xx.xxx....'];
const stitch = 'M0 0C1 7 6 11 10 14V25C5 22 0 18 0 11Z';

/** Wool from very close by, with a repair in another colour. */
export const knit = () => {
  const rows = 14;
  const columns = 26;
  return html`
    <div slot="media-end" class="knit" aria-hidden="true">
      <svg viewBox="0 0 520 210" preserveAspectRatio="xMidYMid slice">
        ${Array.from({ length: rows * columns }, (_, index) => {
          const row = Math.floor(index / columns);
          const column = index % columns;
          const isNew = mend[row - 3]?.[column - 6] === 'x';
          return svg`<g class=${isNew ? 'new' : 'old'} transform=${`translate(${column * 20} ${row * 15 - 8})`}>
            <path d=${stitch} /><path class="right" d=${stitch} transform="translate(20 0) scale(-1 1)" />
          </g>`;
        })}
      </svg>
    </div>
  `;
};
