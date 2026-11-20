import * as React from 'react';
import { describe, expect, it } from 'vitest';

import { edgeElements } from './edge-elements';

const icon = <svg />;

describe('edgeElements', () => {
  it('finds an element before or after text', () => {
    expect(edgeElements([icon, ' Save'])).toEqual({ start: true, end: false });
    expect(edgeElements(['Next ', icon])).toEqual({ start: false, end: true });
    expect(edgeElements([icon, 'Both', icon])).toEqual({ start: true, end: true });
    expect(edgeElements('Save')).toEqual({ start: false, end: false });
  });

  it('skips what a flex container does not lay out', () => {
    expect(edgeElements([null, icon, false, 'Save', ' ', undefined])).toEqual({
      start: true,
      end: false,
    });
  });

  it('looks through fragments', () => {
    expect(
      edgeElements(
        <>
          Save
          <>{icon}</>
        </>,
      ),
    ).toEqual({ start: false, end: true });
  });

  it('leaves a lone element alone', () => {
    expect(edgeElements(icon)).toEqual({ start: false, end: false });
    expect(edgeElements([icon, ' '])).toEqual({ start: false, end: false });
  });
});
