import type { Metadata } from 'next';
import {
  Code,
  ContextMenu,
  contextMenuContentVariants,
  contextMenuSizes,
  Grid,
  Strong,
} from '@vladimirmysko/stomme';

import { CodeBlock, Demo, DocsPage, P, Section } from '../../_components/docs-page';
import { exampleStyles } from '../../_components/examples';

export const metadata: Metadata = { title: 'Context Menu' };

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
      <ContextMenu.Item shortcut="⌘ E">Edit</ContextMenu.Item>
      <ContextMenu.Item shortcut="⌘ D">Duplicate</ContextMenu.Item>
      <ContextMenu.Separator />
      <ContextMenu.Item shortcut="⌘ N">Archive</ContextMenu.Item>
      <ContextMenu.Sub>
        <ContextMenu.SubTrigger>More</ContextMenu.SubTrigger>
        <ContextMenu.SubContent>
          <ContextMenu.Item>Move to project…</ContextMenu.Item>
          <ContextMenu.Item>Move to folder…</ContextMenu.Item>
          <ContextMenu.Separator />
          <ContextMenu.Item>Advanced options…</ContextMenu.Item>
        </ContextMenu.SubContent>
      </ContextMenu.Sub>
      <ContextMenu.Separator />
      <ContextMenu.Item>Share</ContextMenu.Item>
      <ContextMenu.Item>Add to favorites</ContextMenu.Item>
      <ContextMenu.Separator />
      <ContextMenu.Item shortcut="⌘ ⌫" color="red">
        Delete
      </ContextMenu.Item>
    </>
  );
}

function RightClickZone(props: { children?: React.ReactNode }) {
  return (
    <ContextMenu.Trigger className={exampleStyles.rightClickZone}>
      {props.children ?? 'Right-click here'}
    </ContextMenu.Trigger>
  );
}

export default function ContextMenuPage() {
  return (
    <DocsPage
      title="Context Menu"
      description="A menu of actions that opens at the pointer on a right click or a long press. Base UI's ContextMenu, with Radix Themes' API and look."
      toc={toc}
    >
      <Demo>
        <ContextMenu.Root>
          <RightClickZone />
          <ContextMenu.Content>
            <ExampleItems />
          </ContextMenu.Content>
        </ContextMenu.Root>
      </Demo>
      <CodeBlock title="Anatomy">{`
import { ContextMenu } from '@vladimirmysko/stomme';

<ContextMenu.Root>
  <ContextMenu.Trigger />
  <ContextMenu.Content>
    <ContextMenu.Item />
    <ContextMenu.LinkItem />

    <ContextMenu.Group>
      <ContextMenu.Label />
      <ContextMenu.Item />
    </ContextMenu.Group>

    <ContextMenu.CheckboxItem />

    <ContextMenu.RadioGroup>
      <ContextMenu.RadioItem />
    </ContextMenu.RadioGroup>

    <ContextMenu.Sub>
      <ContextMenu.SubTrigger />
      <ContextMenu.SubContent />
    </ContextMenu.Sub>

    <ContextMenu.Separator />
  </ContextMenu.Content>
</ContextMenu.Root>
`}</CodeBlock>

      <Section {...toc[0]}>
        <P>
          <Strong>The trigger is an area.</Strong> <Code>ContextMenu.Trigger</Code> renders a{' '}
          <Code>div</Code> that opens the menu on a right click, or a long press on a touch screen;
          wrap what should have the menu, or pass another element through <Code>render</Code>. It
          has <Code>data-popup-open</Code> while its menu is open. <Code>disabled</Code> on the Root
          gives the area back to the browser&apos;s own menu.
        </P>
        <P>
          <Strong>Not the only way in.</Strong> A context menu can&apos;t be found by looking, and a
          keyboard can only reach it with the context-menu key. Offer the same actions somewhere
          visible too, such as a <Code>DropdownMenu</Code> or buttons.
        </P>
        <P>
          <Strong>Placement.</Strong> As in Radix Themes, the menu opens 2px past the pointer,
          towards the end of the line, with its first item level with it, keeps 10px from the edges
          of the viewport, opens to the pointer&apos;s other side where there is no room, and
          scrolls when it reaches an edge. <Code>side</Code>, <Code>sideOffset</Code>,{' '}
          <Code>align</Code>, <Code>alignOffset</Code>, <Code>collisionPadding</Code>,{' '}
          <Code>collisionAvoidance</Code> and <Code>anchor</Code> on{' '}
          <Code>ContextMenu.Content</Code> change that.
        </P>
      </Section>

      <Section {...toc[1]}>
        <P>
          <Code>size</Code> on <Code>ContextMenu.Content</Code> (<Code>&quot;1&quot;</Code> or{' '}
          <Code>&quot;2&quot;</Code>, which can be responsive) sets the padding, item height, type
          and corner radii. It is <Code>&quot;2&quot;</Code> unless set, and the submenus take it.
        </P>
        <Demo>
          <Grid columns={{ initial: '1', sm: '2' }} gap="3" width="100%">
            {contextMenuSizes.map((size) => (
              <ContextMenu.Root key={size}>
                <RightClickZone>Size {size}</RightClickZone>
                <ContextMenu.Content size={size}>
                  <ExampleItems />
                </ContextMenu.Content>
              </ContextMenu.Root>
            ))}
          </Grid>
        </Demo>
      </Section>

      <Section {...toc[2]}>
        <P>
          <Code>variant</Code> sets how the highlighted item is filled: <Code>solid</Code> (the
          default) with the accent, or <Code>soft</Code> with a tint of it.
        </P>
        <Demo>
          <Grid columns={{ initial: '1', sm: '2' }} gap="3" width="100%">
            {contextMenuContentVariants.map((variant) => (
              <ContextMenu.Root key={variant}>
                <RightClickZone>{variant}</RightClickZone>
                <ContextMenu.Content variant={variant}>
                  <ExampleItems />
                </ContextMenu.Content>
              </ContextMenu.Root>
            ))}
          </Grid>
        </Demo>
      </Section>

      <Section {...toc[3]}>
        <P>
          <Code>color</Code> on <Code>ContextMenu.Content</Code> sets the accent of the whole menu;
          on an item, it colours that item&apos;s text and its fill while highlighted, as the red{' '}
          <Code>Delete</Code> above.
        </P>
        <Demo>
          <Grid columns={{ initial: '2', sm: '4' }} gap="3" width="100%">
            {(['indigo', 'cyan', 'orange', 'crimson'] as const).map((color) => (
              <ContextMenu.Root key={color}>
                <RightClickZone>{color}</RightClickZone>
                <ContextMenu.Content color={color}>
                  <ExampleItems />
                </ContextMenu.Content>
              </ContextMenu.Root>
            ))}
          </Grid>
        </Demo>
      </Section>

      <Section {...toc[4]}>
        <P>
          <Code>highContrast</Code> fills a solid highlight with the darkest step of the accent.
          Items with their own <Code>color</Code> keep theirs.
        </P>
        <Demo>
          <Grid columns={{ initial: '1', sm: '2' }} gap="3" width="100%">
            <ContextMenu.Root>
              <RightClickZone>Default</RightClickZone>
              <ContextMenu.Content color="gray">
                <ExampleItems />
              </ContextMenu.Content>
            </ContextMenu.Root>
            <ContextMenu.Root>
              <RightClickZone>High contrast</RightClickZone>
              <ContextMenu.Content color="gray" highContrast>
                <ExampleItems />
              </ContextMenu.Content>
            </ContextMenu.Root>
          </Grid>
        </Demo>
      </Section>

      <Section {...toc[5]}>
        <P>
          <Code>ContextMenu.CheckboxItem</Code> toggles a setting (<Code>checked</Code>,{' '}
          <Code>defaultChecked</Code>, <Code>onCheckedChange</Code>);{' '}
          <Code>ContextMenu.RadioItem</Code>s choose one value of their{' '}
          <Code>ContextMenu.RadioGroup</Code> (<Code>value</Code>, <Code>defaultValue</Code>,{' '}
          <Code>onValueChange</Code>). Both keep the menu open, and a menu with either keeps room
          for the check before every item, so the text lines up.
        </P>
        <Demo>
          <ContextMenu.Root>
            <RightClickZone />
            <ContextMenu.Content>
              <ContextMenu.CheckboxItem defaultChecked shortcut="⌘ B">
                Show bookmarks
              </ContextMenu.CheckboxItem>
              <ContextMenu.CheckboxItem shortcut="⌘ ⇧ F">Show full URLs</ContextMenu.CheckboxItem>
              <ContextMenu.Separator />
              <ContextMenu.RadioGroup defaultValue="pedro">
                <ContextMenu.Label>People</ContextMenu.Label>
                <ContextMenu.RadioItem value="pedro">Pedro Duarte</ContextMenu.RadioItem>
                <ContextMenu.RadioItem value="colm">Colm Tuite</ContextMenu.RadioItem>
              </ContextMenu.RadioGroup>
            </ContextMenu.Content>
          </ContextMenu.Root>
        </Demo>
      </Section>

      <Section {...toc[6]}>
        <P>
          <Code>ContextMenu.Label</Code> is a gray heading that can&apos;t be chosen. Inside a{' '}
          <Code>ContextMenu.Group</Code> or <Code>RadioGroup</Code> it names that group for screen
          readers; outside one it is only text, as in Radix Themes.
        </P>
        <Demo>
          <ContextMenu.Root>
            <RightClickZone />
            <ContextMenu.Content>
              <ContextMenu.Group>
                <ContextMenu.Label>Clipboard</ContextMenu.Label>
                <ContextMenu.Item shortcut="⌘ X">Cut</ContextMenu.Item>
                <ContextMenu.Item shortcut="⌘ C">Copy</ContextMenu.Item>
                <ContextMenu.Item shortcut="⌘ V">Paste</ContextMenu.Item>
              </ContextMenu.Group>
              <ContextMenu.Group>
                <ContextMenu.Label>History</ContextMenu.Label>
                <ContextMenu.Item shortcut="⌘ Z">Undo</ContextMenu.Item>
                <ContextMenu.Item shortcut="⌘ ⇧ Z" disabled>
                  Redo
                </ContextMenu.Item>
              </ContextMenu.Group>
            </ContextMenu.Content>
          </ContextMenu.Root>
        </Demo>
      </Section>
    </DocsPage>
  );
}
