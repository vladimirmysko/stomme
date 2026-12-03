import type * as React from 'react';

/*
 * Radix Themes' own 9 by 9 marks, bolder than Radix Icons' `check`,
 * `divider-horizontal` and chevrons, which are drawn for 15px. Without
 * `width` and `height` they take the size their component's CSS gives them.
 * Decorative: hidden from assistive technology.
 */

export type ThickIconProps = Omit<React.ComponentProps<'svg'>, 'children'>;

function ThickIcon(props: ThickIconProps & { d: string }): React.ReactElement {
  const { d, ...rest } = props;
  return (
    <svg viewBox="0 0 9 9" fill="currentColor" aria-hidden="true" focusable="false" {...rest}>
      <path fillRule="evenodd" clipRule="evenodd" d={d} />
    </svg>
  );
}

export function ThickCheckIcon(props: ThickIconProps): React.ReactElement {
  return (
    <ThickIcon
      {...props}
      d="M8.53547 0.62293C8.88226 0.849446 8.97976 1.3142 8.75325 1.66099L4.5083 8.1599C4.38833 8.34356 4.19397 8.4655 3.9764 8.49358C3.75883 8.52167 3.53987 8.45309 3.3772 8.30591L0.616113 5.80777C0.308959 5.52987 0.285246 5.05559 0.563148 4.74844C0.84105 4.44128 1.31533 4.41757 1.62249 4.69547L3.73256 6.60459L7.49741 0.840706C7.72393 0.493916 8.18868 0.396414 8.53547 0.62293Z"
    />
  );
}

export function ThickDividerHorizontalIcon(props: ThickIconProps): React.ReactElement {
  return (
    <ThickIcon
      {...props}
      d="M0.75 4.5C0.75 4.08579 1.08579 3.75 1.5 3.75H7.5C7.91421 3.75 8.25 4.08579 8.25 4.5C8.25 4.91421 7.91421 5.25 7.5 5.25H1.5C1.08579 5.25 0.75 4.91421 0.75 4.5Z"
    />
  );
}

export function ThickChevronRightIcon(props: ThickIconProps): React.ReactElement {
  return (
    <ThickIcon
      {...props}
      d="M3.23826 0.201711C3.54108 -0.0809141 4.01567 -0.0645489 4.29829 0.238264L7.79829 3.98826C8.06724 4.27642 8.06724 4.72359 7.79829 5.01174L4.29829 8.76174C4.01567 9.06455 3.54108 9.08092 3.23826 8.79829C2.93545 8.51567 2.91909 8.04108 3.20171 7.73826L6.22409 4.5L3.20171 1.26174C2.91909 0.958928 2.93545 0.484337 3.23826 0.201711Z"
    />
  );
}

export function ThickChevronDownIcon(props: ThickIconProps): React.ReactElement {
  return (
    <ThickIcon
      {...props}
      d="M0.135232 3.15803C0.324102 2.95657 0.640521 2.94637 0.841971 3.13523L4.5 6.56464L8.158 3.13523C8.35945 2.94637 8.67587 2.95657 8.86474 3.15803C9.0536 3.35949 9.04339 3.67591 8.84194 3.86477L4.84197 7.61477C4.64964 7.79509 4.35036 7.79509 4.15803 7.61477L0.158031 3.86477C-0.0434285 3.67591 -0.0536285 3.35949 0.135232 3.15803Z"
    />
  );
}
