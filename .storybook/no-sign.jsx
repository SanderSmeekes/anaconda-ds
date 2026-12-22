// Storybook shows a warning sign next to the code when a page is not about one component.
// Blocks and classes never are, and their code is complete, so the sign says nothing there.
export const NoSign = () => <style>{`[aria-label="Incomplete code snippet"] { display: none !important; }`}</style>;
