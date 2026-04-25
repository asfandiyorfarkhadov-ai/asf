import { jsx as _jsx, jsxs as _jsxs } from 'react/jsx-runtime';
import { RatingStars } from '@/components/content/RatingStars';
export function ReviewCard({ review }) {
  const avatarInitial = review.user.displayName.charAt(0).toUpperCase();
  return _jsxs('article', {
    className: 'card-hover flex gap-4',
    children: [
      _jsx('div', {
        className: `hidden h-24 w-16 shrink-0 rounded-md ring-1 ring-white/10 sm:block ${review.movie.posterGradient ?? 'bg-gradient-to-br from-surface-muted to-surface-raised'}`,
        'aria-hidden': 'true',
      }),
      _jsxs('div', {
        className: 'min-w-0 flex-1',
        children: [
          _jsxs('header', {
            className: 'flex items-center gap-3',
            children: [
              _jsx('div', {
                className: `grid h-9 w-9 place-items-center rounded-full font-semibold text-surface ${review.user.avatarColor ?? 'bg-gradient-to-br from-accent to-accent-cyan'}`,
                children: avatarInitial,
              }),
              _jsxs('div', {
                className: 'min-w-0 flex-1',
                children: [
                  _jsx('p', {
                    className: 'truncate text-sm font-semibold text-ink',
                    children: review.user.displayName,
                  }),
                  _jsxs('p', {
                    className: 'truncate text-xs text-ink-muted',
                    children: ['@', review.user.username],
                  }),
                ],
              }),
              _jsx(RatingStars, { value: review.rating, size: 'sm', showValue: true }),
            ],
          }),
          _jsx('p', { className: 'mt-3 text-sm text-ink/90 line-clamp-3', children: review.body }),
          _jsxs('footer', {
            className: 'mt-3 flex items-center justify-between text-xs text-ink-muted',
            children: [
              _jsxs('span', {
                children: [
                  _jsx('span', {
                    className: 'font-semibold text-ink',
                    children: review.movie.title,
                  }),
                  ' \u00B7',
                  ' ',
                  review.movie.year,
                ],
              }),
              _jsxs('span', {
                className: 'flex items-center gap-3',
                children: [
                  _jsxs('span', {
                    className: 'flex items-center gap-1',
                    children: [
                      _jsx('svg', {
                        className: 'h-3.5 w-3.5',
                        viewBox: '0 0 24 24',
                        fill: 'currentColor',
                        children: _jsx('path', {
                          d: 'M12 21s-7-4.35-7-10a4 4 0 0 1 7-2.65A4 4 0 0 1 19 11c0 5.65-7 10-7 10z',
                        }),
                      }),
                      review.likes,
                    ],
                  }),
                  _jsx('span', { children: review.createdAt }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
