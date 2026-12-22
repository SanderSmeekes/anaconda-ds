// What a file is, and how to say it to people.

const names = { 'image/jpeg': 'JPG', 'image/png': 'PNG', 'image/webp': 'WebP', 'image/svg+xml': 'SVG', 'application/pdf': 'PDF', 'text/csv': 'CSV', 'image/*': 'an image', 'video/*': 'a video', 'audio/*': 'a sound' };
const parts = (accept) => accept.toLowerCase().split(',').map((part) => part.trim()).filter(Boolean);

/** If a file is right for `accept`. A browser only checks this when someone chooses a file, and not when they drop it. */
export const fits = ({ name, type }, accept) => {
  const list = parts(accept);
  if (!list.length) return true;
  return list.some((part) => {
    if (part.startsWith('.')) return name.toLowerCase().endsWith(part);
    if (part.endsWith('/*')) return type.startsWith(part.slice(0, -1));
    return type === part;
  });
};

/** What `accept` allows, in words, like "JPG or PNG". */
export const kindsIn = (accept) => {
  const list = parts(accept).map((part) => names[part] ?? part.replace(/^(\.|.*\/)/, '').toUpperCase());
  return new Intl.ListFormat('en', { type: 'disjunction' }).format([...new Set(list)]);
};

/** The size of a file, like "1.2 MB". */
export const sizeText = (bytes) => {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1).replace('.0', '')} MB`;
};
