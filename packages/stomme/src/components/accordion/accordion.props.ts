import type { PropDef } from '../../props/prop-def';

export const accordionSizes = ['1', '2', '3'] as const;
export type AccordionSize = (typeof accordionSizes)[number];

/** Which edges lose their inline padding. */
export const accordionTrims = ['normal', 'start', 'end', 'both'] as const;
export type AccordionTrim = (typeof accordionTrims)[number];

export const accordionVariants = ['ghost', 'surface'] as const;
export type AccordionVariant = (typeof accordionVariants)[number];

interface AccordionSizeStyle {
  /** Step of the type scale for the font size, line height and letter spacing. */
  text: string;
  paddingY: string;
  paddingX: string;
  /** Between the trigger's label and its chevron. */
  gap: string;
  radius: string;
}

/*
 * Radix Themes has no Accordion: its sizes are Table's, so an item's trigger
 * is as tall as a table row of the same size and sets the same type, and the
 * surface variant's radius is the same.
 */
const sizeStyles: Record<AccordionSize, AccordionSizeStyle> = {
  '1': { text: '2', paddingY: '2', paddingX: '2', gap: '2', radius: '3' },
  '2': { text: '2', paddingY: '3', paddingX: '3', gap: '3', radius: '4' },
  '3': { text: '3', paddingY: '3', paddingX: '4', gap: '3', radius: '4' },
};

/*
 * `initial` makes the edge padding fall back to the size's (see accordion.css),
 * so `normal` at a wider breakpoint undoes a trim at a narrower one.
 */
const trimRules: Record<AccordionTrim, Record<string, string>> = {
  normal: { '--accordion-padding-start': 'initial', '--accordion-padding-end': 'initial' },
  start: { '--accordion-padding-start': '0px', '--accordion-padding-end': 'initial' },
  end: { '--accordion-padding-start': 'initial', '--accordion-padding-end': '0px' },
  both: { '--accordion-padding-start': '0px', '--accordion-padding-end': '0px' },
};

/** An end trim pulls the chevron's drawing to the edge, as Button does an icon at its edge. */
const chevronPulls: Record<AccordionTrim, string> = {
  normal: '0',
  start: '0',
  end: '1',
  both: '1',
};

/** A trimmed trigger's text reaches its edge, so the focus ring goes outside it. */
const focusRingOffsets: Record<AccordionTrim, string> = {
  normal: 'initial',
  start: '2px',
  end: '2px',
  both: '2px',
};

export const accordionRootPropDefs: {
  size: PropDef<AccordionSize, false>;
  trim: PropDef<AccordionTrim, false>;
} = {
  /** Type size, padding, gap and the surface variant's radius, as `--accordion-*` properties. */
  size: {
    className: 'size',
    properties: [],
    values: accordionSizes,
    arbitrary: false,
    scope: '.st-AccordionRoot',
    rules: (size) => {
      const style = sizeStyles[size];
      return {
        '&': {
          'font-size': `var(--font-size-${style.text})`,
          'line-height': `var(--line-height-${style.text})`,
          '--accordion-line-height': `var(--line-height-${style.text})`,
          'letter-spacing': `var(--letter-spacing-${style.text})`,
          '--accordion-padding-y': `var(--space-${style.paddingY})`,
          '--accordion-padding-x': `var(--space-${style.paddingX})`,
          '--accordion-gap': `var(--space-${style.gap})`,
          '--accordion-border-radius': `var(--radius-${style.radius})`,
        },
      };
    },
  },
  /**
   * Drops the inline padding at the start (`start`), the end (`end`) or both
   * sides of the triggers and content, so the labels and the chevrons line up
   * with what is around the accordion, as Table's `trim` does with its columns.
   */
  trim: {
    className: 'trim',
    properties: [],
    values: accordionTrims,
    arbitrary: false,
    scope: '.st-AccordionRoot',
    rules: (trim) => ({
      '&': {
        ...trimRules[trim],
        '--accordion-chevron-pull': chevronPulls[trim],
        '--accordion-focus-ring-offset': focusRingOffsets[trim],
      },
    }),
  },
};

export const accordionDefaults: { size: AccordionSize; variant: AccordionVariant } = {
  size: '2',
  variant: 'ghost',
};
