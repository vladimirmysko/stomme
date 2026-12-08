'use client';

import { Combobox as BaseUICombobox } from '@base-ui/react/combobox';
import * as React from 'react';

import type { AccentColor } from '../../colors';
import { classNames } from '../../helpers/class-names';
import { mergeClassName, mergeStyle } from '../../helpers/state-props';
import { ThickCheckIcon } from '../../helpers/thick-icons';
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
  comboboxContentPropDefs,
  comboboxDefaults,
  comboboxInputGroupPropDefs,
  type ComboboxContentVariant,
  type ComboboxSize,
} from './combobox.props';

/*
 * Base UI's Combobox, in Radix Themes' manner. Radix Themes has none, so the
 * parts are Base UI's, and their look is Radix's nearest: the input is
 * Field.Control's text field (its classes, so it reads the same as one) and
 * the popup is Select's content, with its check before the selected item.
 * Content bundles the portal, positioner and popup, as Popover.Content does,
 * and scrolls its list in a ScrollArea, as Radix's Select does. Root holds
 * the size the input, the chips, the popup and its buttons share.
 * Autocomplete is its sibling for free text, and reads the same.
 */

const SizeContext = React.createContext<Responsive<ComboboxSize>>(comboboxDefaults.size);

/** Whether an Input is inside an InputGroup, so it needn't render its own. */
const InputGroupContext = React.createContext(false);

// Root

type ComboboxRootOwnProps = {
  /**
   * `1` to `3`, responsive: the input's, the chips' and the list's, as one
   * field's. `Combobox.InputGroup`, `Combobox.Input` and `Combobox.Content`
   * can set their own.
   */
  size?: Responsive<ComboboxSize> | undefined;
};

export type ComboboxRootProps<
  Value,
  Multiple extends boolean | undefined = false,
  Item = Value,
> = BaseUICombobox.Root.Props<Value, Multiple, Item> & ComboboxRootOwnProps;

/**
 * Base UI's Combobox.Root: renders no element and holds the selected value
 * (`value`, `defaultValue`, `onValueChange`; an array with `multiple`), the
 * input's text (`inputValue`, …), the open state and the `items`, which it
 * filters by what is typed unless `filter` says otherwise (`null` doesn't
 * filter). Items can be strings, `{ value, label }` objects, other objects
 * with `itemToStringLabel` and `isItemEqualToValue`, or a
 * `Combobox.createItems` collection. `name` submits the value with a form.
 * Unlike an Autocomplete, the value is one of the items: typing only
 * filters.
 */
export function ComboboxRoot<Value, Multiple extends boolean | undefined = false, Item = Value>(
  props: ComboboxRootProps<Value, Multiple, Item>,
): React.ReactElement {
  const { size = comboboxDefaults.size, ...rest } = props;
  return (
    <SizeContext.Provider value={size}>
      <BaseUICombobox.Root {...rest} />
    </SizeContext.Provider>
  );
}

// InputGroup and Input

const inputGroupPropDefs = {
  ...fieldControlPropDefs,
  ...comboboxInputGroupPropDefs,
  ...marginPropDefs,
};

type ComboboxInputGroupOwnProps = MarginProps & {
  /** `1` to `3`, responsive. The Root's by default. */
  size?: Responsive<ComboboxSize> | undefined;
  /** `surface` by default, as a text field. */
  variant?: FieldVariant | undefined;
  /** An accent colour for this field only; it colours the soft variant, the chips and the focus ring. */
  color?: AccentColor | undefined;
  /** Corner radius for this field only; defaults to the Theme's. */
  radius?: ThemeRadius | undefined;
};

export interface ComboboxInputGroupProps
  extends
    Omit<BaseUICombobox.InputGroup.Props, keyof ComboboxInputGroupOwnProps>,
    ComboboxInputGroupOwnProps {}

/**
 * The field's box, Base UI's InputGroup with Field.Control's look, which the
 * list lines up with. It holds a `Combobox.Input`, or `Combobox.Chips` with
 * the input in them, and `Combobox.Slot`s beside them. With chips, it grows
 * to fit them as they wrap. `Combobox.Input` renders one of its own when it
 * isn't inside one, so this is needed only for chips.
 */
export function ComboboxInputGroup(props: ComboboxInputGroupProps): React.ReactElement {
  const contextSize = React.useContext(SizeContext);
  const {
    size = contextSize,
    variant = fieldDefaults.variant,
    color,
    radius,
    className,
    style,
    children,
    ...rest
  } = props;
  const own = extractProps(
    { ...rest, size, className: undefined, style: undefined },
    inputGroupPropDefs,
    classNames('st-FieldControl', `st-variant-${variant}`, 'st-ComboboxInputGroup'),
  );
  return (
    <BaseUICombobox.InputGroup
      data-accent-color={color}
      data-radius={radius}
      onPointerDown={focusInput}
      {...own}
      className={mergeClassName(own.className, className)}
      style={mergeStyle(own.style, style)}
    >
      <InputGroupContext.Provider value>{children}</InputGroupContext.Provider>
    </BaseUICombobox.InputGroup>
  );
}

type ComboboxInputOwnProps = ComboboxInputGroupOwnProps & {
  /**
   * Classes for the box around the `input`, when it renders its own. A
   * function gets its state (`open`, `disabled`, …).
   */
  className?: BaseUICombobox.InputGroup.Props['className'];
  /** Styles for the box around the `input`, when it renders its own. */
  style?: BaseUICombobox.InputGroup.Props['style'];
  /** `Combobox.Slot`s, beside the text: an icon, `Combobox.Clear`, `Combobox.Trigger`. */
  children?: React.ReactNode;
};

export interface ComboboxInputProps
  extends Omit<BaseUICombobox.Input.Props, keyof ComboboxInputOwnProps>, ComboboxInputOwnProps {}

/**
 * The text field: Base UI's Combobox.Input (an `input`), which filters the
 * list as you type. On its own it renders a `Combobox.InputGroup` around it,
 * and its children, the slots, go beside the text, as in a `Field.Control`;
 * the box's props (`size`, `variant`, `color`, `radius`, the margins,
 * `className`, `style`) go there and the rest to the `input`, `ref` and
 * `render` included. Inside a `Combobox.InputGroup` or `Combobox.Chips` it is
 * the `input` alone. Label it as a field: with a `Field.Root` and
 * `Field.Label` around the Root's parts, or `aria-label`.
 */
export function ComboboxInput(props: ComboboxInputProps): React.ReactElement {
  const inGroup = React.useContext(InputGroupContext);
  const {
    children,
    size,
    variant,
    color,
    radius,
    className,
    style,
    m,
    mx,
    my,
    mt,
    mr,
    mb,
    ml,
    ...rest
  } = props;
  const input = (
    <BaseUICombobox.Input spellCheck={false} {...rest} className="st-FieldInput st-ComboboxInput" />
  );
  if (inGroup) return input;
  return (
    <ComboboxInputGroup
      {...{ size, variant, color, radius, className, style, m, mx, my, mt, mr, mb, ml }}
    >
      {input}
      {children}
    </ComboboxInputGroup>
  );
}

// Chips

export type ComboboxChipsProps = BaseUICombobox.Chips.Props;

/**
 * Base UI's Combobox.Chips: the selected values of a `multiple` Root, as
 * chips, with the `Combobox.Input` after them, in a row that wraps. Goes in
 * a `Combobox.InputGroup`; render the chips from `Combobox.Value`'s
 * children function. Arrow keys move from the input to the chips, and
 * Backspace or Delete removes the focused one.
 */
export function ComboboxChips(props: ComboboxChipsProps): React.ReactElement {
  const { className, children, ...rest } = props;
  return (
    <BaseUICombobox.Chips {...rest} className={mergeClassName('st-ComboboxChips', className)}>
      <InputGroupContext.Provider value>{children}</InputGroupContext.Provider>
    </BaseUICombobox.Chips>
  );
}

export type ComboboxChipProps = BaseUICombobox.Chip.Props;

/**
 * Base UI's Combobox.Chip: one selected value, in a soft badge of the field's
 * accent. Put its text and a `Combobox.ChipRemove` in it.
 */
export function ComboboxChip(props: ComboboxChipProps): React.ReactElement {
  const { className, ...rest } = props;
  return <BaseUICombobox.Chip {...rest} className={mergeClassName('st-ComboboxChip', className)} />;
}

export type ComboboxChipRemoveProps = BaseUICombobox.ChipRemove.Props;

/**
 * Base UI's Combobox.ChipRemove: removes its chip's value. A small cross,
 * labelled "Remove" unless given another `aria-label`; give each its value's
 * name, such as "Remove Apple". Children give it another icon.
 */
export function ComboboxChipRemove(props: ComboboxChipRemoveProps): React.ReactElement {
  const { className, children = <Cross2Icon />, ...rest } = props;
  return (
    <BaseUICombobox.ChipRemove
      aria-label="Remove"
      {...rest}
      className={mergeClassName('st-ComboboxChipRemove', className)}
    >
      {children}
    </BaseUICombobox.ChipRemove>
  );
}

// Clear and Trigger: ghost icon buttons in a slot.

/** The icon button for a field size, as Field's docs pair them: 1 up to field 2, then 2. */
function useButtonSize(): Responsive<ButtonSize> {
  const size = React.useContext(SizeContext);
  return mapResponsive(size, (item) => (item === '3' ? '2' : '1'));
}

export type ComboboxClearProps = BaseUICombobox.Clear.Props;

/**
 * Base UI's Combobox.Clear: clears the selection and the input, and shows
 * only while there is something to clear (`keepMounted` keeps it, with
 * `data-visible` when it would show). A gray ghost IconButton with a cross,
 * sized to the field, labelled "Clear" unless given another `aria-label`;
 * `render` gives it another look and children another icon. Goes in a
 * `Combobox.Slot`.
 */
export function ComboboxClear(props: ComboboxClearProps): React.ReactElement {
  const buttonSize = useButtonSize();
  const { className, children = <Cross2Icon />, ...rest } = props;
  return (
    <BaseUICombobox.Clear
      aria-label="Clear"
      render={<IconButton size={buttonSize} variant="ghost" color="gray" />}
      {...rest}
      className={mergeClassName('st-ComboboxClear', className)}
    >
      {children}
    </BaseUICombobox.Clear>
  );
}

export type ComboboxTriggerProps = BaseUICombobox.Trigger.Props;

/**
 * Base UI's Combobox.Trigger: opens and closes the list. A gray ghost
 * IconButton with a chevron, sized to the field, labelled "Show options"
 * unless given another `aria-label`; `render` gives it another look and
 * children another icon. Goes in a `Combobox.Slot`.
 */
export function ComboboxTrigger(props: ComboboxTriggerProps): React.ReactElement {
  const buttonSize = useButtonSize();
  const { className, children = <ChevronDownIcon />, ...rest } = props;
  return (
    <BaseUICombobox.Trigger
      aria-label="Show options"
      render={<IconButton size={buttonSize} variant="ghost" color="gray" />}
      {...rest}
      className={mergeClassName('st-ComboboxTrigger', className)}
    >
      {children}
    </BaseUICombobox.Trigger>
  );
}

// Content

const contentPropDefs = { ...comboboxContentPropDefs, ...sizePropDefs };

type ComboboxContentOwnProps = PropsOf<typeof sizePropDefs> &
  PopperPositioningProps & {
    /** `1` to `3`, responsive. The Root's by default. */
    size?: Responsive<ComboboxSize> | undefined;
    /** How the highlighted item is filled: `solid` (the default) or `soft`. */
    variant?: ComboboxContentVariant | undefined;
    /** An accent colour for this list only; it fills the highlighted item. */
    color?: AccentColor | undefined;
    /** Fill a solid highlight with step 12 of the accent, for more contrast. */
    highContrast?: boolean | undefined;
    /** The element to portal into; `document.body` by default. */
    container?: BaseUICombobox.Portal.Props['container'];
    /** Keep the popup in the DOM while closed, hidden. */
    keepMounted?: boolean | undefined;
  };

export interface ComboboxContentProps
  extends
    Omit<BaseUICombobox.Popup.Props, keyof ComboboxContentOwnProps>,
    ComboboxContentOwnProps {}

/**
 * The popup with the options, in a portal, below the input: Select's content
 * in Radix Themes, which scrolls once it is 384px tall (`maxHeight` changes
 * that) or reaches the viewport's edge. It is at least as wide as the input;
 * `width` and the other width and height props work as on Box. It sits 4px
 * below the input, aligned to its start, and keeps 10px from the viewport's
 * edges; Base UI's positioning props (`side`, `sideOffset`, `align`, …)
 * change that. `variant`, `color` and `highContrast` set how the highlighted
 * item is filled. Holds a `Combobox.List`, and a `Combobox.Empty` or
 * `Combobox.Status` beside it. Other props go to the popup, `ref` and
 * `render` included.
 */
export function ComboboxContent(props: ComboboxContentProps): React.ReactElement {
  const contextSize = React.useContext(SizeContext);
  const [
    positioning,
    {
      container,
      keepMounted,
      size = contextSize,
      variant = comboboxDefaults.contentVariant,
      color,
      highContrast,
      className,
      style,
      children,
      ...rest
    },
  ] = splitPositioningProps(props, comboboxDefaults);
  const own = extractProps(
    { ...rest, size, className: undefined, style: undefined },
    contentPropDefs,
    classNames(
      'st-PopperContent st-ComboboxContent',
      `st-variant-${variant}`,
      highContrast && 'st-high-contrast',
    ),
  );
  return (
    <BaseUICombobox.Portal container={container} keepMounted={keepMounted}>
      <PortalTheme className="st-ComboboxTheme">
        <BaseUICombobox.Positioner className="st-ComboboxPositioner" {...positioning}>
          <BaseUICombobox.Popup
            data-accent-color={color}
            {...own}
            className={mergeClassName(own.className, className)}
            style={mergeStyle(own.style, style)}
          >
            {/* Focus stays in the input, so the viewport isn't a tab stop. */}
            <ScrollArea type="auto" scrollbars="vertical" tabIndex={-1}>
              {children}
            </ScrollArea>
          </BaseUICombobox.Popup>
        </BaseUICombobox.Positioner>
      </PortalTheme>
    </BaseUICombobox.Portal>
  );
}

// List and its parts: Base UI's, with a class.

export type ComboboxListProps = BaseUICombobox.List.Props;

/**
 * Base UI's Combobox.List: the `listbox` of options. A function child
 * renders each filtered item: `{(item) => <Combobox.Item …/>}`; for groups,
 * each group.
 */
export function ComboboxList(props: ComboboxListProps): React.ReactElement {
  const { className, ...rest } = props;
  return <BaseUICombobox.List {...rest} className={mergeClassName('st-ComboboxList', className)} />;
}

export type ComboboxItemProps = BaseUICombobox.Item.Props;

/**
 * Base UI's Combobox.Item: one option, a row as tall as the field, filled
 * while it is highlighted, with a check before it while it is selected, as
 * in Radix's Select. Give it the item as its `value`. Its children sit in a
 * row, 8px apart, so an icon can go before the text.
 */
export function ComboboxItem(props: ComboboxItemProps): React.ReactElement {
  const { className, children, ...rest } = props;
  return (
    <BaseUICombobox.Item {...rest} className={mergeClassName('st-ComboboxItem', className)}>
      <BaseUICombobox.ItemIndicator className="st-ComboboxItemIndicator">
        <ThickCheckIcon className="st-ComboboxItemIndicatorIcon" />
      </BaseUICombobox.ItemIndicator>
      {children}
    </BaseUICombobox.Item>
  );
}

export type ComboboxGroupProps = BaseUICombobox.Group.Props;

/**
 * Base UI's Combobox.Group: items under a `Combobox.GroupLabel`. Given its
 * `items`, a `Combobox.Collection` inside renders them.
 */
export function ComboboxGroup(props: ComboboxGroupProps): React.ReactElement {
  const { className, ...rest } = props;
  return (
    <BaseUICombobox.Group {...rest} className={mergeClassName('st-ComboboxGroup', className)} />
  );
}

export type ComboboxGroupLabelProps = BaseUICombobox.GroupLabel.Props;

/** Base UI's Combobox.GroupLabel: a group's heading, in gray, as Select's Label. */
export function ComboboxGroupLabel(props: ComboboxGroupLabelProps): React.ReactElement {
  const { className, ...rest } = props;
  return (
    <BaseUICombobox.GroupLabel
      {...rest}
      className={mergeClassName('st-ComboboxGroupLabel', className)}
    />
  );
}

export type ComboboxSeparatorProps = BaseUICombobox.Separator.Props;

/** Base UI's Combobox.Separator: a rule between items or groups, as Select's. */
export function ComboboxSeparator(props: ComboboxSeparatorProps): React.ReactElement {
  const { className, ...rest } = props;
  return (
    <BaseUICombobox.Separator
      {...rest}
      className={mergeClassName('st-ComboboxSeparator', className)}
    />
  );
}

export type ComboboxRowProps = BaseUICombobox.Row.Props;

/** Base UI's Combobox.Row: a row of items, for a Root with `grid`. */
export function ComboboxRow(props: ComboboxRowProps): React.ReactElement {
  const { className, ...rest } = props;
  return <BaseUICombobox.Row {...rest} className={mergeClassName('st-ComboboxRow', className)} />;
}

export type ComboboxEmptyProps = BaseUICombobox.Empty.Props;

/**
 * Base UI's Combobox.Empty: shows its children, in gray, when nothing
 * matches. It stays in the DOM, empty, the rest of the time, since screen
 * readers announce changes to it. Needs the Root's `items`.
 */
export function ComboboxEmpty(props: ComboboxEmptyProps): React.ReactElement {
  const { className, ...rest } = props;
  return (
    <BaseUICombobox.Empty {...rest} className={mergeClassName('st-ComboboxEmpty', className)} />
  );
}

export type ComboboxStatusProps = BaseUICombobox.Status.Props;

/**
 * Base UI's Combobox.Status: a message about the list, in gray, which
 * screen readers announce: loading, an error, how many results. Keep it
 * rendered and change its children; it takes no room while it has none.
 */
export function ComboboxStatus(props: ComboboxStatusProps): React.ReactElement {
  const { className, ...rest } = props;
  return (
    <BaseUICombobox.Status {...rest} className={mergeClassName('st-ComboboxStatus', className)} />
  );
}

// Unchanged

export type ComboboxValueProps = BaseUICombobox.Value.Props;

/**
 * Base UI's Combobox.Value, unchanged: renders the selected value's label,
 * or its children function with the value (an array with `multiple`), as
 * for chips.
 */
export const ComboboxValue: typeof BaseUICombobox.Value = BaseUICombobox.Value;

export type ComboboxCollectionProps = BaseUICombobox.Collection.Props;

/** Base UI's Combobox.Collection, unchanged: renders a group's filtered items with its children function. */
export const ComboboxCollection: typeof BaseUICombobox.Collection = BaseUICombobox.Collection;

/**
 * Base UI's matchers, which compare by the locale's rules (`contains`,
 * `startsWith`, `endsWith`): for a `filter`, or to filter items yourself.
 */
export const useComboboxFilter: typeof BaseUICombobox.useFilter = BaseUICombobox.useFilter;

/** The items the list shows now, after filtering: for a virtualized list. */
export const useComboboxFilteredItems: typeof BaseUICombobox.useFilteredItems =
  BaseUICombobox.useFilteredItems;

/**
 * Base UI's `createItems`: a collection for the Root's `items` that selects
 * by a primitive id (`getValue`) and shows and filters by a label
 * (`getLabel`). Make it once, outside render or in a `useMemo`.
 */
export const createComboboxItems: typeof BaseUICombobox.createItems = BaseUICombobox.createItems;
