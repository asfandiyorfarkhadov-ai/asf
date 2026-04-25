import { jsx as _jsx, jsxs as _jsxs } from 'react/jsx-runtime';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Hero } from '@/components/content/Hero';
import { MovieCard } from '@/components/content/MovieCard';
import { ReviewCard } from '@/components/review/ReviewCard';
import { useAuthStore } from '@/features/auth/authStore';
import { popularThisWeek, recentReviews, watchlist } from './mockData';
export default function HomePage() {
  const { t } = useTranslation();
  const user = useAuthStore((s) => s.user);
  return _jsxs('div', {
    className: 'space-y-12',
    children: [
      _jsx(Hero, {
        title: 'Dune: Part Two',
        year: 2024,
        runtime: '166 dk',
        rating: 4.6,
        reviewCount: 12847,
        tagline: t('home.hero.tagline'),
        posterGradient: 'bg-gradient-to-br from-amber-700 via-orange-900 to-stone-950',
        backdropGradient: 'bg-gradient-to-br from-amber-800 via-orange-950 to-stone-950',
      }),
      _jsxs('section', {
        children: [
          _jsxs('div', {
            className: 'section-title',
            children: [
              _jsx('h2', { children: t('home.sections.popular') }),
              _jsxs(Link, { to: '/discover', children: [t('home.sections.seeAll'), ' \u2192'] }),
            ],
          }),
          _jsx('div', {
            className: 'grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6',
            children: popularThisWeek.map((m) => _jsx(MovieCard, { movie: m }, m.id)),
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
              _jsx('h2', {
                children: user
                  ? t('home.sections.yourWatchlist')
                  : t('home.sections.popularWatchlist'),
              }),
              _jsxs(Link, {
                to: user ? '/u/' + user.username : '/login',
                children: [
                  user ? t('home.sections.manage') : t('home.sections.signInPrompt'),
                  ' \u2192',
                ],
              }),
            ],
          }),
          _jsx('div', {
            className: 'grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4',
            children: watchlist.map((m) => _jsx(MovieCard, { movie: m }, m.id)),
          }),
        ],
      }),
    ],
  });
}
