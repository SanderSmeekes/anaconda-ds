// Reads the comments in the components and puts them in custom-elements.json.

import { findPlaces } from './scripts/places.mjs';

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

// Adds our own @instead tag, like: @instead ana-menu - Every option starts an action.
const instead = {
  name: 'instead',
  analyzePhase({ ts, node, moduleDoc }) {
    if (!ts.isClassDeclaration(node)) return;
    const found = ts
      .getJSDocTags(node)
      .filter((tag) => tag.tagName.text === 'instead')
      .map((tag) => (ts.getTextOfJSDocComment(tag.comment) ?? '').replace(/\s+/g, ' ').trim().match(/^(\S+) - (.+)$/)?.slice(1) ?? [])
      .map(([use, when]) => ({ use, when }));
    const declaration = moduleDoc.declarations.find(({ name }) => name === node.name.text);
    if (declaration && found.length) declaration.instead = found;
  },
};

// Adds our own @never tag, like: @never `required` and `optional` - A field is one or the other.
const never = {
  name: 'never',
  analyzePhase({ ts, node, moduleDoc }) {
    if (!ts.isClassDeclaration(node)) return;
    const found = ts
      .getJSDocTags(node)
      .filter((tag) => tag.tagName.text === 'never')
      .map((tag) => (ts.getTextOfJSDocComment(tag.comment) ?? '').replace(/\s+/g, ' ').trim().match(/^(.+?) - (.+)$/)?.slice(1) ?? [])
      .map(([what, why]) => ({ what, why }));
    const declaration = moduleDoc.declarations.find(({ name }) => name === node.name.text);
    if (declaration && found.length) declaration.never = found;
  },
};

// Looks in the code where every component is used, so nobody has to write that down.
const usedIn = {
  name: 'used-in',
  packageLinkPhase({ customElementsManifest }) {
    const places = findPlaces();
    for (const declaration of customElementsManifest.modules.flatMap(({ declarations = [] }) => declarations)) {
      if (declaration.tagName) declaration.usedIn = places.filter(({ tags }) => tags.has(declaration.tagName)).map(({ kind, name, story }) => ({ kind, name, story }));
    }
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
  plugins: [keyboard, rules, instead, never, usedIn, inside, order],
};
