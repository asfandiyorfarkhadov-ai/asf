import { useTranslation } from 'react-i18next';
import { RatingStars } from './RatingStars';

interface Props {
  title: string;
  year: number;
  runtime: string;
  rating: number;
  reviewCount: number;
  tagline: string;
  posterGradient: string;
  backdropGradient: string;
}

export function Hero(props: Props) {
  const { t } = useTranslation();
  return (
    <section
      className="relative overflow-hidden rounded-2xl ring-1 ring-white/5"
      aria-labelledby="hero-title"
    >
      {/* Backdrop blurred */}
      <div className={`absolute inset-0 ${props.backdropGradient}`} aria-hidden="true" />
      <div
        className="absolute inset-0 bg-gradient-to-r from-surface via-surface/85 to-surface/30"
        aria-hidden="true"
      />
      <div className="absolute inset-0 backdrop-blur-2xl" aria-hidden="true" />

      <div className="relative grid gap-8 p-6 sm:p-10 md:grid-cols-[220px,1fr] md:items-center">
        {/* Crisp poster */}
        <div
          className={`aspect-[2/3] w-full max-w-[220px] rounded-xl shadow-card ring-1 ring-white/10 ${props.posterGradient}`}
          aria-hidden="true"
        />

        <div className="text-balance">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-accent">
            {t('home.hero.eyebrow')}
          </p>
          <h1
            id="hero-title"
            className="font-display text-4xl font-extrabold leading-tight text-ink sm:text-5xl"
          >
            {props.title}
          </h1>
          <p className="mt-2 max-w-prose text-sm text-ink-muted sm:text-base">{props.tagline}</p>

          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-muted">
            <span className="rounded-full bg-surface-raised px-2.5 py-0.5 text-xs font-semibold text-ink">
              {props.year}
            </span>
            <span>{props.runtime}</span>
            <RatingStars value={props.rating} showValue />
            <span>
              {props.reviewCount.toLocaleString()} {t('home.hero.reviews')}
            </span>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button type="button" className="btn-primary">
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
              </svg>
              {t('home.hero.review')}
            </button>
            <button type="button" className="btn-outline">
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 5h14v14l-7-4-7 4z" />
              </svg>
              {t('home.hero.watchlist')}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
