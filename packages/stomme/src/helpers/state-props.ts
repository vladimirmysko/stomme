import type * as React from 'react';

import { classNames } from './class-names';

/** Base UI's `className`: a string, or a function of the component's state. */
export type StateClassName<State> = string | ((state: State) => string | undefined) | undefined;

/** Base UI's `style`: an object, or a function of the component's state. */
export type StateStyle<State> =
  React.CSSProperties | ((state: State) => React.CSSProperties | undefined) | undefined;

/**
 * Puts Stomme's classes before the user's `className`, keeping it a function of
 * state when the user passed one, so Base UI still calls it.
 */
export function mergeClassName<State>(
  own: string | undefined,
  user: StateClassName<State>,
): StateClassName<State> {
  if (typeof user === 'function') return (state) => classNames(own, user(state));
  return classNames(own, user);
}

/** Applies the user's `style` over Stomme's, keeping it a function of state if it was one. */
export function mergeStyle<State>(
  own: React.CSSProperties | undefined,
  user: StateStyle<State>,
): StateStyle<State> {
  if (own === undefined) return user;
  if (typeof user === 'function') return (state) => ({ ...own, ...user(state) });
  return { ...own, ...user };
}
