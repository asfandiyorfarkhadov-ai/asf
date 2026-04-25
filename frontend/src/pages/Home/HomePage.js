import { jsx as _jsx, jsxs as _jsxs } from 'react/jsx-runtime';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { ContentCard } from '@/components/content/ContentCard';
import { PosterSkeleton } from '@/components/content/PosterSkeleton';
import { ReviewCard } from '@/components/review/ReviewCard';
import { contentApi, langFromI18n } from '@/api/content.api';
import { backdrop, poster } from '@/lib/tmdb';
import { RatingStars } from '@/components/content/RatingStars';
import { recentReviews } from './mockData';
export default function HomePage() {
  const { t, i18n } = useTranslation();
  const language = langFromI18n(i18n.resolvedLanguage);
  const trending = useQuery({
    queryKey: ['trending', 'all', 'week', language],
    queryFn: () => contentApi.trending('all', 'week', language),
    staleTime: 60 * 60 * 1000,
  });
  const popularMovies = useQuery({
    queryKey: ['popular', 'movie', language],
    queryFn: () => contentApi.popular('movie', language, 1),
    staleTime: 60 * 60 * 1000,
  });
  const upcoming = useQuery({
    queryKey: ['upcoming', language],
    queryFn: () => contentApi.upcoming(language, 1),
    staleTime: 60 * 60 * 1000,
  });
  const featured = trending.data?.results[0];
  const popularItems = popularMovies.data?.results.slice(0, 6) ?? [];
  const upcomingItems = upcoming.data?.results.slice(0, 4) ?? [];
  return _jsxs('div', {
    className: 'space-y-12',
    children: [
      featured ? _jsx(FeaturedHero, { item: featured }) : _jsx(HeroSkeleton, {}),
      _jsxs('section', {
        children: [
          _jsxs('div', {
            className: 'section-title',
            children: [
              _jsx('h2', { children: t('home.sections.popular') }),
              _jsxs(Link, { to: '/discover', children: [t('home.sections.seeAll'), ' \u2192'] }),
            ],
          }),
          _jsxs('div', {
            className: 'grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6',
            children: [
              popularMovies.isLoading && _jsx(PosterSkeleton, { count: 6 }),
              popularItems.map((m) => _jsx(ContentCard, { item: m }, `${m.type}-${m.id}`)),
            ],
          }),
        ],
      }),
      _jsxs('section', {
        children: [
          _jsxs('div', {
            className: 'section-title',
            children: [
              _jsx('h2', { children: t('home.sections.recentReviews') }),
              _jsxs(Link, { to: '/feed', children: [t('home.sections.seeAll'), ' \u2192'] }),
            ],
          }),
          _jsx('div', {
            className: 'grid gap-4 md:grid-cols-2 xl:grid-cols-3',
            children: recentReviews.map((r) => _jsx(ReviewCard, { review: r }, r.id)),
          }),
        ],
      }),
      _jsxs('section', {
        children: [
          _jsxs('div', {
            className: 'section-title',
            children: [
              _jsx('h2', { children: t('home.sections.upcoming') }),
              _jsxs(Link, { to: '/discover', children: [t('home.sections.seeAll'), ' \u2192'] }),
            ],
          }),
          _jsxs('div', {
            className: 'grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4',
            children: [
              upcoming.isLoading && _jsx(PosterSkeleton, { count: 4 }),
              upcomingItems.map((m) => _jsx(ContentCard, { item: m }, `${m.type}-${m.id}`)),
            ],
          }),
        ],
      }),
    ],
  });
}
function FeaturedHero({ item }) {
  const { t } = useTranslation();
  const backdropUrl = backdrop(item.backdropPath, 'w1280');
  const posterUrl = poster(item.posterPath, 'w500');
  const year = item.releaseDate ? new Date(item.releaseDate).getFullYear() : null;
  const fiveStar = item.voteAverage ? +(item.voteAverage / 2).toFixed(1) : 0;
  return _jsxs('section', {
    className: 'relative overflow-hidden rounded-2xl ring-1 ring-white/5',
    'aria-labelledby': 'hero-title',
    children: [
      backdropUrl &&
        _jsx('div', {
          className: 'absolute inset-0 bg-cover bg-center',
          style: { backgroundImage: `url(${backdropUrl})` },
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
          posterUrl
            ? _jsx('img', {
                src: posterUrl,
                alt: item.title,
                className:
                  'aspect-[2/3] w-full max-w-[220px] rounded-xl shadow-card ring-1 ring-white/10',
              })
            : _jsx('div', {
                className: 'aspect-[2/3] w-full max-w-[220px] rounded-xl bg-surface-muted',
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
                children: item.title,
              }),
              item.overview &&
                _jsx('p', {
                  className: 'mt-2 max-w-prose text-sm text-ink-muted line-clamp-3 sm:text-base',
                  children: item.overview,
                }),
              _jsxs('div', {
                className:
                  'mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-muted',
                children: [
                  year &&
                    _jsx('span', {
                      className:
                        'rounded-full bg-surface-raised px-2.5 py-0.5 text-xs font-semibold text-ink',
                      children: year,
                    }),
                  _jsx(RatingStars, { value: fiveStar, showValue: true }),
                  _jsxs('span', {
                    children: [item.voteCount.toLocaleString(), ' ', t('home.hero.reviews')],
                  }),
                ],
              }),
              _jsxs('div', {
                className: 'mt-6 flex flex-wrap gap-3',
                children: [
                  _jsx(Link, {
                    to: `/${item.type}/${item.id}`,
                    className: 'btn-primary',
                    children: t('home.hero.review'),
                  }),
                  _jsx(Link, {
                    to: `/${item.type}/${item.id}`,
                    className: 'btn-outline',
                    children: t('home.hero.watchlist'),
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
function HeroSkeleton() {
  return _jsxs('div', {
    className:
      'grid animate-pulse gap-8 rounded-2xl bg-surface-raised p-6 ring-1 ring-white/5 sm:p-10 md:grid-cols-[220px,1fr]',
    children: [
      _jsx('div', { className: 'aspect-[2/3] w-full max-w-[220px] rounded-xl bg-surface-muted' }),
      _jsxs('div', {
        className: 'space-y-3',
        children: [
          _jsx('div', { className: 'h-10 w-2/3 rounded bg-surface-muted' }),
          _jsx('div', { className: 'h-4 w-full rounded bg-surface-muted' }),
          _jsx('div', { className: 'h-4 w-5/6 rounded bg-surface-muted' }),
        ],
      }),
    ],
  });
}
