import type { Metadata } from 'next';
import { Code, Strong } from '@vladimirmysko/stomme';

import {
  AsyncDemo,
  BasicDemo,
  ContentVariantDemo,
  FieldDemo,
  GroupsDemo,
  InlineDemo,
  LimitDemo,
  SizeDemo,
  TriggerDemo,
  VariantDemo,
} from '../../_components/autocomplete-demos';
import { CodeBlock, Demo, DocsPage, P, Section } from '../../_components/docs-page';

export const metadata: Metadata = { title: 'Autocomplete' };

const toc = [
  { id: 'usage-guidelines', title: 'Usage guidelines' },
  { id: 'size', title: 'Size' },
  { id: 'variant', title: 'Variant' },
  { id: 'highlight', title: 'Highlight' },
  { id: 'label', title: 'Label' },
  { id: 'buttons', title: 'Clear and trigger' },
  { id: 'groups', title: 'Groups' },
  { id: 'inline-completion', title: 'Inline completion' },
  { id: 'async', title: 'Async search' },
  { id: 'limit', title: 'Limit' },
] as const;

export default function AutocompletePage() {
  return (
    <DocsPage
      title="Autocomplete"
      description="A text field that suggests values as you type. Base UI's Autocomplete, in Radix Themes' manner: a text field with Select's list."
      toc={toc}
    >
      <Demo>
        <BasicDemo />
      </Demo>
      <CodeBlock title="Anatomy">{`
import { Autocomplete } from '@vladimirmysko/stomme';

<Autocomplete.Root items={fruits}>
  <Autocomplete.Input>
    <Autocomplete.Slot />
  </Autocomplete.Input>
  <Autocomplete.Content>
    <Autocomplete.Empty />
    <Autocomplete.List>
      {(fruit) => <Autocomplete.Item key={fruit} value={fruit} />}
    </Autocomplete.List>
  </Autocomplete.Content>
</Autocomplete.Root>
`}</CodeBlock>
      <P>
        Built on Base UI&rsquo;s Autocomplete; Radix Themes has none, so the input is a{' '}
        <Code>Field.Control</Code>&rsquo;s text field and the list is Select&rsquo;s.{' '}
        <Code>items</Code> on the root are filtered by what is typed, and{' '}
        <Code>Autocomplete.List</Code> renders the matches with its function child. Focus stays in
        the input: the arrow keys move the highlight, Enter picks it and Escape closes the list.
        Object items need <Code>itemToStringValue</Code> to say what text they fill the input with,
        unless they have a <Code>label</Code>.
      </P>

      <Section {...toc[0]}>
        <P>
          <Strong>The value is free text.</Strong> Suggestions help to write it, but anything typed
          is kept, so use an autocomplete for a search or a value that may not be listed. For a
          choice from the list only, use a select.
        </P>
        <P>
          <Strong>Say when nothing matches</Strong> with <Code>Autocomplete.Empty</Code>; without
          it, the list hides until something matches again. Keep <Code>Autocomplete.Empty</Code> and{' '}
          <Code>Autocomplete.Status</Code> rendered and change their children, since screen readers
          announce what appears in them; they take no room while empty.
        </P>
      </Section>

      <Section {...toc[1]}>
        <P>
          <Code>size</Code> on the root (<Code>&quot;1&quot;</Code> to <Code>&quot;3&quot;</Code>,
          responsive) sizes the input as a field of that size, the list to match, and the clear and
          trigger buttons. It is <Code>&quot;2&quot;</Code> unless set;{' '}
          <Code>Autocomplete.Input</Code> and <Code>Autocomplete.Content</Code> also take their own.
        </P>
        <Demo layout="stretch">
          <SizeDemo />
        </Demo>
      </Section>

      <Section {...toc[2]}>
        <P>
          The input takes a field&rsquo;s <Code>variant</Code> (<Code>surface</Code>, the default,{' '}
          <Code>classic</Code> or <Code>soft</Code>), <Code>color</Code> and <Code>radius</Code>,
          and the margin props.
        </P>
        <Demo layout="stretch">
          <VariantDemo />
        </Demo>
      </Section>

      <Section {...toc[3]}>
        <P>
          As in Select, <Code>variant</Code> on <Code>Autocomplete.Content</Code> sets how the
          highlighted item is filled: <Code>solid</Code> (the default) or <Code>soft</Code>.{' '}
          <Code>highContrast</Code> fills a solid one with the accent&rsquo;s step 12, and{' '}
          <Code>color</Code> gives the list its own accent.
        </P>
        <Demo layout="stretch">
          <ContentVariantDemo />
        </Demo>
        <P>
          The list is at least as wide as the input and scrolls past 384px or the edge of the
          viewport. The width and height props (<Code>width</Code>, <Code>maxHeight</Code>, …) work
          as on Box, and Base UI&rsquo;s positioning props (<Code>side</Code>,{' '}
          <Code>sideOffset</Code>, <Code>align</Code>, …) move it from its place 4px below the
          input.
        </P>
      </Section>

      <Section {...toc[4]}>
        <P>
          Give the input a name as you would a field: with <Code>Field.Root</Code> and{' '}
          <Code>Field.Label</Code> around the autocomplete, which also brings{' '}
          <Code>Field.Description</Code> and validation, or with <Code>aria-label</Code>.
        </P>
        <CodeBlock>{`
<Field.Root>
  <Field.Label>Favourite fruit</Field.Label>
  <Autocomplete.Root items={fruits}>
    <Autocomplete.Input />
    <Autocomplete.Content>…</Autocomplete.Content>
  </Autocomplete.Root>
  <Field.Description>Any fruit will do, listed or not.</Field.Description>
</Field.Root>
`}</CodeBlock>
        <Demo>
          <FieldDemo />
        </Demo>
      </Section>

      <Section {...toc[5]}>
        <P>
          <Code>Autocomplete.Slot</Code>s go beside the text as a field&rsquo;s do: the first at the
          start, any after it at the end, or the side <Code>side</Code> says.{' '}
          <Code>Autocomplete.Clear</Code> empties the input and shows only while it has text;{' '}
          <Code>Autocomplete.Trigger</Code> opens and closes the list. Both are gray ghost icon
          buttons sized to the field; <Code>render</Code> gives them another look.{' '}
          <Code>openOnInputClick</Code> on the root opens the list on a click in the input too.
        </P>
        <CodeBlock>{`
<Autocomplete.Root items={fruits} openOnInputClick>
  <Autocomplete.Input>
    <Autocomplete.Slot side="right">
      <Autocomplete.Clear />
      <Autocomplete.Trigger />
    </Autocomplete.Slot>
  </Autocomplete.Input>
  …
</Autocomplete.Root>
`}</CodeBlock>
        <Demo>
          <TriggerDemo />
        </Demo>
      </Section>

      <Section {...toc[6]}>
        <P>
          Items can come in groups, each an object with its <Code>items</Code>. The list&rsquo;s
          function child then renders each group: an <Code>Autocomplete.Group</Code> given its
          items, an <Code>Autocomplete.GroupLabel</Code>, and an{' '}
          <Code>Autocomplete.Collection</Code> that renders the group&rsquo;s matches. Groups with
          no match are left out. <Code>Autocomplete.Separator</Code> rules them apart.
        </P>
        <CodeBlock>{`
<Autocomplete.Root items={[{ value: 'Fruits', items: ['Apple', …] }, …]}>
  …
  <Autocomplete.List>
    {(group) => (
      <Autocomplete.Group key={group.value} items={group.items}>
        <Autocomplete.GroupLabel>{group.value}</Autocomplete.GroupLabel>
        <Autocomplete.Collection>
          {(item) => <Autocomplete.Item key={item} value={item}>{item}</Autocomplete.Item>}
        </Autocomplete.Collection>
      </Autocomplete.Group>
    )}
  </Autocomplete.List>
</Autocomplete.Root>
`}</CodeBlock>
        <Demo>
          <GroupsDemo />
        </Demo>
      </Section>

      <Section {...toc[7]}>
        <P>
          <Code>mode=&quot;both&quot;</Code> fills the input with the highlighted item as the arrow
          keys move, still filtering by what was typed; <Code>&quot;inline&quot;</Code> does so
          without filtering, and <Code>&quot;none&quot;</Code> neither. <Code>autoHighlight</Code>{' '}
          highlights the first match as you type, so Enter picks it.
        </P>
        <Demo layout="stretch">
          <InlineDemo />
        </Demo>
      </Section>

      <Section {...toc[8]}>
        <P>
          To search elsewhere, set <Code>filter={'{null}'}</Code>, keep the value with{' '}
          <Code>value</Code> and <Code>onValueChange</Code>, and pass the results as{' '}
          <Code>items</Code>. <Code>Autocomplete.Status</Code> says what is happening, and{' '}
          <Code>Autocomplete.useFilter()</Code> gives Base UI&rsquo;s locale-aware matchers (
          <Code>contains</Code>, <Code>startsWith</Code>, <Code>endsWith</Code>) for your own
          filtering.
        </P>
        <CodeBlock>{`
<Autocomplete.Root items={results} filter={null} value={value} onValueChange={setValue}>
  <Autocomplete.Input />
  <Autocomplete.Content aria-busy={loading}>
    <Autocomplete.Status>{loading ? <><Spinner size="1" /> Searching…</> : null}</Autocomplete.Status>
    <Autocomplete.List>…</Autocomplete.List>
  </Autocomplete.Content>
</Autocomplete.Root>
`}</CodeBlock>
        <Demo>
          <AsyncDemo />
        </Demo>
      </Section>

      <Section {...toc[9]}>
        <P>
          <Code>limit</Code> shows only that many matches; a status can say how many more there are.
        </P>
        <Demo>
          <LimitDemo />
        </Demo>
      </Section>
    </DocsPage>
  );
}
