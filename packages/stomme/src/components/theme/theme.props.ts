import { accentColors, grayColors, type AccentColor, type GrayColor } from '../../colors';

export const themeAppearances = ['inherit', 'light', 'dark'] as const;
export const themeRadii = ['none', 'small', 'medium', 'large', 'full'] as const;
export const themeScalings = ['90%', '95%', '100%', '105%', '110%'] as const;
export const themePanelBackgrounds = ['solid', 'translucent'] as const;
export const themeDirections = ['ltr', 'rtl'] as const;
export const themeAccentColors: typeof accentColors = accentColors;
export const themeGrayColors: readonly ['auto', ...typeof grayColors] = ['auto', ...grayColors];

export type ThemeAppearance = (typeof themeAppearances)[number];
export type ThemeRadius = (typeof themeRadii)[number];
export type ThemeScaling = (typeof themeScalings)[number];
export type ThemePanelBackground = (typeof themePanelBackgrounds)[number];
export type ThemeDirection = (typeof themeDirections)[number];
export type ThemeAccentColor = AccentColor;
export type ThemeGrayColor = 'auto' | GrayColor;

export interface ThemeOptions {
  /**
   * `inherit` leaves the colour scheme to the nearest ancestor that sets one
   * (an outer Theme, or a `.light`/`.dark` class such as next-themes adds).
   */
  appearance: ThemeAppearance;
  accentColor: ThemeAccentColor;
  /** `auto` picks the gray tinted to match the accent colour. */
  grayColor: ThemeGrayColor;
  radius: ThemeRadius;
  scaling: ThemeScaling;
  panelBackground: ThemePanelBackground;
}

export const themeDefaults: ThemeOptions = {
  appearance: 'inherit',
  accentColor: 'indigo',
  grayColor: 'auto',
  radius: 'medium',
  scaling: '100%',
  panelBackground: 'translucent',
};
