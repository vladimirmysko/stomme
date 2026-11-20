import * as React from 'react';

/**
 * One callback ref that sets both refs: for a component that needs its element
 * while its user may want it too. Cleans up the React 19 way, so a callback ref
 * that returns a cleanup gets it called instead of `null`.
 */
export function useMergedRef<T>(
  first: React.Ref<T> | undefined,
  second: React.Ref<T> | undefined,
): React.RefCallback<T> {
  return React.useCallback(
    (node: T | null) => {
      const cleanups = [assignRef(first, node), assignRef(second, node)];
      return () => {
        for (const cleanup of cleanups) cleanup();
      };
    },
    [first, second],
  );
}

function assignRef<T>(ref: React.Ref<T> | undefined, node: T | null): () => void {
  if (typeof ref === 'function') {
    const cleanup = ref(node);
    return typeof cleanup === 'function'
      ? cleanup
      : () => {
          ref(null);
        };
  }
  if (ref) {
    ref.current = node;
    return () => {
      ref.current = null;
    };
  }
  return () => {};
}
