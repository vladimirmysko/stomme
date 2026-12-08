'use client';

import * as React from 'react';

import { useMergedRef } from '../../helpers/merged-ref';
import { mergeClassName } from '../../helpers/state-props';
import { CheckIcon } from '../../icons/check';
import { CopyIcon } from '../../icons/copy';
import { IconButton, type IconButtonProps } from '../icon-button/icon-button';
import { VisuallyHidden } from '../visually-hidden/visually-hidden';
import { codeBlockDefaults } from './code-block.props';

type CodeBlockCopyButtonOwnProps = {
  /**
   * The text to copy. By default, the text of the CodeBlock.Content in the
   * same CodeBlock.Root, or of the active tab's, without its line numbers.
   */
  code?: string | undefined;
  /** Called with the text once it is on the clipboard. */
  onCopy?: ((code: string) => void) | undefined;
  /** The button's accessible name. `Copy code` by default. */
  'aria-label'?: string | undefined;
  /** Announced once the code is copied. `Copied` by default. */
  copiedLabel?: string | undefined;
  /** Milliseconds the check mark shows after copying. `2000` by default. */
  copiedDuration?: number | undefined;
  /** The icon; it changes to a check mark after copying. Radix's copy icon by default. */
  children?: React.ReactNode;
};

export interface CodeBlockCopyButtonProps
  extends Omit<IconButtonProps, keyof CodeBlockCopyButtonOwnProps>, CodeBlockCopyButtonOwnProps {}

/**
 * Copies the code to the clipboard: a gray ghost IconButton, size `1`. Put it
 * in CodeBlock.Header, or straight in CodeBlock.Root to float it in the
 * corner of the code. It shows a check mark once the code is copied, and a
 * polite live region announces it.
 */
export function CodeBlockCopyButton(props: CodeBlockCopyButtonProps): React.ReactElement {
  const {
    ref,
    code,
    onCopy,
    onClick,
    className,
    children = <CopyIcon />,
    'aria-label': label = 'Copy code',
    copiedLabel = 'Copied',
    copiedDuration = codeBlockDefaults.copiedDuration,
    size = '1',
    variant = 'ghost',
    color = 'gray',
    ...rest
  } = props;
  const [copied, setCopied] = React.useState(false);
  const buttonRef = React.useRef<HTMLElement>(null);
  const mergedRef = useMergedRef(ref, buttonRef);
  const timeout = React.useRef<ReturnType<typeof setTimeout>>(undefined);

  React.useEffect(
    () => () => {
      clearTimeout(timeout.current);
    },
    [],
  );

  const handleClick: IconButtonProps['onClick'] = (event) => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    // The content in view: a hidden tab panel's stays in the DOM when it is kept mounted.
    const contents = buttonRef.current
      ?.closest('.st-CodeBlockRoot')
      ?.querySelectorAll('.st-CodeBlockContent');
    const text =
      code ??
      [...(contents ?? [])].find((content) => !content.closest('[hidden]'))?.textContent ??
      '';
    // The clipboard is missing outside secure contexts and can refuse; the
    // button then just doesn't confirm.
    const clipboard = navigator.clipboard as Clipboard | undefined;
    void clipboard?.writeText(text).then(
      () => {
        clearTimeout(timeout.current);
        setCopied(true);
        onCopy?.(text);
        timeout.current = setTimeout(() => {
          setCopied(false);
        }, copiedDuration);
      },
      () => {},
    );
  };

  return (
    <>
      <IconButton
        {...rest}
        ref={mergedRef}
        size={size}
        variant={variant}
        color={color}
        aria-label={label}
        data-copied={copied ? '' : undefined}
        className={mergeClassName('st-CodeBlockCopyButton', className)}
        onClick={handleClick}
      >
        {copied ? <CheckIcon /> : children}
      </IconButton>
      <VisuallyHidden role="status">{copied ? copiedLabel : ''}</VisuallyHidden>
    </>
  );
}
