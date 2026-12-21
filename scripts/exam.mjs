// A test for agents: do they make the same choices as the owner? It uses the settled cards of Hiss or Kiss.
// npm run exam                     prints the cards, without the answers. Give this to an agent.
// npm run exam -- answers.json     compares its answers, like { "delete-small-now": "hiss" }.
import { readFileSync } from 'node:fs';
import { settled } from '../src/experiments/hiss-or-kiss/settled.js';
import { situations } from '../src/experiments/hiss-or-kiss/situations.js';

const ids = Object.keys(settled);
const file = process.argv[2];

if (!file) {
  console.log(`Read CLAUDE.md and the rules of the components it names. Do not open src/experiments, docs/decisions.md or an issue on GitHub.
Say for each card if it is right for this design system: "kiss" is right, "hiss" is wrong, "depends" is in between.
Answer with only JSON, like { "${ids[0]}": "…" }.
`);
  for (const id of ids) console.log(`## ${id}\n\n${situations[id].text}\n\n\`\`\`js\n${situations[id].render}\n\`\`\`\n`);
} else {
  const answers = JSON.parse(readFileSync(file, 'utf8'));
  const wrong = ids.filter((id) => answers[id] !== settled[id].answer);
  for (const id of wrong) console.log(`✗ ${id}: the owner says ${settled[id].answer}, the agent says ${answers[id] ?? 'nothing'}`);
  console.log(`${ids.length - wrong.length} of ${ids.length} the same`);
}
