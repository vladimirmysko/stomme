import { cleanup, render, screen } from '@testing-library/react';
import { bundle } from 'lightningcss';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';

import { targets } from '../../scripts/css-targets';
import { Theme } from '../components/theme';
import { addStyles } from '../test/styles';

// docs/decisions/0025-text-direction.md
const src = join(import.meta.dirname, '..');

afterEach(cleanup);

describe('Text direction in CSS', () => {
  it('never uses :dir(), which bundlers lower to a list of :lang()s', () => {
    const files = readdirSync(src, { recursive: true, encoding: 'utf8' }).filter((file) =>
      file.endsWith('.css'),
    );
    expect(files.length).toBeGreaterThan(0);
    const offenders = files.filter((file) =>
      readFileSync(join(src, file), 'utf8')
        .replaceAll(/\/\*[\s\S]*?\*\//g, '')
        .includes(':dir('),
    );
    expect(offenders).toEqual([]);
  });

  it('ships no :lang() rules after lowering', () => {
    const { code } = bundle({ filename: join(src, 'styles/components.css'), targets });
    expect(new TextDecoder().decode(code)).not.toContain(':lang(');
  });

  describe('--stomme-rtl', () => {
    let removeStyles: () => void;
    beforeAll(() => {
      removeStyles = addStyles();
    });
    afterAll(() => {
      removeStyles();
    });

    const rtl = (testId: string) =>
      getComputedStyle(screen.getByTestId(testId)).getPropertyValue('--stomme-rtl');

    it('follows the nearest dir attribute, in any case', () => {
      render(
        <div data-testid="none">
          <div dir="RTL" data-testid="rtl">
            <div data-testid="inherited">
              <div dir="ltr" data-testid="ltr">
                <div dir="auto" data-testid="auto" />
              </div>
            </div>
          </div>
        </div>,
      );
      // Unset means left to right: rules read it as `var(--stomme-rtl, 0)`.
      expect(rtl('none')).toBe('');
      expect(rtl('rtl')).toBe('1');
      expect(rtl('inherited')).toBe('1');
      expect(rtl('ltr')).toBe('0');
      // `auto` depends on the text, which CSS can't see; it keeps the parent's.
      expect(rtl('auto')).toBe('0');
    });

    it('is set by a Theme with dir', () => {
      render(
        <Theme dir="rtl">
          <span data-testid="inside" />
        </Theme>,
      );
      expect(rtl('inside')).toBe('1');
    });
  });
});
