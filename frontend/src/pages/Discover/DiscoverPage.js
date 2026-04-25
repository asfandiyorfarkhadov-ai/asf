import { jsx as _jsx, jsxs as _jsxs } from 'react/jsx-runtime';
import { useEffect, useMemo, useState } from 'react';
import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import { useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ContentCard } from '@/components/content/ContentCard';
import { PosterSkeleton } from '@/components/content/PosterSkeleton';
import { contentApi, langFromI18n } from '@/api/content.api';
import { useDebounce } from '@/hooks/useDebounce';
import { FilterPanel } from './FilterPanel';
export default function DiscoverPage() {
  const { t, i18n } = useTranslation();
  const language = langFromI18n(i18n.resolvedLanguage);
  const [searchParams] = useSearchParams();
  const queryFromUrl = searchParams.get('q') ?? '';
  const [query, setQuery] = useState(queryFromUrl);
  useEffect(() => {
    setQuery(queryFromUrl);
  }, [queryFromUrl]);
  const debouncedQuery = useDebounce(query, 350);
  const isSearching = debouncedQuery.trim().length >= 2;
  const [filters, setFilters] = useState({
    type: 'movie',
    sortBy: 'popularity.desc',
  });
  const genresQuery = useQuery({
    queryKey: ['genres', filters.type, language],
    queryFn: () => contentApi.genres(filters.type, language),
    staleTime: 24 * 60 * 60 * 1000,
  });
  const list = useInfiniteQuery({
    queryKey: isSearching
      ? ['search', filters.type, debouncedQuery, language]
      : ['discover', filters, language],
    queryFn: ({ pageParam = 1 }) =>
      isSearching
        ? contentApi.search(debouncedQuery, filters.type, language, pageParam)
        : contentApi.discover({ ...filters, language, page: pageParam }),
    initialPageParam: 1,
    getNextPageParam: (last) => (last.page < last.totalPages ? last.page + 1 : undefined),
  });
  const items = useMemo(() => list.data?.pages.flatMap((p) => p.results) ?? [], [list.data]);
  return _jsxs('div', {
    className: 'grid gap-6 lg:grid-cols-[260px,1fr]',
    children: [
      _jsx(FilterPanel, { values: filters, onChange: setFilters, genres: genresQuery.data ?? [] }),
      _jsxs('div', {
        className: 'space-y-6',
        children: [
          _jsxs('header', {
            className: 'flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between',
            children: [
              _jsxs('div', {
                children: [
                  _jsx('h1', {
                    className: 'font-display text-2xl font-bold text-ink',
                    children: t('discover.title'),
                  }),
                  _jsx('p', {
                    className: 'text-sm text-ink-muted',
                    children: isSearching
                      ? t('discover.searchingFor', { q: debouncedQuery })
                      : t('discover.subtitle'),
                  }),
                ],
              }),
              _jsxs('div', {
                className: 'relative max-w-sm flex-1',
                children: [
                  _jsx('input', {
                    className: 'input pl-10',
                    placeholder: t('discover.searchPlaceholder'),
                    value: query,
                    onChange: (e) => setQuery(e.target.value),
                  }),
                  _jsx('svg', {
                    'aria-hidden': 'true',
                    className:
                      'pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted',
                    fill: 'none',
                    stroke: 'currentColor',
                    viewBox: '0 0 24 24',
                    children: _jsx('path', {
                      strokeLinecap: 'round',
                      strokeLinejoin: 'round',
                      strokeWidth: '2',
                      d: 'm21 21-6-6m2-5a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z',
                    }),
                  }),
                ],
              }),
            ],
          }),
          _jsxs('div', {
            className: 'grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5',
            children: [
              list.isLoading && _jsx(PosterSkeleton, { count: 10 }),
              items.map((item) =>
                _jsx(ContentCard, { item: item, showType: isSearching }, `${item.type}-${item.id}`),
              ),
              list.isFetchingNextPage && _jsx(PosterSkeleton, { count: 5 }),
            ],
          }),
          !list.isLoading &&
            items.length === 0 &&
            _jsx('div', {
              className: 'card text-center text-ink-muted',
              children: t('discover.empty'),
            }),
          list.hasNextPage &&
            !list.isFetchingNextPage &&
            items.length > 0 &&
            _jsx('div', {
              className: 'flex justify-center',
              children: _jsx('button', {
                type: 'button',
                onClick: () => list.fetchNextPage(),
                className: 'btn-outline',
                children: t('discover.loadMore'),
              }),
            }),
          list.isError &&
            _jsx('div', {
              className: 'card text-center text-rating-low',
              children: t('discover.error'),
            }),
        ],
      }),
    ],
  });
}
