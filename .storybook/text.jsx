import { CodeOrSourceMdx, Markdown } from '@storybook/addon-docs/blocks';

// A table can be wider than a phone. Then the table scrolls, and not the page.
export const Table = (props) => (
  <div className="docs-table" tabIndex={0}>
    <table {...props} />
  </div>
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

/** Text from a Markdown file. Every page of docs uses this, so they all look the same. */
export const Text = ({ children }) => <Markdown options={{ overrides: { code: Code, table: Table } }}>{children}</Markdown>;
