import type { Metadata } from 'next';
import {
  Button,
  Code,
  DropdownMenu,
  dropdownMenuContentVariants,
  dropdownMenuSizes,
  Flex,
  Strong,
} from '@vladimirmysko/stomme';

import { CodeBlock, Demo, DocsPage, P, Section } from '../../_components/docs-page';

export const metadata: Metadata = { title: 'Dropdown Menu' };

const toc = [
  { id: 'usage-guidelines', title: 'Usage guidelines' },
  { id: 'size', title: 'Size' },
  { id: 'variant', title: 'Variant' },
  { id: 'color', title: 'Color' },
  { id: 'high-contrast', title: 'High contrast' },
  { id: 'checkboxes-and-radios', title: 'Checkboxes and radios' },
  { id: 'groups-and-labels', title: 'Groups and labels' },
] as const;

/** Radix Themes' example menu. */
function ExampleItems() {
  return (
    <>
      <DropdownMenu.Item shortcut="⌘ E">Edit</DropdownMenu.Item>
      <DropdownMenu.Item shortcut="⌘ D">Duplicate</DropdownMenu.Item>
      <DropdownMenu.Separator />
      <DropdownMenu.Item shortcut="⌘ N">Archive</DropdownMenu.Item>
      <DropdownMenu.Sub>
        <DropdownMenu.SubTrigger>More</DropdownMenu.SubTrigger>
        <DropdownMenu.SubContent>
          <DropdownMenu.Item>Move to project…</DropdownMenu.Item>
          <DropdownMenu.Item>Move to folder…</DropdownMenu.Item>
          <DropdownMenu.Separator />
          <DropdownMenu.Item>Advanced options…</DropdownMenu.Item>
        </DropdownMenu.SubContent>
      </DropdownMenu.Sub>
      <DropdownMenu.Separator />
      <DropdownMenu.Item>Share</DropdownMenu.Item>
      <DropdownMenu.Item>Add to favorites</DropdownMenu.Item>
      <DropdownMenu.Separator />
      <DropdownMenu.Item shortcut="⌘ ⌫" color="red">
        Delete
      </DropdownMenu.Item>
    </>
  );
}

function OptionsTrigger(props: { children?: React.ReactNode }) {
  return (
    <DropdownMenu.Trigger render={<Button variant="soft" />}>
      {props.children ?? 'Options'}
      <DropdownMenu.TriggerIcon />
    </DropdownMenu.Trigger>
  );
}

export default function DropdownMenuPage() {
  return (
    <DocsPage
      title="Dropdown Menu"
      description="A menu of actions or options that opens from a button. Base UI's Menu, with Radix Themes' API and look."
      toc={toc}
    >
      <Demo>
        <DropdownMenu.Root>
          <OptionsTrigger />
          <DropdownMenu.Content>
            <ExampleItems />
          </DropdownMenu.Content>
        </DropdownMenu.Root>
      </Demo>
      <CodeBlock title="Anatomy">{`
import { Button, DropdownMenu } from '@vladimirmysko/stomme';

<DropdownMenu.Root>
  <DropdownMenu.Trigger render={<Button />}>
    <DropdownMenu.TriggerIcon />
  </DropdownMenu.Trigger>
  <DropdownMenu.Content>
    <DropdownMenu.Item />
    <DropdownMenu.LinkItem />

    <DropdownMenu.Group>
      <DropdownMenu.Label />
      <DropdownMenu.Item />
    </DropdownMenu.Group>

    <DropdownMenu.CheckboxItem />

    <DropdownMenu.RadioGroup>
      <DropdownMenu.RadioItem />
    </DropdownMenu.RadioGroup>

    <DropdownMenu.Sub>
      <DropdownMenu.SubTrigger />
      <DropdownMenu.SubContent />
    </DropdownMenu.Sub>

    <DropdownMenu.Separator />
  </DropdownMenu.Content>
</DropdownMenu.Root>
`}</CodeBlock>

      <Section {...toc[0]}>
        <P>
          <Strong>Style the trigger with </Strong>
          <Code>render</Code>: <Code>DropdownMenu.Trigger</Code> renders a plain <Code>button</Code>{' '}
          without it, so pass <Code>render={'{<Button />}'}</Code>, and end its label with{' '}
          <Code>DropdownMenu.TriggerIcon</Code>. A Button is filled while its menu is open.
        </P>
        <P>
          <Strong>Actions, not navigation.</Strong> <Code>DropdownMenu.Item</Code> runs its{' '}
          <Code>onClick</Code> and closes the menu; for a menu of pages, use{' '}
          <Code>DropdownMenu.LinkItem</Code>, an <Code>a</Code> that takes an <Code>href</Code> or a
          router&apos;s link through <Code>render</Code>. <Code>shortcut</Code> only shows a key: it
          doesn&apos;t bind it.
        </P>
        <P>
          <Strong>Placement.</Strong> As in Radix Themes, the menu opens 4px below the trigger,
          lined up with its start, keeps 10px from the edges of the viewport, and scrolls when it
          reaches one. <Code>side</Code>, <Code>sideOffset</Code>, <Code>align</Code>,{' '}
          <Code>alignOffset</Code> and <Code>collisionPadding</Code> on{' '}
          <Code>DropdownMenu.Content</Code> change that. It is modal unless <Code>modal</Code> on
          the Root is <Code>{'{false}'}</Code>: the page doesn&apos;t scroll while it is open.
        </P>
      </Section>

      <Section {...toc[1]}>
        <P>
          <Code>size</Code> on <Code>DropdownMenu.Content</Code> (<Code>&quot;1&quot;</Code> or{' '}
          <Code>&quot;2&quot;</Code>, which can be responsive) sets the padding, item height, type
          and corner radii. It is <Code>&quot;2&quot;</Code> unless set, and the submenus take it.
        </P>
        <Demo>
          <Flex gap="3" align="center" wrap="wrap">
            {dropdownMenuSizes.map((size) => (
              <DropdownMenu.Root key={size}>
                <DropdownMenu.Trigger render={<Button variant="soft" size={size} />}>
                  Size {size}
                  <DropdownMenu.TriggerIcon />
                </DropdownMenu.Trigger>
                <DropdownMenu.Content size={size}>
                  <ExampleItems />
                </DropdownMenu.Content>
              </DropdownMenu.Root>
            ))}
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[2]}>
        <P>
          <Code>variant</Code> sets how the highlighted item is filled: <Code>solid</Code> (the
          default) with the accent, or <Code>soft</Code> with a tint of it.
        </P>
        <Demo>
          <Flex gap="3" wrap="wrap">
            {dropdownMenuContentVariants.map((variant) => (
              <DropdownMenu.Root key={variant}>
                <OptionsTrigger>{variant}</OptionsTrigger>
                <DropdownMenu.Content variant={variant}>
                  <ExampleItems />
                </DropdownMenu.Content>
              </DropdownMenu.Root>
            ))}
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[3]}>
        <P>
          <Code>color</Code> on <Code>DropdownMenu.Content</Code> sets the accent of the whole menu;
          on an item, it colours that item&apos;s text and its fill while highlighted, as the red{' '}
          <Code>Delete</Code> above.
        </P>
        <Demo>
          <Flex gap="3" wrap="wrap">
            {(['indigo', 'cyan', 'orange', 'crimson'] as const).map((color) => (
              <DropdownMenu.Root key={color}>
                <DropdownMenu.Trigger render={<Button variant="soft" color={color} />}>
                  {color}
                  <DropdownMenu.TriggerIcon />
                </DropdownMenu.Trigger>
                <DropdownMenu.Content color={color}>
                  <ExampleItems />
                </DropdownMenu.Content>
              </DropdownMenu.Root>
            ))}
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[4]}>
        <P>
          <Code>highContrast</Code> fills a solid highlight with the darkest step of the accent.
          Items with their own <Code>color</Code> keep theirs.
        </P>
        <Demo>
          <Flex gap="3" wrap="wrap">
            <DropdownMenu.Root>
              <OptionsTrigger>Default</OptionsTrigger>
              <DropdownMenu.Content color="gray">
                <ExampleItems />
              </DropdownMenu.Content>
            </DropdownMenu.Root>
            <DropdownMenu.Root>
              <OptionsTrigger>High contrast</OptionsTrigger>
              <DropdownMenu.Content color="gray" highContrast>
                <ExampleItems />
              </DropdownMenu.Content>
            </DropdownMenu.Root>
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[5]}>
        <P>
          <Code>DropdownMenu.CheckboxItem</Code> toggles a setting (<Code>checked</Code>,{' '}
          <Code>defaultChecked</Code>, <Code>onCheckedChange</Code>);{' '}
          <Code>DropdownMenu.RadioItem</Code>s choose one value of their{' '}
          <Code>DropdownMenu.RadioGroup</Code> (<Code>value</Code>, <Code>defaultValue</Code>,{' '}
          <Code>onValueChange</Code>). Both keep the menu open, and a menu with either keeps room
          for the check before every item, so the text lines up.
        </P>
        <Demo>
          <DropdownMenu.Root>
            <OptionsTrigger>View</OptionsTrigger>
            <DropdownMenu.Content>
              <DropdownMenu.CheckboxItem defaultChecked shortcut="⌘ B">
                Show bookmarks
              </DropdownMenu.CheckboxItem>
              <DropdownMenu.CheckboxItem shortcut="⌘ ⇧ F">Show full URLs</DropdownMenu.CheckboxItem>
              <DropdownMenu.Separator />
              <DropdownMenu.RadioGroup defaultValue="pedro">
                <DropdownMenu.Label>People</DropdownMenu.Label>
                <DropdownMenu.RadioItem value="pedro">Pedro Duarte</DropdownMenu.RadioItem>
                <DropdownMenu.RadioItem value="colm">Colm Tuite</DropdownMenu.RadioItem>
              </DropdownMenu.RadioGroup>
            </DropdownMenu.Content>
          </DropdownMenu.Root>
        </Demo>
      </Section>

      <Section {...toc[6]}>
        <P>
          <Code>DropdownMenu.Label</Code> is a gray heading that can&apos;t be chosen. Inside a{' '}
          <Code>DropdownMenu.Group</Code> or <Code>RadioGroup</Code> it names that group for screen
          readers; outside one it is only text, as in Radix Themes.
        </P>
        <Demo>
          <DropdownMenu.Root>
            <OptionsTrigger>Edit</OptionsTrigger>
            <DropdownMenu.Content>
              <DropdownMenu.Group>
                <DropdownMenu.Label>Clipboard</DropdownMenu.Label>
                <DropdownMenu.Item shortcut="⌘ X">Cut</DropdownMenu.Item>
                <DropdownMenu.Item shortcut="⌘ C">Copy</DropdownMenu.Item>
                <DropdownMenu.Item shortcut="⌘ V">Paste</DropdownMenu.Item>
              </DropdownMenu.Group>
              <DropdownMenu.Group>
                <DropdownMenu.Label>History</DropdownMenu.Label>
                <DropdownMenu.Item shortcut="⌘ Z">Undo</DropdownMenu.Item>
                <DropdownMenu.Item shortcut="⌘ ⇧ Z" disabled>
                  Redo
                </DropdownMenu.Item>
              </DropdownMenu.Group>
            </DropdownMenu.Content>
          </DropdownMenu.Root>
        </Demo>
      </Section>
    </DocsPage>
  );
}
