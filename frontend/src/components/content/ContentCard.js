import { jsx as _jsx, jsxs as _jsxs } from 'react/jsx-runtime';
import { Link } from 'react-router-dom';
import { RatingStars } from './RatingStars';
import { poster } from '@/lib/tmdb';
export function ContentCard({ item, showType = false }) {
  const posterUrl = poster(item.posterPath, 'w342');
  const year = item.releaseDate ? new Date(item.releaseDate).getFullYear() : null;
  const fiveStar = item.voteAverage ? +(item.voteAverage / 2).toFixed(1) : 0;
  return _jsxs(Link, {
    to: `/${item.type}/${item.id}`,
    className: 'poster group block',
    'aria-label': item.title,
    children: [
      posterUrl
        ? _jsx('img', {
            src: posterUrl,
            alt: item.title,
            className: 'poster-img group-hover:scale-105',
            loading: 'lazy',
          })
        : _jsx('div', {
            className:
              'flex h-full w-full items-end bg-gradient-to-br from-surface-muted to-surface-raised p-4',
            children: _jsx('span', {
              className: 'font-display text-xl font-extrabold text-ink line-clamp-3',
              children: item.title,
            }),
          }),
      _jsx('div', { className: 'poster-overlay group-hover:opacity-100' }),
      showType &&
        _jsx('span', {
          className:
            'absolute left-2 top-2 rounded-full bg-surface/80 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-ink-muted backdrop-blur',
          children: item.type === 'movie' ? 'Film' : 'Dizi',
        }),
      _jsx('div', {
        className: 'absolute inset-x-0 bottom-0 p-3',
        children: _jsxs('div', {
          className: 'flex items-end justify-between gap-2',
          children: [
            _jsxs('div', {
              className: 'min-w-0',
              children: [
                _jsx('h3', { className: 'truncate font-semibold text-ink', children: item.title }),
                year && _jsx('p', { className: 'text-xs text-ink-muted', children: year }),
              ],
            }),
            fiveStar > 0 && _jsx(RatingStars, { value: fiveStar, size: 'sm' }),
          ],
        }),
      }),
    ],
  });
}
