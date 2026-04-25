import { jsx as _jsx, jsxs as _jsxs } from 'react/jsx-runtime';
import { useTranslation } from 'react-i18next';
import { RatingStars } from './RatingStars';
export function Hero(props) {
  const { t } = useTranslation();
  return _jsxs('section', {
    className: 'relative overflow-hidden rounded-2xl ring-1 ring-white/5',
    'aria-labelledby': 'hero-title',
    children: [
      _jsx('div', {
        className: `absolute inset-0 ${props.backdropGradient}`,
        'aria-hidden': 'true',
      }),
      _jsx('div', {
        className: 'absolute inset-0 bg-gradient-to-r from-surface via-surface/85 to-surface/30',
        'aria-hidden': 'true',
      }),
      _jsx('div', { className: 'absolute inset-0 backdrop-blur-2xl', 'aria-hidden': 'true' }),
      _jsxs('div', {
        className: 'relative grid gap-8 p-6 sm:p-10 md:grid-cols-[220px,1fr] md:items-center',
        children: [
          _jsx('div', {
            className: `aspect-[2/3] w-full max-w-[220px] rounded-xl shadow-card ring-1 ring-white/10 ${props.posterGradient}`,
            'aria-hidden': 'true',
          }),
          _jsxs('div', {
            className: 'text-balance',
            children: [
              _jsx('p', {
                className: 'mb-2 text-xs font-bold uppercase tracking-[0.2em] text-accent',
                children: t('home.hero.eyebrow'),
              }),
              _jsx('h1', {
                id: 'hero-title',
                className:
                  'font-display text-4xl font-extrabold leading-tight text-ink sm:text-5xl',
                children: props.title,
              }),
              _jsx('p', {
                className: 'mt-2 max-w-prose text-sm text-ink-muted sm:text-base',
                children: props.tagline,
              }),
              _jsxs('div', {
                className:
                  'mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-muted',
                children: [
                  _jsx('span', {
                    className:
                      'rounded-full bg-surface-raised px-2.5 py-0.5 text-xs font-semibold text-ink',
                    children: props.year,
                  }),
                  _jsx('span', { children: props.runtime }),
                  _jsx(RatingStars, { value: props.rating, showValue: true }),
                  _jsxs('span', {
                    children: [props.reviewCount.toLocaleString(), ' ', t('home.hero.reviews')],
                  }),
                ],
              }),
              _jsxs('div', {
                className: 'mt-6 flex flex-wrap gap-3',
                children: [
                  _jsxs('button', {
                    type: 'button',
                    className: 'btn-primary',
                    children: [
                      _jsx('svg', {
                        className: 'h-4 w-4',
                        viewBox: '0 0 24 24',
                        fill: 'currentColor',
                        'aria-hidden': 'true',
                        children: _jsx('path', {
                          d: 'M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z',
                        }),
                      }),
                      t('home.hero.review'),
                    ],
                  }),
                  _jsxs('button', {
                    type: 'button',
                    className: 'btn-outline',
                    children: [
                      _jsx('svg', {
                        className: 'h-4 w-4',
                        viewBox: '0 0 24 24',
                        fill: 'none',
                        stroke: 'currentColor',
                        strokeWidth: '2',
                        'aria-hidden': 'true',
                        children: _jsx('path', {
                          strokeLinecap: 'round',
                          strokeLinejoin: 'round',
                          d: 'M5 5h14v14l-7-4-7 4z',
                        }),
                      }),
                      t('home.hero.watchlist'),
                    ],
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
