import { jsx as _jsx, Fragment as _Fragment } from 'react/jsx-runtime';
export function PosterSkeleton({ count = 1 }) {
  return _jsx(_Fragment, {
    children: Array.from({ length: count }).map((_, i) =>
      _jsx(
        'div',
        {
          className:
            'aspect-[2/3] animate-pulse rounded-lg bg-gradient-to-br from-surface-raised to-surface-muted ring-1 ring-white/5',
        },
        i,
      ),
    ),
  });
}
