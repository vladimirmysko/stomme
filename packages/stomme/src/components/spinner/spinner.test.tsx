import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import { Spinner } from './spinner';

afterEach(cleanup);

describe('Spinner', () => {
  it('renders eight leaves at size 2', () => {
    const { container } = render(<Spinner />);
    const spinner = container.firstElementChild;
    expect(spinner?.className).toBe('st-Spinner st-r-size-2');
    expect(spinner?.querySelectorAll('.st-SpinnerLeaf')).toHaveLength(8);
  });

  it('maps a responsive size and margins', () => {
    const { container } = render(<Spinner size={{ initial: '1', sm: '3' }} m="2" />);
    expect(container.firstElementChild?.className).toBe(
      'st-Spinner st-r-size-1 sm:st-r-size-3 st-r-m-2',
    );
  });

  it('renders only the children when not loading', () => {
    const { container } = render(
      <Spinner loading={false}>
        <span>Ready</span>
      </Spinner>,
    );
    expect(container.innerHTML).toBe('<span>Ready</span>');
  });

  it('covers its children while loading, keeping them laid out but hidden', () => {
    const { container } = render(
      <Spinner>
        <span>Ready</span>
      </Spinner>,
    );
    expect(container.firstElementChild?.className).toBe('st-SpinnerContainer');
    expect(screen.getByText('Ready').parentElement?.getAttribute('aria-hidden')).toBe('true');
    expect(container.querySelector('.st-SpinnerOverlay > .st-Spinner')).not.toBeNull();
  });
});
