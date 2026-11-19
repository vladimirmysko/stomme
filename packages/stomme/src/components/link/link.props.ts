export const linkUnderlines = ['auto', 'always', 'hover', 'none'] as const;
export type LinkUnderline = (typeof linkUnderlines)[number];

export const linkDefaults: { underline: LinkUnderline } = { underline: 'auto' };
