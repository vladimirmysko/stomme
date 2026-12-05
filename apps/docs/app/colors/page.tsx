import type { Metadata } from 'next';
import { accentColors, Code, grayColors, Theme } from '@vladimirmysko/stomme';

import { DocsPage, P, Section } from '../_components/docs-page';
import { Scale, ScaleSteps } from '../_components/examples';

export const metadata: Metadata = { title: 'Colours' };

const toc = [
  { id: 'accent-colours', title: 'Accent colours' },
  { id: 'gray-colours', title: 'Gray colours' },
] as const;

export default function Colors() {
  return (
    <DocsPage
      title="Colours"
      description="Every Radix Colors scale, as twelve steps from background to text. Each scale has a solid and an alpha version and adapts to light and dark."
      toc={toc}
    >
      <Section {...toc[0]}>
        <P>
          Inside a Theme, <Code>--accent-1</Code> to <Code>--accent-12</Code> are the steps of its
          accent colour and <Code>--accent-a1</Code> to <Code>--accent-a12</Code> their alpha
          versions. Each row below is a <Code>&lt;Theme accentColor&gt;</Code> with that colour.
        </P>
        <ScaleSteps />
        {accentColors.map((color) => (
          <Theme key={color} accentColor={color}>
            <Scale label={color} />
          </Theme>
        ))}
      </Section>

      <Section {...toc[1]}>
        <P>
          The grays, solid and alpha. <Code>--gray-1</Code> to <Code>--gray-12</Code> follow the
          Theme&apos;s <Code>grayColor</Code>.
        </P>
        <ScaleSteps />
        {grayColors.map((gray) => (
          <Theme key={gray} accentColor="gray" grayColor={gray}>
            <Scale label={gray} />
            <Scale label={`${gray} alpha`} alpha />
          </Theme>
        ))}
      </Section>
    </DocsPage>
  );
}
