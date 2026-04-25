import { jsx as _jsx, jsxs as _jsxs } from 'react/jsx-runtime';
import { RatingStars } from './RatingStars';
export function MovieCard({ movie }) {
  return _jsxs('article', {
    className: 'poster group',
    children: [
      movie.posterUrl
        ? _jsx('img', {
            src: movie.posterUrl,
            alt: movie.title,
            className: 'poster-img group-hover:scale-105',
            loading: 'lazy',
          })
        : _jsx('div', {
            className: `flex h-full w-full items-end p-4 ${movie.posterGradient ?? 'bg-gradient-to-br from-surface-muted to-surface-raised'}`,
            children: _jsx('span', {
              className: 'font-display text-xl font-extrabold text-ink',
              children: movie.title,
            }),
          }),
      _jsx('div', { className: 'poster-overlay group-hover:opacity-100' }),
      _jsx('div', {
        className: 'absolute inset-x-0 bottom-0 p-3',
        children: _jsxs('div', {
          className: 'flex items-end justify-between gap-2',
          children: [
            _jsxs('div', {
              className: 'min-w-0',
              children: [
                _jsx('h3', { className: 'truncate font-semibold text-ink', children: movie.title }),
                movie.year &&
                  _jsx('p', { className: 'text-xs text-ink-muted', children: movie.year }),
              ],
            }),
            movie.rating !== undefined && _jsx(RatingStars, { value: movie.rating, size: 'sm' }),
          ],
        }),
      }),
    ],
  });
}
