/** Radix Themes' defaults, where they differ from Base UI's. */
export const tooltipDefaults: {
  delay: number;
  timeout: number;
  sideOffset: number;
  collisionPadding: number;
} = {
  /** How long the pointer rests on a trigger before the tooltip opens; Radix Themes' Theme sets it. */
  delay: 200,
  /** How soon after one tooltip closes the next opens at once, without the delay. */
  timeout: 300,
  /** The gap between the trigger and the tip of the arrow. */
  sideOffset: 4,
  collisionPadding: 10,
};

/** The arrow's height, which Radix adds to `sideOffset`. */
export const tooltipArrowHeight = 5;
