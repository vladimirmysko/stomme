import { cleanup, render } from '@testing-library/react';
import * as React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, describe, expect, it } from 'vitest';

import { iconInsets } from '../../scripts/icon-bounds';
import { componentName, existingIcons, parseIcon, radixShapes } from '../../scripts/icons';
import * as icons from './index';

afterEach(cleanup);

const names = await existingIcons();
const components = icons as unknown as Record<
  string,
  (props: icons.IconProps) => React.ReactElement
>;

describe('icons', () => {
  it('exports every icon file under its Radix name', () => {
    expect(names.length).toBeGreaterThan(0);
    expect(Object.keys(icons).sort()).toEqual(names.map(componentName).sort());
  });

  // Catches hand edits and a Radix update that wasn't regenerated.
  it.each(names)('%s draws the same shapes as Radix Icons', (name) => {
    const Component = components[componentName(name)];
    if (Component === undefined) throw new Error(`No export for ${name}`);
    const { svg, shapes } = parseIcon(renderToStaticMarkup(<Component />));
    expect(svg).toMatchObject({ width: '15', height: '15', viewBox: '0 0 15 15' });
    expect(shapes).toEqual(radixShapes(name));
  });

  it.each(names)('%s carries the empty space beside its drawing', (name) => {
    const Component = components[componentName(name)];
    if (Component === undefined) throw new Error(`No export for ${name}`);
    const { container } = render(<Component />);
    const style = container.querySelector('svg')?.style;
    const { left, right } = iconInsets(radixShapes(name));
    expect(style?.getPropertyValue('--icon-inset-left')).toBe(String(left));
    expect(style?.getPropertyValue('--icon-inset-right')).toBe(String(right));
  });

  it('merges its own style over the insets', () => {
    const { container } = render(
      <icons.PlusIcon style={{ color: 'red', '--icon-inset-left': 0 } as React.CSSProperties} />,
    );
    const style = container.querySelector('svg')?.style;
    expect(style?.color).toBe('red');
    expect(style?.getPropertyValue('--icon-inset-left')).toBe('0');
    expect(style?.getPropertyValue('--icon-inset-right')).toBe('2.25');
  });

  it('is decorative unless it has a label', () => {
    const { container } = render(
      <>
        <icons.CheckIcon />
        <icons.CheckIcon aria-label="Done" />
      </>,
    );
    const [decorative, labelled] = container.querySelectorAll('svg');
    expect(decorative?.getAttribute('aria-hidden')).toBe('true');
    expect(decorative?.hasAttribute('role')).toBe(false);
    expect(labelled?.hasAttribute('aria-hidden')).toBe(false);
    expect(labelled?.getAttribute('role')).toBe('img');
  });

  it('can be sized by its parent unless it has its own width or height', () => {
    const { container } = render(
      <>
        <icons.CheckIcon className="x" />
        <icons.CheckIcon width="20" />
        <icons.CheckIcon height="20" />
      </>,
    );
    const [auto, wide, tall] = container.querySelectorAll('svg');
    expect(auto?.getAttribute('class')).toBe('st-Icon x');
    expect(auto?.getAttribute('width')).toBe('15');
    expect(wide?.hasAttribute('class')).toBe(false);
    expect(tall?.hasAttribute('class')).toBe(false);
  });

  it('fills with the text colour and passes svg props and ref through', () => {
    const ref = React.createRef<SVGSVGElement>();
    const { container } = render(
      <icons.CheckIcon ref={ref} width="20" height="20" className="x" color="red" />,
    );
    const svg = container.querySelector('svg');
    expect(ref.current).toBe(svg);
    expect(svg?.getAttribute('fill')).toBe('currentColor');
    expect(svg?.getAttribute('width')).toBe('20');
    expect(svg?.getAttribute('class')).toBe('x');
    expect(svg?.getAttribute('color')).toBe('red');
  });
});
