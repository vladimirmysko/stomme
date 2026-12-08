import { CodeBlock as StommeCodeBlock, Heading, Text } from '@vladimirmysko/stomme';

import styles from './docs.module.css';
import { HighlightedCode, type CodeLanguage } from './highlighted-code';

export interface TocEntry {
  id: string;
  title: string;
}

/**
 * One page of the docs: a title, a lead paragraph, the sections, and an "On
 * this page" list beside them from `lg` up. `toc` lists the sections' ids and
 * titles in the order they appear; each `<Section>` takes the same pair.
 */
export function DocsPage({
  title,
  description,
  toc,
  children,
}: {
  title: string;
  description: React.ReactNode;
  toc: readonly TocEntry[];
  children: React.ReactNode;
}) {
  return (
    <div className={styles.page}>
      <article className={styles.article}>
        <header className={styles.pageHeader}>
          <Heading render={<h1 />} size="8">
            {title}
          </Heading>
          <Text render={<p />} size="4" color="gray" mt="3">
            {description}
          </Text>
        </header>
        {children}
      </article>

      {toc.length > 0 && (
        <nav aria-labelledby="toc-heading" className={styles.toc}>
          <h2 id="toc-heading" className={styles.tocHeading}>
            On this page
          </h2>
          <ul className={styles.tocList}>
            {toc.map((entry) => (
              <li key={entry.id}>
                <a href={`#${entry.id}`} className={styles.tocLink}>
                  {entry.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}

export function Section({ id, title, children }: TocEntry & { children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className={styles.section}>
      <Heading render={<h2 id={id} />} size="6" mb="3" className={styles.sectionHeading}>
        {title}
      </Heading>
      {children}
    </section>
  );
}

/** A smaller heading inside a section, left out of the "On this page" list. */
export function SubHeading({ children }: { children: React.ReactNode }) {
  return (
    <Heading render={<h3 />} size="4" mt="6" mb="2">
      {children}
    </Heading>
  );
}

/** A paragraph of body text. */
export function P({ children }: { children: React.ReactNode }) {
  return (
    <Text render={<p />} size="3" mb="4">
      {children}
    </Text>
  );
}

/**
 * A live example in a bordered frame. `center` (the default) puts small
 * examples in the middle of a roomy frame; `stretch` lets wide ones fill it.
 */
export function Demo({
  layout = 'center',
  children,
}: {
  layout?: 'center' | 'stretch';
  children: React.ReactNode;
}) {
  return (
    <div className={styles.demo} data-layout={layout}>
      {children}
    </div>
  );
}

/**
 * A block of code, highlighted on the server, with an optional file name or
 * label above it and a copy button. The language follows the title: `bash`
 * for a terminal, `css` for a stylesheet, `tsx` otherwise.
 */
export function CodeBlock({
  title,
  lang = title === 'Terminal' ? 'bash' : title?.endsWith('.css') ? 'css' : 'tsx',
  children,
}: {
  title?: string;
  lang?: CodeLanguage;
  children: string;
}) {
  return (
    <StommeCodeBlock.Root className={styles.codeBlock}>
      {title === undefined ? (
        <StommeCodeBlock.CopyButton />
      ) : (
        <StommeCodeBlock.Header>
          <StommeCodeBlock.Title>{title}</StommeCodeBlock.Title>
          <StommeCodeBlock.CopyButton />
        </StommeCodeBlock.Header>
      )}
      <HighlightedCode code={children.trim()} lang={lang} />
    </StommeCodeBlock.Root>
  );
}
