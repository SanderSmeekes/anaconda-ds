import { CodeOrSourceMdx, Markdown } from '@storybook/addon-docs/blocks';
import '../src/components/table/ana-table.js';

// The same table as everywhere else. On a phone the table scrolls, and not the page.
export const Table = ({ names, ...props }) => (
  <ana-table class={names ? 'docs-table docs-names' : 'docs-table'} label="Table" narrow="scroll">
    <table {...props} />
  </ana-table>
);

// A colour gets a dot, so you see it.
const Code = (props) =>
  /^#[0-9a-f]{6}$/.test(props.children) ? (
    <code className="docs-color">
      <span style={{ background: props.children }} />
      {props.children}
    </code>
  ) : (
    <CodeOrSourceMdx {...props} />
  );

// A cell with only the name of a token is something to copy. Those names are long, so their column is wider.
const Cell = ({ children, ...props }) => {
  const parts = [children].flat().filter((part) => typeof part !== 'string' || part.trim());
  return (
    <td {...props} className={parts.length === 1 && parts[0]?.type ? 'docs-name' : undefined}>
      {children}
    </td>
  );
};

/** Text from a Markdown file. Every page of docs uses this, so they all look the same. */
export const Text = ({ children }) => <Markdown options={{ overrides: { code: Code, table: Table, td: Cell } }}>{children}</Markdown>;
