'use client';

import { Autocomplete as BaseUIAutocomplete } from '@base-ui/react/autocomplete';
import * as React from 'react';

import type { AccentColor } from '../../colors';
import { classNames } from '../../helpers/class-names';
import { mergeClassName, mergeStyle } from '../../helpers/state-props';
import { ChevronDownIcon } from '../../icons/chevron-down';
import { Cross2Icon } from '../../icons/cross-2';
import { mapResponsive, type Responsive } from '../../props/breakpoints';
import { extractProps } from '../../props/extract-props';
import { sizePropDefs } from '../../props/layout.props';
import { marginPropDefs, type MarginProps } from '../../props/margin.props';
import type { PropsOf } from '../../props/prop-def';
import type { ButtonSize } from '../base-button/base-button.props';
import { splitPositioningProps, type PopperPositioningProps } from '../base-popper/base-popper';
import { focusInput } from '../field/field';
import { fieldControlPropDefs, fieldDefaults, type FieldVariant } from '../field/field.props';
import { IconButton } from '../icon-button/icon-button';
import { ScrollArea } from '../scroll-area/scroll-area';
import { PortalTheme } from '../theme/portal-theme';
import type { ThemeRadius } from '../theme/theme.props';
import {
  autocompleteContentPropDefs,
  autocompleteDefaults,
  type AutocompleteContentVariant,
  type AutocompleteSize,
} from './autocomplete.props';

/*
 * Base UI's Autocomplete, in Radix Themes' manner. Radix Themes has none, so
 * the parts are Base UI's, and their look is Radix's nearest: the input is
 * Field.Control's text field (its classes, so it reads the same as one) and
 * the popup is Select's content, its items without the check's room. Content
 * bundles the portal, positioner and popup, as Popover.Content does, and
 * scrolls its list in a ScrollArea, as Radix's Select does. Root holds the
 * size the input, the popup and its buttons share.
 */

const SizeContext = React.createContext<Responsive<AutocompleteSize>>(autocompleteDefaults.size);

// Root

type AutocompleteRootOwnProps = {
  /**
   * `1` to `3`, responsive: the input's and the list's, as one field's.
   * `Autocomplete.Input` and `Autocomplete.Content` can set their own.
   */
  size?: Responsive<AutocompleteSize> | undefined;
};

export type AutocompleteRootProps<ItemValue = unknown> = BaseUIAutocomplete.Root.Props<ItemValue> &
  AutocompleteRootOwnProps;

/**
 * Base UI's Autocomplete.Root: renders no element and holds the input's
 * value (`value`, `defaultValue`, `onValueChange`), the open state and the
 * `items`, which it filters by what is typed unless `filter` says otherwise
 * (`null` doesn't filter). `itemToStringValue` turns an object item into the
 * text it fills the input with. `mode` sets whether the input shows the
 * highlighted item too; `autoHighlight` highlights the first match; `limit`
 * caps how many show; `openOnInputClick` opens the list on a click. The
 * value is free text: for a choice from a list only, use a select.
 */
export function AutocompleteRoot<Items extends readonly { items: readonly unknown[] }[]>(
  props: Omit<AutocompleteRootProps<Items[number]['items'][number]>, 'items'> & { items: Items },
): React.ReactElement;
export function AutocompleteRoot<ItemValue>(
  props: Omit<AutocompleteRootProps<ItemValue>, 'items'> & {
    items?: readonly ItemValue[] | undefined;
  },
): React.ReactElement;
export function AutocompleteRoot(props: AutocompleteRootProps): React.ReactElement {
  const { size = autocompleteDefaults.size, ...rest } = props;
  return (
    <SizeContext.Provider value={size}>
      <BaseUIAutocomplete.Root {...rest} />
    </SizeContext.Provider>
  );
}

// Input

const inputPropDefs = { ...fieldControlPropDefs, ...marginPropDefs };

type AutocompleteInputOwnProps = MarginProps & {
  /** `1` to `3`, responsive. The Root's by default. */
  size?: Responsive<AutocompleteSize> | undefined;
  /** `surface` by default, as a text field. */
  variant?: FieldVariant | undefined;
  /** An accent colour for this field only; it colours the soft variant and focus ring. */
  color?: AccentColor | undefined;
  /** Corner radius for this field only; defaults to the Theme's. */
  radius?: ThemeRadius | undefined;
  /**
   * Classes for the box around the `input`, Base UI's InputGroup. A function
   * gets its state (`open`, `disabled`, …).
   */
  className?: BaseUIAutocomplete.InputGroup.Props['className'];
  /** Styles for the box around the `input`. */
  style?: BaseUIAutocomplete.InputGroup.Props['style'];
  /** `Autocomplete.Slot`s, beside the text: an icon, `Autocomplete.Clear`, `Autocomplete.Trigger`. */
  children?: React.ReactNode;
};

export interface AutocompleteInputProps
  extends
    Omit<BaseUIAutocomplete.Input.Props, keyof AutocompleteInputOwnProps>,
    AutocompleteInputOwnProps {}

/**
 * The text field: Base UI's Autocomplete.Input (an `input`) in its
 * InputGroup, a box with Field.Control's look, which the list lines up with.
 * Slots go beside the text as in a `Field.Control`. Props other than the
 * box's (`size`, `variant`, `color`, `radius`, the margins, `className`,
 * `style`) go to the `input`, and so do `ref` and `render`. Label it as a
 * field: with a `Field.Root` and `Field.Label` around the Root's parts, or
 * `aria-label`.
 */
export function AutocompleteInput(props: AutocompleteInputProps): React.ReactElement {
  const contextSize = React.useContext(SizeContext);
  const {
    children,
    size = contextSize,
    variant = fieldDefaults.variant,
    color,
    radius,
    className,
    style,
    ...rest
  } = props;
  const {
    className: boxClassName,
    style: boxStyle,
    ...inputProps
  } = extractProps(
    { ...rest, size, className: undefined, style: undefined },
    inputPropDefs,
    classNames('st-FieldControl', `st-variant-${variant}`, 'st-AutocompleteInputGroup'),
  );
  return (
    <BaseUIAutocomplete.InputGroup
      className={mergeClassName(boxClassName, className)}
      style={mergeStyle(boxStyle, style)}
      data-accent-color={color}
      data-radius={radius}
      onPointerDown={focusInput}
    >
      <BaseUIAutocomplete.Input spellCheck={false} {...inputProps} className="st-FieldInput" />
      {children}
    </BaseUIAutocomplete.InputGroup>
  );
}

// Clear and Trigger: ghost icon buttons in a slot.

/** The icon button for a field size, as Field's docs pair them: 1 up to field 2, then 2. */
function useButtonSize(): Responsive<ButtonSize> {
  const size = React.useContext(SizeContext);
  return mapResponsive(size, (item) => (item === '3' ? '2' : '1'));
}

export type AutocompleteClearProps = BaseUIAutocomplete.Clear.Props;

/**
 * Base UI's Autocomplete.Clear: empties the input, and shows only while it
 * has text (`keepMounted` keeps it, with `data-visible` when it would show).
 * A gray ghost IconButton with a cross, sized to the field, labelled "Clear"
 * unless given another `aria-label`; `render` gives it another look and
 * children another icon. Goes in an `Autocomplete.Slot`.
 */
export function AutocompleteClear(props: AutocompleteClearProps): React.ReactElement {
  const buttonSize = useButtonSize();
  const { className, children = <Cross2Icon />, ...rest } = props;
  return (
    <BaseUIAutocomplete.Clear
      aria-label="Clear"
      render={<IconButton size={buttonSize} variant="ghost" color="gray" />}
      {...rest}
      className={mergeClassName('st-AutocompleteClear', className)}
    >
      {children}
    </BaseUIAutocomplete.Clear>
  );
}

export type AutocompleteTriggerProps = BaseUIAutocomplete.Trigger.Props;

/**
 * Base UI's Autocomplete.Trigger: opens and closes the list. A gray ghost
 * IconButton with a chevron, sized to the field, labelled "Show suggestions"
 * unless given another `aria-label`; `render` gives it another look and
 * children another icon. Goes in an `Autocomplete.Slot`.
 */
export function AutocompleteTrigger(props: AutocompleteTriggerProps): React.ReactElement {
  const buttonSize = useButtonSize();
  const { className, children = <ChevronDownIcon />, ...rest } = props;
  return (
    <BaseUIAutocomplete.Trigger
      aria-label="Show suggestions"
      render={<IconButton size={buttonSize} variant="ghost" color="gray" />}
      {...rest}
      className={mergeClassName('st-AutocompleteTrigger', className)}
    >
      {children}
    </BaseUIAutocomplete.Trigger>
  );
}

// Content

const contentPropDefs = { ...autocompleteContentPropDefs, ...sizePropDefs };

type AutocompleteContentOwnProps = PropsOf<typeof sizePropDefs> &
  PopperPositioningProps & {
    /** `1` to `3`, responsive. The Root's by default. */
    size?: Responsive<AutocompleteSize> | undefined;
    /** How the highlighted item is filled: `solid` (the default) or `soft`. */
    variant?: AutocompleteContentVariant | undefined;
    /** An accent colour for this list only; it fills the highlighted item. */
    color?: AccentColor | undefined;
    /** Fill a solid highlight with step 12 of the accent, for more contrast. */
    highContrast?: boolean | undefined;
    /** The element to portal into; `document.body` by default. */
    container?: BaseUIAutocomplete.Portal.Props['container'];
    /** Keep the popup in the DOM while closed, hidden. */
    keepMounted?: boolean | undefined;
  };

export interface AutocompleteContentProps
  extends
    Omit<BaseUIAutocomplete.Popup.Props, keyof AutocompleteContentOwnProps>,
    AutocompleteContentOwnProps {}

/**
 * The popup with the suggestions, in a portal, below the input: Select's
 * content in Radix Themes, which scrolls once it is 384px tall (`maxHeight`
 * changes that) or reaches the viewport's edge. It is at least as wide as the
 * input; `width` and the other width and height props work as on Box. It
 * sits 4px below the input, aligned to its start, and keeps 10px from the
 * viewport's edges; Base UI's positioning props (`side`, `sideOffset`,
 * `align`, …) change that. `variant`, `color` and `highContrast` set how the
 * highlighted item is filled. Holds an `Autocomplete.List`, and an
 * `Autocomplete.Empty` or `Autocomplete.Status` beside it. Other props go to
 * the popup, `ref` and `render` included.
 */
export function AutocompleteContent(props: AutocompleteContentProps): React.ReactElement {
  const contextSize = React.useContext(SizeContext);
  const [
    positioning,
    {
      container,
      keepMounted,
      size = contextSize,
      variant = autocompleteDefaults.contentVariant,
      color,
      highContrast,
      className,
      style,
      children,
      ...rest
    },
  ] = splitPositioningProps(props, autocompleteDefaults);
  const own = extractProps(
    { ...rest, size, className: undefined, style: undefined },
    contentPropDefs,
    classNames(
      'st-PopperContent st-AutocompleteContent',
      `st-variant-${variant}`,
      highContrast && 'st-high-contrast',
    ),
  );
  return (
    <BaseUIAutocomplete.Portal container={container} keepMounted={keepMounted}>
      <PortalTheme className="st-AutocompleteTheme">
        <BaseUIAutocomplete.Positioner className="st-AutocompletePositioner" {...positioning}>
          <BaseUIAutocomplete.Popup
            data-accent-color={color}
            {...own}
            className={mergeClassName(own.className, className)}
            style={mergeStyle(own.style, style)}
          >
            {/* Focus stays in the input, so the viewport isn't a tab stop. */}
            <ScrollArea type="auto" scrollbars="vertical" tabIndex={-1}>
              {children}
            </ScrollArea>
          </BaseUIAutocomplete.Popup>
        </BaseUIAutocomplete.Positioner>
      </PortalTheme>
    </BaseUIAutocomplete.Portal>
  );
}

// List and its parts: Base UI's, with a class.

export type AutocompleteListProps = BaseUIAutocomplete.List.Props;

/**
 * Base UI's Autocomplete.List: the `listbox` of suggestions. A function child
 * renders each filtered item: `{(item) => <Autocomplete.Item …/>}`; for
 * groups, each group.
 */
export function AutocompleteList(props: AutocompleteListProps): React.ReactElement {
  const { className, ...rest } = props;
  return (
    <BaseUIAutocomplete.List
      {...rest}
      className={mergeClassName('st-AutocompleteList', className)}
    />
  );
}

export type AutocompleteItemProps = BaseUIAutocomplete.Item.Props;

/**
 * Base UI's Autocomplete.Item: one suggestion, a row as tall as the field,
 * filled while it is highlighted. Give it the item as its `value`, so
 * choosing it fills the input with its text. Its children sit in a row, 8px
 * apart, so an icon can go before the text.
 */
export function AutocompleteItem(props: AutocompleteItemProps): React.ReactElement {
  const { className, ...rest } = props;
  return (
    <BaseUIAutocomplete.Item
      {...rest}
      className={mergeClassName('st-AutocompleteItem', className)}
    />
  );
}

export type AutocompleteGroupProps = BaseUIAutocomplete.Group.Props;

/**
 * Base UI's Autocomplete.Group: items under an `Autocomplete.GroupLabel`.
 * Given its `items`, an `Autocomplete.Collection` inside renders them.
 */
export function AutocompleteGroup(props: AutocompleteGroupProps): React.ReactElement {
  const { className, ...rest } = props;
  return (
    <BaseUIAutocomplete.Group
      {...rest}
      className={mergeClassName('st-AutocompleteGroup', className)}
    />
  );
}

export type AutocompleteGroupLabelProps = BaseUIAutocomplete.GroupLabel.Props;

/** Base UI's Autocomplete.GroupLabel: a group's heading, in gray, as Select's Label. */
export function AutocompleteGroupLabel(props: AutocompleteGroupLabelProps): React.ReactElement {
  const { className, ...rest } = props;
  return (
    <BaseUIAutocomplete.GroupLabel
      {...rest}
      className={mergeClassName('st-AutocompleteGroupLabel', className)}
    />
  );
}

export type AutocompleteSeparatorProps = BaseUIAutocomplete.Separator.Props;

/** Base UI's Autocomplete.Separator: a rule between items or groups, as Select's. */
export function AutocompleteSeparator(props: AutocompleteSeparatorProps): React.ReactElement {
  const { className, ...rest } = props;
  return (
    <BaseUIAutocomplete.Separator
      {...rest}
      className={mergeClassName('st-AutocompleteSeparator', className)}
    />
  );
}

export type AutocompleteRowProps = BaseUIAutocomplete.Row.Props;

/** Base UI's Autocomplete.Row: a row of items, for a Root with `grid`. */
export function AutocompleteRow(props: AutocompleteRowProps): React.ReactElement {
  const { className, ...rest } = props;
  return (
    <BaseUIAutocomplete.Row {...rest} className={mergeClassName('st-AutocompleteRow', className)} />
  );
}

export type AutocompleteEmptyProps = BaseUIAutocomplete.Empty.Props;

/**
 * Base UI's Autocomplete.Empty: shows its children, in gray, when nothing
 * matches. It stays in the DOM, empty, the rest of the time, since screen
 * readers announce changes to it. Needs the Root's `items`.
 */
export function AutocompleteEmpty(props: AutocompleteEmptyProps): React.ReactElement {
  const { className, ...rest } = props;
  return (
    <BaseUIAutocomplete.Empty
      {...rest}
      className={mergeClassName('st-AutocompleteEmpty', className)}
    />
  );
}

export type AutocompleteStatusProps = BaseUIAutocomplete.Status.Props;

/**
 * Base UI's Autocomplete.Status: a message about the list, in gray, which
 * screen readers announce: loading, an error, how many results. Keep it
 * rendered and change its children; it takes no room while it has none.
 */
export function AutocompleteStatus(props: AutocompleteStatusProps): React.ReactElement {
  const { className, ...rest } = props;
  return (
    <BaseUIAutocomplete.Status
      {...rest}
      className={mergeClassName('st-AutocompleteStatus', className)}
    />
  );
}

// Unchanged

export type AutocompleteValueProps = BaseUIAutocomplete.Value.Props;

/** Base UI's Autocomplete.Value, unchanged: renders the input's value, or its children function with it. */
export const AutocompleteValue: typeof BaseUIAutocomplete.Value = BaseUIAutocomplete.Value;

export type AutocompleteCollectionProps = BaseUIAutocomplete.Collection.Props;

/** Base UI's Autocomplete.Collection, unchanged: renders a group's filtered items with its children function. */
export const AutocompleteCollection: typeof BaseUIAutocomplete.Collection =
  BaseUIAutocomplete.Collection;

/**
 * Base UI's matchers, which compare by the locale's rules (`contains`,
 * `startsWith`, `endsWith`): for a `filter`, or to filter items yourself.
 */
export const useAutocompleteFilter: typeof BaseUIAutocomplete.useFilter =
  BaseUIAutocomplete.useFilter;

/** The items the list shows now, after filtering: for a virtualized list. */
export const useAutocompleteFilteredItems: typeof BaseUIAutocomplete.useFilteredItems =
  BaseUIAutocomplete.useFilteredItems;
