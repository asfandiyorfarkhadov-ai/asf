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

  return (
    <div className="space-y-12">
      <Hero
        title="Dune: Part Two"
        year={2024}
        runtime="166 dk"
        rating={4.6}
        reviewCount={12847}
        tagline={t('home.hero.tagline')}
        posterGradient="bg-gradient-to-br from-amber-700 via-orange-900 to-stone-950"
        backdropGradient="bg-gradient-to-br from-amber-800 via-orange-950 to-stone-950"
      />

      <section>
        <div className="section-title">
          <h2>{t('home.sections.popular')}</h2>
          <Link to="/discover">{t('home.sections.seeAll')} →</Link>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {popularThisWeek.map((m) => (
            <MovieCard key={m.id} movie={m} />
          ))}
        </div>
      </section>

      <section>
        <div className="section-title">
          <h2>{t('home.sections.recentReviews')}</h2>
          <Link to="/feed">{t('home.sections.seeAll')} →</Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {recentReviews.map((r) => (
            <ReviewCard key={r.id} review={r} />
          ))}
        </div>
      </section>

      <section>
        <div className="section-title">
          <h2>{user ? t('home.sections.yourWatchlist') : t('home.sections.popularWatchlist')}</h2>
          <Link to={user ? '/u/' + user.username : '/login'}>
            {user ? t('home.sections.manage') : t('home.sections.signInPrompt')} →
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
          {watchlist.map((m) => (
            <MovieCard key={m.id} movie={m} />
          ))}
        </div>
      </section>
    </div>
  );
}
