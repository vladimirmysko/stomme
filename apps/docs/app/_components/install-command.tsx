import { CodeBlock } from '@vladimirmysko/stomme';

import styles from './docs.module.css';
import { HighlightedCode } from './highlighted-code';

const packageManagers = [
  { name: 'npm', command: 'npm install' },
  { name: 'pnpm', command: 'pnpm add' },
  { name: 'yarn', command: 'yarn add' },
  { name: 'bun', command: 'bun add' },
] as const;

/**
 * The command that installs `packages`, with a tab for each package manager.
 * Every one on the site shares the reader's choice.
 */
export function InstallCommand({
  packages,
  className = styles.codeBlock,
}: {
  packages: string;
  className?: string;
}) {
  return (
    <CodeBlock.Root className={className}>
      <CodeBlock.Tabs defaultValue="npm" syncKey="package-manager">
        <CodeBlock.Header>
          <CodeBlock.TabList aria-label="Package manager">
            {packageManagers.map(({ name }) => (
              <CodeBlock.Tab key={name} value={name}>
                {name}
              </CodeBlock.Tab>
            ))}
          </CodeBlock.TabList>
          <CodeBlock.CopyButton />
        </CodeBlock.Header>
        {packageManagers.map(({ name, command }) => (
          <CodeBlock.TabPanel key={name} value={name}>
            <HighlightedCode code={`${command} ${packages}`} lang="bash" />
          </CodeBlock.TabPanel>
        ))}
      </CodeBlock.Tabs>
    </CodeBlock.Root>
  );
}
