import { lazy, type ComponentType } from 'react';

/**
 * React.lazy with an explicit preload(). Once preloaded, the lazy factory returns a
 * synchronously-resolving thenable, so React renders the page without suspending.
 * Used so prerendered HTML hydrates without a mismatch while keeping route code split.
 */
export function lazyPage<T extends ComponentType<object>>(loader: () => Promise<{ default: T }>) {
  let mod: { default: T } | undefined;
  const preload = () => loader().then((m) => (mod = m));
  const Comp = lazy(() =>
    mod
      ? ({ then: (resolve: (m: { default: T }) => void) => resolve(mod!) } as unknown as Promise<{ default: T }>)
      : preload()
  );
  return Object.assign(Comp, { preload });
}
