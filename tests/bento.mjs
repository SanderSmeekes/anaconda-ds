// Puts every layout of ana-bento in a grid, the same way as the browser does, and looks for holes. It needs no browser.
import { layoutFor } from '../src/components/bento/layouts.js';

const sizes = { s: [1, 1], w: [2, 1], t: [1, 2], l: [2, 2] };
const errors = [];
for (const layout of ['start', 'middle', 'end']) {
  for (let count = 1; count <= 20; count += 1) {
    for (const [name, columns] of [['four', 4], ['two', 2]]) {
      const shapes = layoutFor(layout, count)[name];
      const what = `${layout} with ${count} tiles in ${name} columns (${shapes})`;
      const taken = new Set();
      let place = 0;
      if (shapes.length !== count) errors.push(`${what}: has ${shapes.length} tiles`);
      for (const shape of shapes) {
        const [width, height] = shape === 'f' ? [columns, 1] : sizes[shape];
        const cells = (start) => Array.from({ length: width * height }, (_, index) => start + (index % width) + columns * Math.floor(index / width));
        while ((place % columns) + width > columns || cells(place).some((cell) => taken.has(cell))) place += 1;
        cells(place).forEach((cell) => taken.add(cell));
      }
      if (taken.size !== Math.max(...taken) + 1 || taken.size % columns) errors.push(`${what}: has a hole`);
    }
  }
}
if (errors.length) {
  console.error(errors.map((error) => `✗ ${error}`).join('\n'));
  process.exit(1);
}
console.log('✓ No layout of ana-bento has a hole');
