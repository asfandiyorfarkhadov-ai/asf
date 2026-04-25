import { RatingStars } from './RatingStars';

export interface MovieCardData {
  id: string;
  title: string;
  year?: number;
  rating?: number;
  posterUrl?: string;
  // For prototype: a tailwind gradient class to use when posterUrl missing
  posterGradient?: string;
}

export function MovieCard({ movie }: { movie: MovieCardData }) {
  return (
    <article className="poster group">
      {movie.posterUrl ? (
        <img
          src={movie.posterUrl}
          alt={movie.title}
          className="poster-img group-hover:scale-105"
          loading="lazy"
        />
      ) : (
        <div
          className={`flex h-full w-full items-end p-4 ${
            movie.posterGradient ?? 'bg-gradient-to-br from-surface-muted to-surface-raised'
          }`}
        >
          <span className="font-display text-xl font-extrabold text-ink">{movie.title}</span>
        </div>
      )}

      <div className="poster-overlay group-hover:opacity-100" />

      <div className="absolute inset-x-0 bottom-0 p-3">
        <div className="flex items-end justify-between gap-2">
          <div className="min-w-0">
            <h3 className="truncate font-semibold text-ink">{movie.title}</h3>
            {movie.year && <p className="text-xs text-ink-muted">{movie.year}</p>}
          </div>
          {movie.rating !== undefined && <RatingStars value={movie.rating} size="sm" />}
        </div>
      </div>
    </article>
  );
}
