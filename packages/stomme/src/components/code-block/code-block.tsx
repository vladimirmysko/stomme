import { useRender } from '@base-ui/react/use-render';
import type * as React from 'react';

import { classNames } from '../../helpers/class-names';
import type { Responsive } from '../../props/breakpoints';
import { extractProps } from '../../props/extract-props';
import { marginPropDefs, type MarginProps } from '../../props/margin.props';
import {
  codeBlockDefaults,
  codeBlockRootPropDefs,
  type CodeBlockSize,
  type CodeBlockVariant,
} from './code-block.props';

/*
 * Every part here runs on the server: the root's size sets custom properties
 * the parts read, as Callout's does. Only the copy button is a client
 * component; it finds the code to copy through the DOM, not through context.
 *
 * Stomme doesn't highlight code. Content takes plain text, or the `code`
 * element a highlighter such as Shiki renders, and styles the conventions
 * those share: a span per line (`.line` from Shiki, `[data-line]` from
 * rehype-pretty-code), highlighted lines and words, diff lines, and the
 * `--shiki-light` / `--shiki-dark` colours of Shiki's dual themes.
 */

// Root

const rootPropDefs = { ...codeBlockRootPropDefs, ...marginPropDefs };

type CodeBlockRootOwnProps = MarginProps & {
  /** `1` to `3`, responsive: the type size, padding and radius. `2` by default. */
  size?: Responsive<CodeBlockSize> | undefined;
  /** `surface` (a tint with a border, the default), `soft` (a stronger tint) or `outline`. */
  variant?: CodeBlockVariant | undefined;
};

export interface CodeBlockRootProps
  extends
    Omit<useRender.ComponentProps<'figure'>, keyof CodeBlockRootOwnProps>,
    CodeBlockRootOwnProps {}

/** A block of code with an optional header: a `figure`, whose caption is CodeBlock.Title. */
export function CodeBlockRoot(props: CodeBlockRootProps): React.ReactElement {
  const {
    render,
    ref,
    size = codeBlockDefaults.size,
    variant = codeBlockDefaults.variant,
    ...rest
  } = props;
  return useRender({
    defaultTagName: 'figure',
    render,
    ref,
    props: extractProps(
      { ...rest, size },
      rootPropDefs,
      classNames('st-CodeBlockRoot', `st-variant-${variant}`),
    ),
  });
}

// Header

export type CodeBlockHeaderProps = useRender.ComponentProps<'div'>;

/** A bar above the code for the title and controls such as CodeBlock.CopyButton: a `div`. */
export function CodeBlockHeader(props: CodeBlockHeaderProps): React.ReactElement {
  const { render, ref, className, ...rest } = props;
  return useRender({
    defaultTagName: 'div',
    render,
    ref,
    props: { ...rest, className: classNames('st-CodeBlockHeader', className) },
  });
}

// Title

export type CodeBlockTitleProps = useRender.ComponentProps<'figcaption'>;

/**
 * A file name or a label, truncated to one line: the `figcaption` of the root,
 * so it names the code for assistive technology. Put it in CodeBlock.Header.
 */
export function CodeBlockTitle(props: CodeBlockTitleProps): React.ReactElement {
  const { render, ref, className, ...rest } = props;
  return useRender({
    defaultTagName: 'figcaption',
    render,
    ref,
    props: { ...rest, className: classNames('st-CodeBlockTitle', className) },
  });
}

// Content

type CodeBlockContentOwnProps = {
  /**
   * The code: a string, which is split into lines, or a `code` element of
   * lines from a highlighter, such as the one Shiki renders.
   */
  children?: React.ReactNode;
  /** Number the lines. The numbers can't be selected and aren't copied. */
  lineNumbers?: boolean | undefined;
  /**
   * Lines to highlight, counted from 1, when the code is a string. A
   * highlighter marks them itself: Shiki's `highlighted` class or
   * rehype-pretty-code's `data-highlighted-line`.
   */
  highlightLines?: readonly number[] | undefined;
  /** Wrap long lines instead of scrolling sideways. */
  wrap?: boolean | undefined;
};

export interface CodeBlockContentProps
  extends
    Omit<useRender.ComponentProps<'pre'>, keyof CodeBlockContentOwnProps>,
    CodeBlockContentOwnProps {}

/**
 * The code: a `pre` that scrolls when the code is wider or taller than it
 * (give it a `maxHeight` in `style`). It is in the tab order, so the keyboard
 * can scroll it, as WCAG asks of a scrolling region.
 */
export function CodeBlockContent(props: CodeBlockContentProps): React.ReactElement {
  const { render, ref, className, style, children, lineNumbers, highlightLines, wrap, ...rest } =
    props;
  let content = children;
  let digits = 2;
  if (typeof children === 'string') {
    // A final newline ends the last line; it doesn't start another.
    const lines = children.replace(/\r\n?/g, '\n').replace(/\n$/, '').split('\n');
    const highlighted = new Set(highlightLines);
    digits = Math.max(digits, String(lines.length).length);
    content = (
      <code>
        {lines.flatMap((line, index) => [
          index > 0 && '\n',
          // Lines don't move, so their place is a stable key.
          <span
            key={index}
            data-line=""
            data-highlighted-line={highlighted.has(index + 1) ? '' : undefined}
          >
            {line}
          </span>,
        ])}
      </code>
    );
  }
  return useRender({
    defaultTagName: 'pre',
    render,
    ref,
    props: {
      tabIndex: 0,
      ...rest,
      className: classNames(
        'st-CodeBlockContent',
        lineNumbers && 'st-line-numbers',
        wrap && 'st-wrap',
        className,
      ),
      style: lineNumbers ? { '--code-block-line-number-digits': digits, ...style } : style,
      children: content,
    },
  });
}
