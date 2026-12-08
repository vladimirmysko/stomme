import type { Metadata } from 'next';
import { Code, Strong } from '@vladimirmysko/stomme';

import {
  BasicDemo,
  ContentVariantDemo,
  FieldDemo,
  GroupsDemo,
  MultipleDemo,
  ObjectsDemo,
  SizeDemo,
  VariantDemo,
} from '../../_components/combobox-demos';
import { CodeBlock, Demo, DocsPage, P, Section } from '../../_components/docs-page';

export const metadata: Metadata = { title: 'Combobox' };

const toc = [
  { id: 'usage-guidelines', title: 'Usage guidelines' },
  { id: 'size', title: 'Size' },
  { id: 'variant', title: 'Variant' },
  { id: 'highlight', title: 'Highlight' },
  { id: 'label', title: 'Label' },
  { id: 'multiple', title: 'Multiple' },
  { id: 'objects', title: 'Object items' },
  { id: 'groups', title: 'Groups' },
] as const;

export default function ComboboxPage() {
  return (
    <DocsPage
      title="Combobox"
      description="A choice from a list, filtered as you type. Base UI's Combobox, in Radix Themes' manner: a text field with Select's list."
      toc={toc}
    >
      <Demo>
        <BasicDemo />
      </Demo>
      <CodeBlock title="Anatomy">{`
import { Combobox } from '@vladimirmysko/stomme';

<Combobox.Root items={fruits}>
  <Combobox.Input>
    <Combobox.Slot>
      <Combobox.Clear />
      <Combobox.Trigger />
    </Combobox.Slot>
  </Combobox.Input>
  <Combobox.Content>
    <Combobox.Empty />
    <Combobox.List>
      {(fruit) => <Combobox.Item key={fruit} value={fruit} />}
    </Combobox.List>
  </Combobox.Content>
</Combobox.Root>
`}</CodeBlock>
      <P>
        Built on Base UI&rsquo;s Combobox; Radix Themes has none, so it reads as an Autocomplete:
        the input is a <Code>Field.Control</Code>&rsquo;s text field and the list is Select&rsquo;s,
        with a check before the selected item. <Code>items</Code> on the root are filtered by what
        is typed, and <Code>Combobox.List</Code> renders the matches with its function child. Focus
        stays in the input: the arrow keys move the highlight, Enter selects it and Escape closes
        the list. The value is held by <Code>value</Code>, <Code>defaultValue</Code> and{' '}
        <Code>onValueChange</Code>, and <Code>name</Code> submits it with a form.
      </P>

      <Section {...toc[0]}>
        <P>
          <Strong>The value is one of the items.</Strong> Typing only filters the list, and the
          input goes back to the selected item&rsquo;s label when it loses focus. For free text with
          suggestions, use an Autocomplete.
        </P>
        <P>
          <Strong>Say when nothing matches</Strong> with <Code>Combobox.Empty</Code>; without it,
          the list hides until something matches again. Keep <Code>Combobox.Empty</Code> and{' '}
          <Code>Combobox.Status</Code> rendered and change their children, since screen readers
          announce what appears in them; they take no room while empty.
        </P>
        <P>
          <Strong>Give the list a way to open</Strong> without typing: a{' '}
          <Code>Combobox.Trigger</Code>, which also shows that there is a list to choose from. A
          click in the input opens it too, unless <Code>openOnInputClick</Code> is{' '}
          <Code>false</Code>.
        </P>
      </Section>

      <Section {...toc[1]}>
        <P>
          <Code>size</Code> on the root (<Code>&quot;1&quot;</Code> to <Code>&quot;3&quot;</Code>,
          responsive) sizes the input as a field of that size, the list and chips to match, and the
          clear and trigger buttons. It is <Code>&quot;2&quot;</Code> unless set;{' '}
          <Code>Combobox.Input</Code>, <Code>Combobox.InputGroup</Code> and{' '}
          <Code>Combobox.Content</Code> also take their own.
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
          As in Select, <Code>variant</Code> on <Code>Combobox.Content</Code> sets how the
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
          <Code>Field.Label</Code> around the combobox, which also brings{' '}
          <Code>Field.Description</Code> and validation, or with <Code>aria-label</Code>.
        </P>
        <Demo>
          <FieldDemo />
        </Demo>
      </Section>

      <Section {...toc[5]}>
        <P>
          <Code>multiple</Code> on the root selects many, and the value is an array. Show them as
          chips: a <Code>Combobox.InputGroup</Code> holds <Code>Combobox.Chips</Code>, which holds a{' '}
          <Code>Combobox.Chip</Code> for each value, from <Code>Combobox.Value</Code>&rsquo;s
          function child, and the <Code>Combobox.Input</Code> after them. The box grows as the chips
          wrap. Arrow keys move from the input to the chips, and Backspace removes the last one or
          the focused one. Give each <Code>Combobox.ChipRemove</Code> a label that names its value.
        </P>
        <CodeBlock>{`
<Combobox.Root items={fruits} multiple>
  <Combobox.InputGroup>
    <Combobox.Chips aria-label="Selected fruits">
      <Combobox.Value>
        {(values) =>
          values.map((fruit) => (
            <Combobox.Chip key={fruit}>
              {fruit}
              <Combobox.ChipRemove aria-label={\`Remove \${fruit}\`} />
            </Combobox.Chip>
          ))
        }
      </Combobox.Value>
      <Combobox.Input placeholder="Add a fruit" />
    </Combobox.Chips>
    <Combobox.Slot side="right">
      <Combobox.Clear />
    </Combobox.Slot>
  </Combobox.InputGroup>
  <Combobox.Content>…</Combobox.Content>
</Combobox.Root>
`}</CodeBlock>
        <Demo>
          <MultipleDemo />
        </Demo>
      </Section>

      <Section {...toc[6]}>
        <P>
          Items with a <Code>value</Code> and a <Code>label</Code> work as they are. For other
          records, <Code>Combobox.createItems</Code> says which field identifies each and which is
          its label, so the value is the id while the list shows and filters by the label. Make the
          collection once, outside render, or in a <Code>useMemo</Code>. Records as values work too,
          with <Code>itemToStringLabel</Code> and <Code>isItemEqualToValue</Code> on the root.
        </P>
        <CodeBlock>{`
const countryItems = Combobox.createItems(countries, {
  getValue: (country) => country.code,
  getLabel: (country) => country.name,
});

<Combobox.Root items={countryItems} value={code} onValueChange={setCode}>
  …
  <Combobox.List>
    {(country) => (
      <Combobox.Item key={country.code} value={country.code}>
        {country.name}
      </Combobox.Item>
    )}
  </Combobox.List>
</Combobox.Root>
`}</CodeBlock>
        <Demo>
          <ObjectsDemo />
        </Demo>
      </Section>

      <Section {...toc[7]}>
        <P>
          Items can come in groups, each an object with its <Code>items</Code>. The list&rsquo;s
          function child then renders each group: a <Code>Combobox.Group</Code> given its items, a{' '}
          <Code>Combobox.GroupLabel</Code>, and a <Code>Combobox.Collection</Code> that renders the
          group&rsquo;s matches. Groups with no match are left out. <Code>Combobox.Separator</Code>{' '}
          rules them apart.
        </P>
        <Demo>
          <GroupsDemo />
        </Demo>
      </Section>
    </DocsPage>
  );
}
