// Reads the comments in the components and puts them in custom-elements.json.

// Adds our own @keyboard tag, like: @keyboard Enter - Starts the action.
const keyboard = {
  name: 'keyboard',
  analyzePhase({ ts, node, moduleDoc }) {
    if (!ts.isClassDeclaration(node)) return;
    const rows = ts
      .getJSDocTags(node)
      .filter((tag) => tag.tagName.text === 'keyboard')
      .map((tag) => ts.getTextOfJSDocComment(tag.comment) ?? '')
      .map((text) => text.match(/^(.+?) - ([\s\S]+)$/)?.slice(1) ?? [text, ''])
      .map(([key, description]) => ({ key, description: description.replace(/\s+/g, ' ').trim() }));
    const declaration = moduleDoc.declarations.find(({ name }) => name === node.name.text);
    if (declaration && rows.length) declaration.keyboard = rows;
  },
};

// Adds our own @rule tag, like: @rule It MUST NOT open from another modal.
const rules = {
  name: 'rules',
  analyzePhase({ ts, node, moduleDoc }) {
    if (!ts.isClassDeclaration(node)) return;
    const found = ts
      .getJSDocTags(node)
      .filter((tag) => tag.tagName.text === 'rule')
      .map((tag) => (ts.getTextOfJSDocComment(tag.comment) ?? '').replace(/\s+/g, ' ').trim());
    const declaration = moduleDoc.declarations.find(({ name }) => name === node.name.text);
    if (declaration && found.length) declaration.rules = found;
  },
};

// A state that is only for the component itself has @ignore, so it stays out of the docs.
const inside = {
  name: 'inside',
  packageLinkPhase({ customElementsManifest }) {
    for (const declaration of customElementsManifest.modules.flatMap(({ declarations = [] }) => declarations)) {
      const hidden = new Set(declaration.members?.filter(({ ignore }) => ignore).map(({ name }) => name));
      if (!hidden.size) continue;
      declaration.members = declaration.members.filter(({ name }) => !hidden.has(name));
      if (declaration.attributes) declaration.attributes = declaration.attributes.filter(({ name }) => !hidden.has(name));
    }
  },
};

// Every computer reads the files in another order. Sort them, so the file only changes if a component does.
const order = {
  name: 'order',
  packageLinkPhase({ customElementsManifest }) {
    customElementsManifest.modules.sort((a, b) => (a.path < b.path ? -1 : 1));
  },
};

export default {
  globs: ['src/components/**/ana-*.js'],
  exclude: ['**/*.stories.js'],
  litelement: true,
  plugins: [keyboard, rules, inside, order],
};
