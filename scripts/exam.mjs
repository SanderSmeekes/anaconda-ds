// A test for agents: do they make the same choices as the owner? It uses the settled cards of Hiss or Kiss.
// npm run exam                     prints the cards, without the answers. Give this to an agent.
// npm run exam -- answers.json     compares its answers, like { "delete-small-now": "hiss" }.
import { readFileSync } from 'node:fs';
import { pairs } from '../src/experiments/hiss-or-kiss/pairs.js';
import { settled } from '../src/experiments/hiss-or-kiss/settled.js';
import { situations } from '../src/experiments/hiss-or-kiss/situations.js';

const ids = Object.keys(settled);
const file = process.argv[2];

if (!file) {
  console.log(`Read CLAUDE.md and the rules of the components it names. Do not open src/experiments, docs/decisions.md or an issue on GitHub.
Say for each card if it is right for this design system: "kiss" is right, "hiss" is wrong, "depends" is in between.
Some cards have two versions of a page. Then answer "left", "right" or "depends".
Answer with only JSON, like { "${ids[0]}": "…" }.
`);
  for (const id of ids.filter((one) => pairs[one])) console.log(`## ${id}\n\n${pairs[id].ask} ${pairs[id].place}\n\n- left: ${pairs[id].left.name}\n- right: ${pairs[id].right.name}\n`);
  for (const id of ids.filter((one) => situations[one])) console.log(`## ${id}\n\n${situations[id].text}\n\n\`\`\`js\n${situations[id].render}\n\`\`\`\n`);
} else {
  const answers = JSON.parse(readFileSync(file, 'utf8'));
  const wrong = ids.filter((id) => answers[id] !== settled[id].answer);
  for (const id of wrong) console.log(`✗ ${id}: the owner says ${settled[id].answer}, the agent says ${answers[id] ?? 'nothing'}`);
  console.log(`${ids.length - wrong.length} of ${ids.length} the same`);
}
