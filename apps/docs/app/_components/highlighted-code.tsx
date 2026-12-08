import { CodeBlock, type CodeBlock as CodeBlockParts } from '@vladimirmysko/stomme';
import { toJsxRuntime } from 'hast-util-to-jsx-runtime';
import { Fragment, jsx, jsxs } from 'react/jsx-runtime';
import { codeToHast, type BundledLanguage } from 'shiki';

export type CodeLanguage = BundledLanguage;

/**
 * Code highlighted by Shiki on the server, in CodeBlock.Content. Shiki's dual
 * themes put both colours on each token as `--shiki-light` and
 * `--shiki-dark`; Stomme picks one by the nearest `.light` or `.dark`.
 */
export async function HighlightedCode({
  code,
  lang,
  ...props
}: Omit<CodeBlockParts.ContentProps, 'children'> & { code: string; lang: CodeLanguage }) {
  const tree = await codeToHast(code, {
    lang,
    themes: { light: 'github-light', dark: 'github-dark' },
    defaultColor: false,
  });
  // Its types name the global `JSX` namespace, which React 19 no longer declares.
  const element: unknown = toJsxRuntime(tree, {
    Fragment,
    jsx,
    jsxs,
    components: {
      // Shiki's `pre`, with its class, colours and lines, becomes Content.
      pre: ({ node: _node, ...pre }) => <CodeBlock.Content {...pre} {...props} />,
    },
  });
  return element as React.ReactElement;
}
