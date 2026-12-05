'use client';

import { Slider } from '@vladimirmysko/stomme';

/** The Slider page's range demo: `getAriaLabel` is a function, so it runs on the client. */
export function PriceRangeSlider() {
  return (
    <Slider
      defaultValue={[25, 75]}
      minStepsBetweenValues={10}
      getAriaLabel={(index) => (index === 0 ? 'Minimum price' : 'Maximum price')}
    />
  );
}
