import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import { Container } from './container';

afterEach(cleanup);

describe('Container', () => {
  it('wraps its children in an inner element and defaults to size 4', () => {
    render(
      <Container data-testid="container" px="4">
        <p>content</p>
      </Container>,
    );
    const container = screen.getByTestId('container');
    expect(container.className).toBe('st-Container st-r-size-4 st-r-px-4');
    const inner = container.firstElementChild;
    expect(inner?.className).toBe('st-ContainerInner');
    expect(inner?.textContent).toBe('content');
  });

  it('takes a responsive size, display and align', () => {
    render(
      <Container
        data-testid="container"
        size={{ initial: '1', lg: '3' }}
        display={{ initial: 'none', sm: 'initial' }}
        align="left"
      />,
    );
    expect(screen.getByTestId('container').className).toBe(
      'st-Container st-r-size-1 lg:st-r-size-3 st-r-display-none sm:st-r-display-initial st-r-ai-left',
    );
  });

  it('keeps the inner element when rendering another element', () => {
    render(<Container data-testid="container" render={<main />} />);
    const container = screen.getByTestId('container');
    expect(container.tagName).toBe('MAIN');
    expect(container.firstElementChild?.className).toBe('st-ContainerInner');
  });
});
