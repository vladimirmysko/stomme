import type { Metadata } from 'next';
import { Button, Code, Flex, IconButton, Strong, Tooltip } from '@vladimirmysko/stomme';
import { InfoCircledIcon, PlusIcon } from '@vladimirmysko/stomme/icons';

import { CodeBlock, Demo, DocsPage, P, Section } from '../../_components/docs-page';

export const metadata: Metadata = { title: 'Tooltip' };

const toc = [
  { id: 'usage-guidelines', title: 'Usage guidelines' },
  { id: 'width', title: 'Width' },
  { id: 'placement', title: 'Placement' },
  { id: 'delay', title: 'Delay' },
] as const;

export default function TooltipPage() {
  return (
    <DocsPage
      title="Tooltip"
      description="A short label for an element, shown while it is hovered or focused. Base UI's Tooltip, with Radix Themes' API and look."
      toc={toc}
    >
      <Demo>
        <Tooltip content="Add to library">
          <IconButton radius="full" aria-label="Add to library">
            <PlusIcon />
          </IconButton>
        </Tooltip>
      </Demo>
      <CodeBlock title="Anatomy">{`
import { IconButton, Tooltip } from '@vladimirmysko/stomme';

<Tooltip content="Add to library">
  <IconButton aria-label="Add to library" />
</Tooltip>
`}</CodeBlock>

      <Section {...toc[0]}>
        <P>
          <Strong>Wrap one element</Strong>: <Code>Tooltip</Code> makes its child the trigger,
          adding the handlers and ARIA that tie the two together, so the child has to take a{' '}
          <Code>ref</Code> and pass its props on, as every stomme component does.
        </P>
        <P>
          <Strong>Keep it to a label.</Strong> It only opens for a pointer or keyboard focus, never
          on touch, so put nothing in it people need, and nothing to click: for that, use a Popover.
          An icon button still needs its own <Code>aria-label</Code>.
        </P>
        <P>
          <Strong>Disabled buttons get no tooltip</Strong>: they fire no pointer or focus events.
          Use <Code>disabled</Code> on the Tooltip to turn it off instead.
        </P>
      </Section>

      <Section {...toc[1]}>
        <P>
          The tooltip is at most 360px wide unless <Code>maxWidth</Code> says otherwise;{' '}
          <Code>width</Code> and <Code>minWidth</Code> work as on Box. <Code>content</Code> is set
          as size 1 text in a paragraph.
        </P>
        <Demo>
          <Tooltip
            maxWidth="240px"
            content="The tooltip wraps at 240px here, and at 360px unless told otherwise."
          >
            <IconButton variant="ghost" aria-label="More">
              <InfoCircledIcon />
            </IconButton>
          </Tooltip>
        </Demo>
      </Section>

      <Section {...toc[2]}>
        <P>
          As in Radix Themes, the tooltip opens above the trigger, centred on it, with the
          arrow&apos;s tip 4px away, and keeps 10px from the edges of the viewport, flipping to the
          other side when there is no room. <Code>side</Code>, <Code>sideOffset</Code>,{' '}
          <Code>align</Code>, <Code>alignOffset</Code> and <Code>collisionPadding</Code> change
          that.
        </P>
        <Demo>
          <Flex gap="3">
            {(['top', 'right', 'bottom', 'left'] as const).map((side) => (
              <Tooltip key={side} side={side} content={`On the ${side}`}>
                <Button variant="soft">{side}</Button>
              </Tooltip>
            ))}
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[3]}>
        <P>
          Tooltips open 200ms after the pointer comes to rest on the trigger and at once when it is
          focused. Once one has opened, its neighbours open without the delay for 300ms after it
          closes. The root <Code>Theme</Code> sets these, as Radix Themes&apos; does;{' '}
          <Code>delay</Code> and <Code>closeDelay</Code> on a Tooltip change its own.
        </P>
        <Demo>
          <Flex gap="3">
            <Tooltip content="Opened at once" delay={0}>
              <Button variant="soft">No delay</Button>
            </Tooltip>
            <Tooltip content="Opened after 800ms" delay={800}>
              <Button variant="soft">Waits 800ms</Button>
            </Tooltip>
          </Flex>
        </Demo>
      </Section>
    </DocsPage>
  );
}
