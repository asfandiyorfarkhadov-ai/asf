import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from 'react/jsx-runtime';
import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { contentApi, langFromI18n } from '@/api/content.api';
import { backdrop, poster, profile, youtubeEmbed, youtubeThumb } from '@/lib/tmdb';
import { RatingStars } from '@/components/content/RatingStars';
export default function ContentDetailPage({ type }) {
  const { tmdbId } = useParams();
  const { t, i18n } = useTranslation();
  const language = langFromI18n(i18n.resolvedLanguage);
  const id = Number(tmdbId);
  const { data, isLoading, isError } = useQuery({
    queryKey: ['content', type, id, language],
    queryFn: () => contentApi.detail(type, id, language),
    enabled: Boolean(type && id),
  });
  const [trailerOpen, setTrailerOpen] = useState(false);
  if (isLoading) return _jsx(DetailSkeleton, {});
  if (isError || !data) {
    return _jsx('div', {
      className: 'card text-center text-ink-muted',
      children: t('content.notFound'),
    });
  }
  const backdropUrl = backdrop(data.backdropPath, 'w1280');
  const posterUrl = poster(data.posterPath, 'w500');
  const year = data.releaseDate ? new Date(data.releaseDate).getFullYear() : null;
  const fiveStar = data.voteAverage ? +(data.voteAverage / 2).toFixed(1) : 0;
  const trailer = data.videos[0];
  return _jsxs('div', {
    className: 'space-y-10',
    children: [
      _jsxs('section', {
        className: 'relative -mx-4 overflow-hidden sm:-mx-6',
        children: [
          backdropUrl &&
            _jsxs(_Fragment, {
              children: [
                _jsx('div', {
                  className: 'absolute inset-0 bg-cover bg-center',
                  style: { backgroundImage: `url(${backdropUrl})` },
                  'aria-hidden': 'true',
                }),
                _jsx('div', {
                  className:
                    'absolute inset-0 bg-gradient-to-r from-surface via-surface/85 to-surface/30',
                  'aria-hidden': 'true',
                }),
                _jsx('div', {
                  className: 'absolute inset-0 backdrop-blur-2xl',
                  'aria-hidden': 'true',
                }),
              ],
            }),
          _jsxs('div', {
            className:
              'relative mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[260px,1fr] md:items-center',
            children: [
              posterUrl
                ? _jsx('img', {
                    src: posterUrl,
                    alt: data.title,
                    className:
                      'aspect-[2/3] w-full max-w-[260px] rounded-xl shadow-card ring-1 ring-white/10',
                  })
                : _jsx('div', {
                    className:
                      'aspect-[2/3] w-full max-w-[260px] rounded-xl bg-surface-muted ring-1 ring-white/10',
                  }),
              _jsxs('div', {
                className: 'text-balance',
                children: [
                  _jsxs('p', {
                    className: 'mb-2 text-xs font-bold uppercase tracking-[0.2em] text-accent',
                    children: [
                      data.type === 'movie' ? t('content.movie') : t('content.tv'),
                      year && ` · ${year}`,
                    ],
                  }),
                  _jsx('h1', {
                    className:
                      'font-display text-4xl font-extrabold leading-tight text-ink sm:text-5xl',
                    children: data.title,
                  }),
                  data.tagline &&
                    _jsx('p', {
                      className: 'mt-2 text-base italic text-ink-muted',
                      children: data.tagline,
                    }),
                  _jsxs('div', {
                    className:
                      'mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-muted',
                    children: [
                      data.runtime &&
                        _jsxs('span', {
                          className:
                            'rounded-full bg-surface-raised px-2.5 py-0.5 text-xs font-semibold text-ink',
                          children: [data.runtime, ' dk'],
                        }),
                      _jsx(RatingStars, { value: fiveStar, showValue: true }),
                      _jsxs('span', {
                        children: [data.voteCount.toLocaleString(), ' ', t('content.tmdbVotes')],
                      }),
                      data.communityRating !== null &&
                        _jsxs('span', {
                          className: 'text-accent',
                          children: [
                            t('content.communityRating'),
                            ' ',
                            _jsx('strong', { children: data.communityRating.toFixed(1) }),
                            ' \u00B7',
                            ' ',
                            data.communityReviewCount,
                            ' ',
                            t('content.reviews'),
                          ],
                        }),
                    ],
                  }),
                  _jsx('div', {
                    className: 'mt-3 flex flex-wrap gap-2',
                    children: data.genres.map((g) =>
                      _jsx(
                        'span',
                        {
                          className:
                            'rounded-full bg-surface-raised px-2.5 py-0.5 text-xs text-ink-muted ring-1 ring-white/5',
                          children: g.name,
                        },
                        g.id,
                      ),
                    ),
                  }),
                  _jsxs('div', {
                    className: 'mt-6 flex flex-wrap gap-3',
                    children: [
                      _jsx('button', {
                        type: 'button',
                        className: 'btn-primary',
                        children: t('content.review'),
                      }),
                      _jsx('button', {
                        type: 'button',
                        className: 'btn-outline',
                        children: t('content.addWatchlist'),
                      }),
                      trailer &&
                        _jsxs('button', {
                          type: 'button',
                          className: 'btn-ghost',
                          onClick: () => setTrailerOpen(true),
                          children: ['\u25B6 ', t('content.trailer')],
                        }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
      data.overview &&
        _jsxs('section', {
          className: 'card',
          children: [
            _jsx('h2', {
              className: 'font-display text-xl font-bold text-ink',
              children: t('content.overview'),
            }),
            _jsx('p', {
              className: 'mt-3 max-w-prose text-sm leading-relaxed text-ink/90',
              children: data.overview,
            }),
          ],
        }),
      data.cast.length > 0 &&
        _jsxs('section', {
          children: [
            _jsx('div', {
              className: 'section-title',
              children: _jsx('h2', { children: t('content.cast') }),
            }),
            _jsx('div', {
              className: 'grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6',
              children: data.cast.map((member) =>
                _jsxs(
                  'article',
                  {
                    className: 'card-hover overflow-hidden p-0 ring-white/5',
                    children: [
                      member.profilePath
                        ? _jsx('img', {
                            src: profile(member.profilePath, 'w185'),
                            alt: member.name,
                            className: 'aspect-[2/3] w-full object-cover',
                            loading: 'lazy',
                          })
                        : _jsx('div', {
                            className:
                              'grid aspect-[2/3] place-items-center bg-gradient-to-br from-surface-muted to-surface-raised text-2xl font-bold text-ink-muted',
                            children: member.name.charAt(0),
                          }),
                      _jsxs('div', {
                        className: 'p-3',
                        children: [
                          _jsx('p', {
                            className: 'truncate text-sm font-semibold text-ink',
                            children: member.name,
                          }),
                          _jsx('p', {
                            className: 'truncate text-xs text-ink-muted',
                            children: member.character,
                          }),
                        ],
                      }),
                    ],
                  },
                  member.id,
                ),
              ),
            }),
          ],
        }),
      trailer &&
        trailerOpen &&
        _jsx('div', {
          role: 'dialog',
          'aria-modal': 'true',
          'aria-label': trailer.name,
          className:
            'fixed inset-0 z-50 grid place-items-center bg-surface/80 p-4 backdrop-blur-md',
          onClick: () => setTrailerOpen(false),
          children: _jsxs('div', {
            className: 'relative w-full max-w-4xl',
            onClick: (e) => e.stopPropagation(),
            children: [
              _jsxs('button', {
                type: 'button',
                onClick: () => setTrailerOpen(false),
                className: 'absolute -top-10 right-0 text-sm text-ink-muted hover:text-ink',
                children: ['\u2715 ', t('content.close')],
              }),
              _jsx('div', {
                className:
                  'aspect-video overflow-hidden rounded-xl shadow-card ring-1 ring-white/10',
                children: _jsx('iframe', {
                  src: youtubeEmbed(trailer.key),
                  title: trailer.name,
                  allow:
                    'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture',
                  allowFullScreen: true,
                  className: 'h-full w-full',
                }),
              }),
            ],
          }),
        }),
      data.videos.length > 1 &&
        !trailerOpen &&
        _jsxs('section', {
          children: [
            _jsx('div', {
              className: 'section-title',
              children: _jsx('h2', { children: t('content.videos') }),
            }),
            _jsx('div', {
              className: 'grid grid-cols-2 gap-3 sm:grid-cols-3',
              children: data.videos.map((v) =>
                _jsxs(
                  'button',
                  {
                    type: 'button',
                    onClick: () => setTrailerOpen(true),
                    className: 'card-hover relative overflow-hidden p-0 text-left',
                    children: [
                      _jsx('img', {
                        src: youtubeThumb(v.key),
                        alt: v.name,
                        className: 'aspect-video w-full object-cover',
                        loading: 'lazy',
                      }),
                      _jsx('div', {
                        className:
                          'absolute inset-0 grid place-items-center bg-surface/40 opacity-0 transition-opacity group-hover:opacity-100',
                        children: _jsxs('span', {
                          className:
                            'rounded-full bg-accent px-3 py-1 text-xs font-bold text-surface',
                          children: ['\u25B6 ', v.type],
                        }),
                      }),
                      _jsx('p', {
                        className: 'truncate p-2 text-xs text-ink-muted',
                        children: v.name,
                      }),
                    ],
                  },
                  v.key,
                ),
              ),
            }),
          ],
        }),
    ],
  });
}
function DetailSkeleton() {
  return _jsx('div', {
    className: 'space-y-10',
    children: _jsxs('div', {
      className: 'grid gap-8 md:grid-cols-[260px,1fr]',
      children: [
        _jsx('div', {
          className: 'aspect-[2/3] w-full max-w-[260px] animate-pulse rounded-xl bg-surface-muted',
        }),
        _jsxs('div', {
          className: 'space-y-3',
          children: [
            _jsx('div', { className: 'h-10 w-2/3 animate-pulse rounded bg-surface-muted' }),
            _jsx('div', { className: 'h-4 w-1/2 animate-pulse rounded bg-surface-muted' }),
            _jsx('div', { className: 'h-4 w-1/3 animate-pulse rounded bg-surface-muted' }),
          ],
        }),
      ],
    }),
  });
}
