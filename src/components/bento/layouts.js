// Every layout fills a rectangle, so there is never a hole. `tests/bento.mjs` checks that.
// One letter is one tile, in the order of the page: s is one place, w is two next to each other, t is two below each other,
// l is two by two, and f is the whole line.

/** Four columns. The key is the number of tiles. */
const four = {
  start: { 3: 'lww', 4: 'lsts', 5: 'lssss', 6: 'lstsww', 7: 'lssssww', 8: 'lssssssw' },
  end: { 3: 'wlw', 4: 'sslw', 5: 'sslss', 6: 'sslwww', 7: 'sslssww', 8: 'sslsswss' },
  middle: { 3: 'tlt', 4: 'tlss', 5: 'slsss', 6: 'tlssww', 7: 'slsssww', 8: 'slssssws' },
};
/** Two columns. */
const two = {
  start: { 3: 'lss', 4: 'lsts', 5: 'lssss', 6: 'lstsww', 7: 'lssssss', 8: 'lssssssw' },
  end: { 3: 'wlw', 4: 'sslw', 5: 'sslss', 6: 'sslssw', 7: 'sslssss', 8: 'sslssssw' },
  middle: { 3: 'wlw', 4: 'wlss', 5: 'wlssw', 6: 'wlssss', 7: 'wlssssw', 8: 'wlssssss' },
};

export const most = 8;

/** What does not fit in a layout goes below it, in lines that are full. */
const below = (count, columns) => {
  const lines = 's'.repeat(count - (count % columns));
  return lines + ['', 'f', 'ww', 'ssw'][count % columns];
};

/** The tiles in letters, for four columns and for two. */
export const layoutFor = (layout, count) => {
  const inLayout = Math.min(count, most);
  const shapes = (all, columns) => (count < 3 ? below(count, columns) : all[layout][inLayout] + below(count - inLayout, columns));
  if (!(layout in four)) layout = 'start';
  return { four: shapes(four, 4), two: shapes(two, 2) };
};
