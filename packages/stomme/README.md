# Stomme

A themeable design system for React, built on [Base UI](https://base-ui.com) and
[Radix Colors](https://www.radix-ui.com/colors), in the spirit of
[Radix Themes](https://www.radix-ui.com/themes).

> Early work in progress: tokens, `<Theme>`, the layout and typography components,
> `Button`, `IconButton`, `Field`, `Accordion`, `AlertDialog`, `Autocomplete`, `Combobox`, `Dialog`, `Drawer`, `DropdownMenu`, `HoverCard`, `Popover`, `Progress`, `Avatar`, `Badge`, `Callout`, `Card`, `Checkbox`, `CheckboxGroup`, `CheckboxCards`, `ContextMenu`, `Radio`, `RadioGroup`, `RadioCards`, `ScrollArea`, `SegmentedControl`, `Separator`, `Slider`, `Switch`, `Table`, `TextArea`, `Tooltip`, `Spinner`, `VisuallyHidden` and a first set of icons are in place.

## Usage

```bash
npm install @vladimirmysko/stomme
```

```tsx
// app/layout.tsx
import { Theme } from '@vladimirmysko/stomme';
import '@vladimirmysko/stomme/styles.css';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Theme accentColor="indigo" grayColor="auto" radius="medium" scaling="100%">
          {children}
        </Theme>
      </body>
    </html>
  );
}
```

Dark mode follows a `light` / `dark` class on any ancestor (for example from
[next-themes](https://github.com/pacocoursey/next-themes) with
`attribute="class"`), or set `appearance` on a `<Theme>`. Themes nest: an inner
`<Theme>` inherits everything it doesn't override.

### Layout

`Box`, `Flex`, `Grid` and `Container` work like their
[Radix Themes](https://www.radix-ui.com/themes/docs/overview/layout) namesakes and
render in server components. Every layout prop is responsive, from the smallest
breakpoint up (`xs` 520px, `sm` 768px, `md` 1024px, `lg` 1280px, `xl` 1640px):

```tsx
<Container size="3" px="4">
  <Flex direction={{ initial: 'column', md: 'row' }} gap="4">
    <Box flexGrow="1">…</Box>
    <Grid columns={{ initial: '1', sm: '3' }} gap="3" width="320px">
      …
    </Grid>
  </Flex>
</Container>
```

Space props (`p`, `m`, `gap`, `inset`, …) take the steps `"0"` to `"9"` or any
CSS value; margins and offsets also take negative steps and `auto`. Instead of
`as` / `asChild`, render another element with `render`: `<Box render={<section />} />`.

### Buttons and icons

`Button` is Base UI's Button with the props and look of
[Radix Themes' Button](https://www.radix-ui.com/themes/docs/components/button):
`size` (`"1"` to `"4"`, responsive), `variant` (`classic`, `solid`, `soft`,
`surface`, `outline`, `ghost`), `color`, `highContrast`, `radius` and `loading`.
Icons from [Radix Icons](https://www.radix-ui.com/icons) are in `@vladimirmysko/stomme/icons`,
under the same names:

```tsx
import { Button } from '@vladimirmysko/stomme';
import { BookmarkIcon } from '@vladimirmysko/stomme/icons';

<Button variant="soft" loading={saving} onClick={save}>
  <BookmarkIcon /> Bookmark
</Button>;
```

A `ghost` button is pulled back by its padding, so at rest its label lines up
with the content around it; margin props add to that offset, as in Radix Themes.

Inside a Button, icons grow with its `size` (16px to 20px) unless given a
`width` or `height`, and an icon at either end is aligned optically: the
padding on its side is measured to the drawing, not to the icon's 15-unit
frame. Icons are hidden from screen readers unless given an
`aria-label`. To add more,
run `bun run icons <name…>` in `packages/stomme` with their Radix names
(`bun run icons arrow-up cross-1`).

`IconButton` is the square version, with the same props, for a single icon
([Radix Themes' IconButton](https://www.radix-ui.com/themes/docs/components/icon-button)).
Its icons grow from 15px to 26px. It has no visible text, so give it an
`aria-label`:

```tsx
import { IconButton } from '@vladimirmysko/stomme';
import { Cross2Icon } from '@vladimirmysko/stomme/icons';

<IconButton variant="ghost" aria-label="Close" onClick={close}>
  <Cross2Icon />
</IconButton>;
```

### Fields

`Field` is Base UI's Field (labels, descriptions, validation) with
[Radix Themes' TextField](https://www.radix-ui.com/themes/docs/components/text-field)
as its control: `Field.Control` takes `size` (`"1"` to `"3"`, responsive),
`variant` (`classic`, `surface`, `soft`), `color` and `radius`, and
`Field.Slot`s for icons and buttons beside the text. `Field.Control` also works
on its own, like Radix's `TextField.Root`. `Field.Root` stacks its parts with a
`gap` (`"2"`, 8px, by default; any space step or CSS length, responsive).

```tsx
import { Field } from '@vladimirmysko/stomme';
import { MagnifyingGlassIcon } from '@vladimirmysko/stomme/icons';

<Field.Root validationMode="onBlur">
  <Field.Label>Email</Field.Label>
  <Field.Control type="email" required placeholder="ada@example.com">
    <Field.Slot>
      <MagnifyingGlassIcon />
    </Field.Slot>
  </Field.Control>
  <Field.Description>We never share it</Field.Description>
  <Field.Error match="typeMismatch">That doesn't look like an email address</Field.Error>
</Field.Root>;
```

### Autocompletes

`Autocomplete` is Base UI's Autocomplete in Radix Themes' manner (Radix Themes
has none): `Autocomplete.Input` is a `Field.Control`'s text field, with
`variant`, `color`, `radius` and `Autocomplete.Slot`s, and
`Autocomplete.Content` is Select's list, with `variant` (`solid`, `soft`) and
`highContrast` for the highlighted item. `size` (`"1"` to `"3"`, responsive)
on the root sizes both. The root's `items` are filtered as you type, and the
value stays free text. `Autocomplete.Clear` and `Autocomplete.Trigger` are
ghost icon buttons for a slot; `Autocomplete.Empty` says when nothing matches.

```tsx
import { Autocomplete } from '@vladimirmysko/stomme';

<Autocomplete.Root items={['Apple', 'Banana', 'Cherry']}>
  <Autocomplete.Input aria-label="Fruit" placeholder="Search fruit…">
    <Autocomplete.Slot>
      <Autocomplete.Clear />
    </Autocomplete.Slot>
  </Autocomplete.Input>
  <Autocomplete.Content>
    <Autocomplete.Empty>No fruit found.</Autocomplete.Empty>
    <Autocomplete.List>
      {(fruit: string) => (
        <Autocomplete.Item key={fruit} value={fruit}>
          {fruit}
        </Autocomplete.Item>
      )}
    </Autocomplete.List>
  </Autocomplete.Content>
</Autocomplete.Root>;
```

### Comboboxes

`Combobox` is Base UI's Combobox in Radix Themes' manner (Radix Themes has
none), for a choice from a list that you can type to filter. It reads as an
`Autocomplete`: `Combobox.Input` is a `Field.Control`'s text field and
`Combobox.Content` is Select's list, with a check before the selected item.
`multiple` on the root selects many: `Combobox.Chips` in a
`Combobox.InputGroup` show them, with the input after them.

```tsx
import { Combobox } from '@vladimirmysko/stomme';

<Combobox.Root items={['Apple', 'Banana', 'Cherry']}>
  <Combobox.Input aria-label="Fruit" placeholder="Choose a fruit">
    <Combobox.Slot side="right">
      <Combobox.Clear />
      <Combobox.Trigger />
    </Combobox.Slot>
  </Combobox.Input>
  <Combobox.Content>
    <Combobox.Empty>No fruit found.</Combobox.Empty>
    <Combobox.List>
      {(fruit: string) => (
        <Combobox.Item key={fruit} value={fruit}>
          {fruit}
        </Combobox.Item>
      )}
    </Combobox.List>
  </Combobox.Content>
</Combobox.Root>;
```

### Alert dialogs

`AlertDialog` is Base UI's AlertDialog with the parts and look of
[Radix Themes' AlertDialog](https://www.radix-ui.com/themes/docs/components/alert-dialog).
`AlertDialog.Content` takes `size` (`"1"` to `"4"`, responsive), `align`
(`start`, `center`) and the width and height props (`maxWidth` is 600px unless
set). It can't be dismissed with a click outside, and focuses `Cancel` when it
opens. Give the buttons their look with `render`:

```tsx
import { AlertDialog, Button, Flex } from '@vladimirmysko/stomme';

<AlertDialog.Root>
  <AlertDialog.Trigger render={<Button color="red" />}>Revoke access</AlertDialog.Trigger>
  <AlertDialog.Content maxWidth="450px">
    <AlertDialog.Title>Revoke access</AlertDialog.Title>
    <AlertDialog.Description size="2">Existing sessions will be expired.</AlertDialog.Description>
    <Flex gap="3" mt="4" justify="end">
      <AlertDialog.Cancel render={<Button variant="soft" color="gray" />}>
        Cancel
      </AlertDialog.Cancel>
      <AlertDialog.Action render={<Button color="red" />}>Revoke access</AlertDialog.Action>
    </Flex>
  </AlertDialog.Content>
</AlertDialog.Root>;
```

### Dialogs

`Dialog` is Base UI's Dialog with the parts and look of
[Radix Themes' Dialog](https://www.radix-ui.com/themes/docs/components/dialog).
`Dialog.Content` takes the same `size`, `align` and width and height props as
`AlertDialog.Content`. It closes on `Esc`, a press outside and `Dialog.Close`;
`modal={false}` on the Root drops the backdrop and leaves the page usable.

```tsx
import { Button, Dialog, Flex } from '@vladimirmysko/stomme';

<Dialog.Root>
  <Dialog.Trigger render={<Button />}>Edit profile</Dialog.Trigger>
  <Dialog.Content maxWidth="450px">
    <Dialog.Title>Edit profile</Dialog.Title>
    <Dialog.Description size="2">Make changes to your profile.</Dialog.Description>
    <Flex gap="3" mt="4" justify="end">
      <Dialog.Close render={<Button variant="soft" color="gray" />}>Cancel</Dialog.Close>
      <Dialog.Close render={<Button />}>Save</Dialog.Close>
    </Flex>
  </Dialog.Content>
</Dialog.Root>;
```

### Drawers

`Drawer` is Base UI's Drawer with the look of
[Radix Themes' Dialog](https://www.radix-ui.com/themes/docs/components/dialog),
which has no drawer of its own. `swipeDirection` on the Root is the way it is
swiped away and so the edge it comes from: `"down"` (the default) is a bottom
sheet, then `"up"`, `"left"` and `"right"`. `Drawer.Content` takes `size`
(`"1"` to `"4"`, responsive) and the width and height props; `snapPoints`,
nested drawers, `modal={false}`, `Drawer.SwipeArea`, and `Drawer.Provider` with
`Drawer.Indent` work as in Base UI.

```tsx
import { Button, Drawer, Flex } from '@vladimirmysko/stomme';

<Drawer.Root swipeDirection="right">
  <Drawer.Trigger render={<Button />}>Open drawer</Drawer.Trigger>
  <Drawer.Content>
    <Drawer.Title>Notifications</Drawer.Title>
    <Drawer.Description size="2">You are all caught up.</Drawer.Description>
    <Flex mt="4" justify="end">
      <Drawer.Close render={<Button variant="soft" color="gray" />}>Close</Drawer.Close>
    </Flex>
  </Drawer.Content>
</Drawer.Root>;
```

### Dropdown menus

`DropdownMenu` is Base UI's Menu with the parts and look of
[Radix Themes' DropdownMenu](https://www.radix-ui.com/themes/docs/components/dropdown-menu).
`DropdownMenu.Content` takes `size` (`1` or `2`), `variant` (`solid` or
`soft`), `color` and `highContrast`, which its submenus share; items take
`color` and `shortcut`. Base UI's `LinkItem` is there too.

```tsx
import { Button, DropdownMenu } from '@vladimirmysko/stomme';

<DropdownMenu.Root>
  <DropdownMenu.Trigger render={<Button variant="soft" />}>
    Options
    <DropdownMenu.TriggerIcon />
  </DropdownMenu.Trigger>
  <DropdownMenu.Content>
    <DropdownMenu.Item shortcut="⌘ E">Edit</DropdownMenu.Item>
    <DropdownMenu.Sub>
      <DropdownMenu.SubTrigger>More</DropdownMenu.SubTrigger>
      <DropdownMenu.SubContent>
        <DropdownMenu.Item>Archive</DropdownMenu.Item>
      </DropdownMenu.SubContent>
    </DropdownMenu.Sub>
    <DropdownMenu.Separator />
    <DropdownMenu.Item color="red">Delete</DropdownMenu.Item>
  </DropdownMenu.Content>
</DropdownMenu.Root>;
```

### Context menus

`ContextMenu` is Base UI's ContextMenu with the parts and look of
[Radix Themes' ContextMenu](https://www.radix-ui.com/themes/docs/components/context-menu),
and the same `Content`, item and submenu props as `DropdownMenu`. Its trigger
is an area, a `div`, that opens the menu at the pointer on a right click or a
long press.

```tsx
import { ContextMenu } from '@vladimirmysko/stomme';

<ContextMenu.Root>
  <ContextMenu.Trigger>Right-click here</ContextMenu.Trigger>
  <ContextMenu.Content>
    <ContextMenu.Item shortcut="⌘ E">Edit</ContextMenu.Item>
    <ContextMenu.Separator />
    <ContextMenu.Item color="red">Delete</ContextMenu.Item>
  </ContextMenu.Content>
</ContextMenu.Root>;
```

### Hover cards

`HoverCard` is Base UI's Preview Card with the parts and look of
[Radix Themes' Hover Card](https://www.radix-ui.com/themes/docs/components/hover-card).
It opens 200ms after the pointer reaches the trigger, or when it is focused.
`HoverCard.Content` takes `size` (`1` to `3`), the width and height props and
Base UI's positioning props (`side`, `align`, `sideOffset` and so on).

```tsx
import { HoverCard, Link, Text } from '@vladimirmysko/stomme';

<HoverCard.Root>
  <HoverCard.Trigger render={<Link href="/people/mira" />}>@mira</HoverCard.Trigger>
  <HoverCard.Content maxWidth="300px">
    <Text size="2">Designs type systems and the tools that set them.</Text>
  </HoverCard.Content>
</HoverCard.Root>;
```

### Popovers

`Popover` is Base UI's Popover with the parts and look of
[Radix Themes' Popover](https://www.radix-ui.com/themes/docs/components/popover).
`Popover.Content` takes `size` (`1` to `4`), the width and height props and
Base UI's positioning props; Radix's `Anchor` part is Base UI's `anchor` prop.

```tsx
import { Button, Popover } from '@vladimirmysko/stomme';

<Popover.Root>
  <Popover.Trigger render={<Button variant="soft" />}>Comment</Popover.Trigger>
  <Popover.Content width="360px">
    {/* … */}
    <Popover.Close render={<Button size="1" />}>Comment</Popover.Close>
  </Popover.Content>
</Popover.Root>;
```

### Tooltips

`Tooltip` is Base UI's Tooltip with the API and look of
[Radix Themes' Tooltip](https://www.radix-ui.com/themes/docs/components/tooltip):
one component that wraps its trigger and takes `content`, the width props
(`maxWidth` 360px by default) and Base UI's positioning props. The root `Theme`
gives tooltips Radix Themes' 200ms delay.

```tsx
import { IconButton, Tooltip } from '@vladimirmysko/stomme';

<Tooltip content="Add to library">
  <IconButton aria-label="Add to library">{/* … */}</IconButton>
</Tooltip>;
```

### Accordions

`Accordion` is Base UI's Accordion in Radix Themes' manner (Radix Themes has
none; its rows follow Table's): `size` (`"1"` to `"3"`, responsive), `variant`
(`ghost`, the default, rules the items apart; `surface` frames them in a
panel), `trim` (`start`, `end`, `both`, `normal`; responsive), `radius` and the
margin props. The root's `value` is an array of the open items' values; one
item is open at a time unless `multiple` is set. `hiddenUntilFound` lets the
browser's find in page open a closed item.

```tsx
import { Accordion } from '@vladimirmysko/stomme';

<Accordion.Root defaultValue={['shipping']}>
  <Accordion.Item value="shipping">
    <Accordion.Header>
      <Accordion.Trigger>How long does shipping take?</Accordion.Trigger>
    </Accordion.Header>
    <Accordion.Content>Two to five working days.</Accordion.Content>
  </Accordion.Item>
</Accordion.Root>;
```

### Tables

`Table` is [Radix Themes' Table](https://www.radix-ui.com/themes/docs/components/table):
`Table.Root` takes `size` (`"1"` to `"3"`, responsive), `variant` (`ghost`,
`surface`), `layout` (`auto`, `fixed`) and `trim` (`start`, `end`, `both`,
responsive), which drops the padding outside the edge columns; rows take
`align`, cells `justify`, the width props and the padding props. A table wider than its container scrolls
sideways in Base UI's ScrollArea. Only `Table.Root` is a client component.

```tsx
import { Table } from '@vladimirmysko/stomme';

<Table.Root variant="surface" aria-label="People">
  <Table.Header>
    <Table.Row>
      <Table.ColumnHeaderCell>Full name</Table.ColumnHeaderCell>
      <Table.ColumnHeaderCell>Email</Table.ColumnHeaderCell>
    </Table.Row>
  </Table.Header>
  <Table.Body>
    <Table.Row>
      <Table.RowHeaderCell>Danilo Sousa</Table.RowHeaderCell>
      <Table.Cell>danilo@example.com</Table.Cell>
    </Table.Row>
  </Table.Body>
</Table.Root>;
```

### Avatars

`Avatar` is Base UI's Avatar with the props and look of
[Radix Themes' Avatar](https://www.radix-ui.com/themes/docs/components/avatar):
`size` (`"1"` to `"9"`, responsive), `variant` (`soft`, `solid`), `color`,
`highContrast`, `radius` and a required `fallback`, shown when there is no image
or it fails to load. Image attributes go to the `img`; `ref`, `render` and the
rest go to the root. `loading="lazy"` loads the image in place, hidden until it
has loaded.

```tsx
import { Avatar } from '@vladimirmysko/stomme';
import { PersonIcon } from '@vladimirmysko/stomme/icons';

<Avatar src={user.photo} alt={user.name} fallback={user.initials} />;
<Avatar fallback={<PersonIcon />} variant="solid" />;
```

### Badges

`Badge` has the props and look of
[Radix Themes' Badge](https://www.radix-ui.com/themes/docs/components/badge):
`size` (`"1"` to `"3"`, responsive), `variant` (`soft`, `solid`, `surface`,
`outline`), `color`, `highContrast` and `radius`. Base UI has no badge, so it is
built on `useRender` and runs on the server; compose it with `render`.

```tsx
import { Badge } from '@vladimirmysko/stomme';

<Badge color="green">Complete</Badge>;
<Badge render={<a href="/inbox" />} variant="surface">
  3 unread
</Badge>;
```

### Callouts

`Callout` has the parts, props and look of
[Radix Themes' Callout](https://www.radix-ui.com/themes/docs/components/callout):
`Callout.Root` takes `size` (`"1"` to `"3"`, responsive), `variant` (`soft`,
`surface`, `outline`), `color` and `highContrast`; `Callout.Text` takes every
Text prop and is sized by the root unless given its own `size`. Base UI has no
callout, so every part is built on `useRender` and runs on the server.

```tsx
import { Callout } from '@vladimirmysko/stomme';
import { InfoCircledIcon } from '@vladimirmysko/stomme/icons';

<Callout.Root color="red" role="alert">
  <Callout.Icon>
    <InfoCircledIcon />
  </Callout.Icon>
  <Callout.Text>Access denied.</Callout.Text>
</Callout.Root>;
```

### Cards

`Card` has the props and look of
[Radix Themes' Card](https://www.radix-ui.com/themes/docs/components/card): a
`div` that takes `size` (`"1"` to `"5"`, responsive), `variant` (`surface`,
`classic`, `ghost`, and `soft`, a grey tint Radix doesn't have) and the margin
props. An `Inset` inside bleeds into its
padding. Rendered as a link, button or label it reacts to hover and press, and
as a Base UI trigger it stays highlighted while its popup is open. Base UI has
no card, so it is built on `useRender` and runs on the server.

```tsx
import { Card, Text } from '@vladimirmysko/stomme';

<Card render={<a href="/quick-start" />} variant="classic">
  <Text weight="bold">Quick start</Text>
</Card>;
```

### Code blocks

`CodeBlock` shows a block of code in Radix Themes' manner; Radix has none.
`CodeBlock.Root` is a `figure` that takes `size` (`"1"` to `"3"`, responsive)
and `variant` (`surface`, `soft`, `outline`); `CodeBlock.Title` is its
`figcaption`, in `CodeBlock.Header`. `CodeBlock.Content`, a `pre` in the tab
order so the keyboard can scroll it, takes a string or the `code` element a
highlighter renders, plus `lineNumbers`, `highlightLines` and `wrap`.
`CodeBlock.CopyButton` copies the code and announces it. `CodeBlock.Tabs`,
`TabList`, `Tab` and `TabPanel`, on Base UI's Tabs, switch between versions of
the code, such as one command per package manager; blocks with the same
`syncKey` switch together and remember the choice in local storage. The copy
button and the tabs are the only client parts.

Stomme doesn't highlight code. It styles what highlighters share: Shiki's
`.line`, `highlighted`, `highlighted-word` and `diff` classes,
rehype-pretty-code's `data-line` attributes, and the `--shiki-light` /
`--shiki-dark` colours of Shiki's dual themes (`defaultColor: false`), which
follow the nearest `.light` or `.dark`.

```tsx
import { CodeBlock } from '@vladimirmysko/stomme';

<CodeBlock.Root>
  <CodeBlock.Header>
    <CodeBlock.Title>greet.ts</CodeBlock.Title>
    <CodeBlock.CopyButton />
  </CodeBlock.Header>
  <CodeBlock.Content lineNumbers>{code}</CodeBlock.Content>
</CodeBlock.Root>;
```

### Checkboxes

`Checkbox`, `CheckboxGroup` and `CheckboxCards` have the parts, props and look of
Radix Themes' [Checkbox](https://www.radix-ui.com/themes/docs/components/checkbox),
[Checkbox Group](https://www.radix-ui.com/themes/docs/components/checkbox-group) and
[Checkbox Cards](https://www.radix-ui.com/themes/docs/components/checkbox-cards), on
Base UI's Checkbox and CheckboxGroup: `size` (`"1"` to `"3"`, responsive),
`variant`, `color` and `highContrast`, set on the group roots for every item.
State follows Base UI: `checked` and `indeterminate` are separate props, and a
group's `value` lists the `value`s of its ticked items.

```tsx
import { Checkbox, CheckboxCards, CheckboxGroup, Text } from '@vladimirmysko/stomme';

<Text render={<label />} size="2">
  <Checkbox defaultChecked /> Agree to terms
</Text>;

<CheckboxGroup.Root name="fruit" defaultValue={['apple']} aria-label="Fruit">
  <CheckboxGroup.Item value="apple">Apple</CheckboxGroup.Item>
  <CheckboxGroup.Item value="pear">Pear</CheckboxGroup.Item>
</CheckboxGroup.Root>;

<CheckboxCards.Root columns="2" defaultValue={['keyboard']} aria-label="Accessories">
  <CheckboxCards.Item value="keyboard">Keyboard</CheckboxCards.Item>
  <CheckboxCards.Item value="mouse">Mouse</CheckboxCards.Item>
</CheckboxCards.Root>;
```

### Radios

`Radio`, `RadioGroup` and `RadioCards` have the parts, props and look of Radix
Themes' [Radio](https://www.radix-ui.com/themes/docs/components/radio),
[Radio Group](https://www.radix-ui.com/themes/docs/components/radio-group) and
[Radio Cards](https://www.radix-ui.com/themes/docs/components/radio-cards), on
Base UI's Radio and RadioGroup: `size` (`"1"` to `"3"`, responsive), `variant`,
`color` and `highContrast`. A group's `value` is the checked radio's `value`,
and a `Radio` must be inside a `RadioGroup.Root`, which holds it.

```tsx
import { Radio, RadioCards, RadioGroup, Text } from '@vladimirmysko/stomme';

<RadioGroup.Root name="density" defaultValue="default" aria-label="Density">
  <RadioGroup.Item value="default">Default</RadioGroup.Item>
  <RadioGroup.Item value="compact">Compact</RadioGroup.Item>
</RadioGroup.Root>;

<RadioGroup.Root defaultValue="1" aria-label="Plan">
  <Text render={<label />} size="2">
    <Radio value="1" /> Free
  </Text>
</RadioGroup.Root>;

<RadioCards.Root columns="2" defaultValue="8" aria-label="Processor">
  <RadioCards.Item value="8">8-core CPU</RadioCards.Item>
  <RadioCards.Item value="16">16-core CPU</RadioCards.Item>
</RadioCards.Root>;
```

### Progress bars

`Progress` is Base UI's Progress with the props and look of
[Radix Themes' Progress](https://www.radix-ui.com/themes/docs/components/progress):
`value` (with `min` and `max`, 0 and 100 by default), `size` (`"1"` to `"3"`,
4px to 8px tall; responsive), `variant` (`surface`, `classic`, `soft`),
`color`, `highContrast`, `radius`, `duration` and the margin props. Without a
`value` it is indeterminate: it fills up over `duration` (`5s` by default),
then pulses.

```tsx
import { Progress } from '@vladimirmysko/stomme';

<Progress value={40} aria-label="Uploading" />;
<Progress duration="30s" aria-label="Preparing the export" />;
```

### Scroll areas

`ScrollArea` is Base UI's ScrollArea with the props and look of
[Radix Themes' Scroll Area](https://www.radix-ui.com/themes/docs/components/scroll-area):
`size` (`"1"` to `"3"`, responsive), `radius`, `scrollbars` (`vertical`,
`horizontal`, `both`), `type` (`hover`, `scroll`, `auto`, `always`) and
`scrollHideDelay`. It keeps native scrolling and draws thin bars over the
content. `className`, `style`, `render` and the margins go to the root; `ref`
and the rest go to the viewport, the element that scrolls.

```tsx
import { ScrollArea } from '@vladimirmysko/stomme';

<ScrollArea type="always" scrollbars="vertical" style={{ height: 180 }}>
  <Article />
</ScrollArea>;
```

### Segmented controls

`SegmentedControl` has the parts, props and look of
[Radix Themes' Segmented Control](https://www.radix-ui.com/themes/docs/components/segmented-control),
on Base UI's ToggleGroup: `size` (`"1"` to `"3"`, responsive), `variant`
(`surface`, `classic`), `radius`, `disabled` and the margin props. One item is
always selected once one has been; pressing it again keeps it. The items are
radios to assistive technology, and the selected one is the tab stop.

```tsx
import { SegmentedControl } from '@vladimirmysko/stomme';

<SegmentedControl.Root defaultValue="inbox" aria-label="Mailbox">
  <SegmentedControl.Item value="inbox">Inbox</SegmentedControl.Item>
  <SegmentedControl.Item value="drafts">Drafts</SegmentedControl.Item>
  <SegmentedControl.Item value="sent">Sent</SegmentedControl.Item>
</SegmentedControl.Root>;
```

### Separators

`Separator` is Base UI's Separator with the props and look of
[Radix Themes' Separator](https://www.radix-ui.com/themes/docs/components/separator):
`orientation` (`horizontal`, `vertical`; responsive), `size` (`"1"` to `"3"`
are 16px to 64px long, `"4"` fills the container; responsive), `color` (`gray`
by default) and the margin props. It is decorative by default;
`decorative={false}` makes it a `separator` to assistive technology.

```tsx
import { Separator } from '@vladimirmysko/stomme';

<Separator my="3" size="4" />;
<Separator orientation="vertical" decorative={false} />;
```

### Sliders

`Slider` is Base UI's Slider with the props and look of
[Radix Themes' Slider](https://www.radix-ui.com/themes/docs/components/slider):
`size` (`"1"` to `"3"`, 6px to 10px tracks; responsive), `variant` (`surface`,
`classic`, `soft`), `color`, `highContrast`, `radius` and the margin props.
State follows Base UI (`value`, `defaultValue`, `onValueChange`,
`onValueCommitted`, `min`, `max`, `step`, `orientation`, …): a number gives one
thumb, an array a range with a thumb per entry. `aria-label`, `tabIndex`,
`getAriaLabel` and `getAriaValueText` go to the thumbs. Radix's `inverted` has
no Base UI equivalent.

```tsx
import { Slider } from '@vladimirmysko/stomme';

<Slider defaultValue={50} aria-label="Volume" />;
<Slider defaultValue={[20, 80]} getAriaLabel={(i) => (i ? 'Maximum' : 'Minimum')} />;
```

### Switches

`Switch` is Base UI's Switch with the props and look of
[Radix Themes' Switch](https://www.radix-ui.com/themes/docs/components/switch):
`size` (`"1"` to `"3"`, 16px to 24px tall; responsive), `variant` (`surface`,
`classic`, `soft`), `color`, `highContrast`, `radius` and the margin props.
State follows Base UI (`checked`, `defaultChecked`, `onCheckedChange`); a hidden
input beside it submits `value` under `name`.

```tsx
import { Switch, Text } from '@vladimirmysko/stomme';

<Text render={<label />} size="2">
  <Switch defaultChecked /> Sync settings
</Text>;
```

### Text areas

`TextArea` is Base UI's Field control rendered as a `textarea`, with the props
and look of
[Radix Themes' TextArea](https://www.radix-ui.com/themes/docs/components/text-area):
`size` (`"1"` to `"3"`, at least 48px to 80px tall; responsive), `variant`
(`classic`, `surface`, `soft`), `color`, `radius`, `resize` (`none`,
`vertical`, `horizontal`, `both`; responsive) and the margin props. Inside a
`Field.Root` it is labelled, described and validated like `Field.Control`.

```tsx
import { Field, TextArea } from '@vladimirmysko/stomme';

<Field.Root>
  <Field.Label>Feedback</Field.Label>
  <TextArea resize="vertical" placeholder="What could be better?" />
</Field.Root>;
```

To ship only some colours, import `@vladimirmysko/stomme/tokens/base.css` and the scales you use
(`@vladimirmysko/stomme/tokens/colors/indigo.css`, `@vladimirmysko/stomme/tokens/colors/slate.css`, …), then
`@vladimirmysko/stomme/components.css` and `@vladimirmysko/stomme/utilities.css`, instead of
`@vladimirmysko/stomme/styles.css`.

## License

[MIT](./LICENSE)
