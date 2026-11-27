import { renderElement } from '@ui-sdk/react/primitive';
import type * as React from 'react';

import type { ElementProps } from '../../helpers/element-props';
import { extractProps } from '../../props/extract-props';
import { marginPropDefs, type MarginProps } from '../../props/margin.props';
import type { PropsOf } from '../../props/prop-def';
import { spinnerDefaults, spinnerPropDefs } from './spinner.props';

const propDefs = { ...spinnerPropDefs, ...marginPropDefs };

type SpinnerOwnProps = PropsOf<typeof spinnerPropDefs> &
  MarginProps & {
    /**
     * Whether to spin (the default). With `false` the Spinner renders only its
     * children, so it can stand in for content while that content loads.
     */
    loading?: boolean | undefined;
  };

export interface SpinnerProps
  extends Omit<ElementProps<'span'>, keyof SpinnerOwnProps>, SpinnerOwnProps {}

const leaves = Array.from({ length: 8 }, (_, i) => <span key={i} className="st-SpinnerLeaf" />);

/**
 * A loading indicator in the text colour. With children, it takes their place
 * while `loading` and keeps their size, so the layout doesn't jump.
 */
export function Spinner(props: SpinnerProps): React.ReactElement {
  const { loading = true, children, ...rest } = props;
  if (!loading) return <>{children}</>;
  const spinner = <SpinnerLeaves {...rest} />;
  if (children === undefined) return spinner;
  return (
    <span className="st-SpinnerContainer">
      {/* Hidden but still laid out, so the container keeps the content's size. */}
      <span className="st-SpinnerContent" aria-hidden>
        {children}
      </span>
      <span className="st-SpinnerOverlay">{spinner}</span>
    </span>
  );
}

function SpinnerLeaves(props: Omit<SpinnerProps, 'loading' | 'children'>): React.ReactElement {
  const { render, size = spinnerDefaults.size, ...rest } = props;
  // No 'use client': `renderElement` runs no hooks. See
  // docs/decisions/0006-layout-components.md.
  return renderElement(
    'span',
    { ...extractProps({ ...rest, size }, propDefs, 'st-Spinner'), children: leaves },
    render,
  );
}
