import { useRender } from '@base-ui/react/use-render';
import type * as React from 'react';

import type { AccentColor } from '../../colors';
import { classNames } from '../../helpers/class-names';
import type { Responsive } from '../../props/breakpoints';
import { extractProps } from '../../props/extract-props';
import { sizePropDefs } from '../../props/layout.props';
import { marginPropDefs, type MarginProps } from '../../props/margin.props';
import type { PropsOf } from '../../props/prop-def';
import {
  dataListDefaults,
  dataListItemPropDefs,
  dataListRootPropDefs,
  type DataListItemAlign,
  type DataListOrientation,
  type DataListSize,
  type DataListTrim,
} from './data-list.props';

/*
 * No part has state or 'use client': on the server `useRender` runs no hooks,
 * so DataList is a server component, like Callout. Base UI has no data list;
 * it is the HTML description list, `dl`, `dt` and `dd`.
 */

// Root

/*
 * The root is a Text too, as in Radix: Text's size utility shares the `size`
 * class, so `size` also sets the font size and line height.
 */
const rootPropDefs = { ...dataListRootPropDefs, ...marginPropDefs };

type DataListRootOwnProps = MarginProps & {
  /**
   * `horizontal` (the default) puts the labels in a column beside their
   * values; `vertical` puts each label above its value. Responsive.
   */
  orientation?: Responsive<DataListOrientation> | undefined;
  /** `1` to `3`, responsive: the type size and the gap between items. `2` by default. */
  size?: Responsive<DataListSize> | undefined;
  /**
   * Trim the leading above the first item (`start`), below the last (`end`)
   * or `both`, responsive, so the text lines up with the edges of the list.
   */
  trim?: Responsive<DataListTrim> | undefined;
};

export interface DataListRootProps
  extends Omit<useRender.ComponentProps<'dl'>, keyof DataListRootOwnProps>, DataListRootOwnProps {}

/** A list of labels and their values, such as the details of a record: a `dl`. */
export function DataListRoot(props: DataListRootProps): React.ReactElement {
  const {
    render,
    ref,
    orientation = dataListDefaults.orientation,
    size = dataListDefaults.size,
    ...rest
  } = props;
  return useRender({
    defaultTagName: 'dl',
    render,
    ref,
    props: extractProps({ ...rest, orientation, size }, rootPropDefs, 'st-Text st-DataListRoot'),
  });
}

// Item

type DataListItemOwnProps = {
  /**
   * How the label and the value line up: `start`, `center`, `end`,
   * `baseline` (the default in a horizontal list) or `stretch`. Responsive.
   */
  align?: Responsive<DataListItemAlign> | undefined;
};

export interface DataListItemProps
  extends Omit<useRender.ComponentProps<'div'>, keyof DataListItemOwnProps>, DataListItemOwnProps {}

/** A label and its value: a `div`, which a `dl` allows around each group. */
export function DataListItem(props: DataListItemProps): React.ReactElement {
  const { render, ref, ...rest } = props;
  return useRender({
    defaultTagName: 'div',
    render,
    ref,
    props: extractProps(rest, dataListItemPropDefs, 'st-DataListItem'),
  });
}

// Label

const labelPropDefs: Pick<typeof sizePropDefs, 'width' | 'minWidth' | 'maxWidth'> = {
  width: sizePropDefs.width,
  minWidth: sizePropDefs.minWidth,
  maxWidth: sizePropDefs.maxWidth,
};

type DataListLabelOwnProps = PropsOf<typeof labelPropDefs> & {
  /** Colour the label with step 11 of this scale instead of gray. */
  color?: AccentColor | undefined;
  /** Use step 12 instead, for more contrast. */
  highContrast?: boolean | undefined;
};

export interface DataListLabelProps
  extends
    Omit<useRender.ComponentProps<'dt'>, keyof DataListLabelOwnProps>,
    DataListLabelOwnProps {}

/**
 * The label: a `dt`, in gray. `width`, `minWidth` and `maxWidth` are
 * responsive; in a horizontal list a label is at least 120px wide unless
 * `minWidth` says otherwise.
 */
export function DataListLabel(props: DataListLabelProps): React.ReactElement {
  const { render, ref, color, highContrast, ...rest } = props;
  return useRender({
    defaultTagName: 'dt',
    render,
    ref,
    props: extractProps(
      { ...rest, 'data-accent-color': color },
      labelPropDefs,
      classNames('st-DataListLabel', highContrast && 'st-high-contrast'),
    ),
  });
}

// Value

export type DataListValueProps = useRender.ComponentProps<'dd'>;

/** The value: a `dd`, a flex row, so it can hold a badge, a link or a button beside text. */
export function DataListValue(props: DataListValueProps): React.ReactElement {
  const { render, ref, className, ...rest } = props;
  return useRender({
    defaultTagName: 'dd',
    render,
    ref,
    props: { ...rest, className: classNames('st-DataListValue', className) },
  });
}
