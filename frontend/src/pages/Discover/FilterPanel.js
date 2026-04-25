import { jsx as _jsx, jsxs as _jsxs } from 'react/jsx-runtime';
import { useTranslation } from 'react-i18next';
const currentYear = new Date().getFullYear();
const YEARS = Array.from({ length: 60 }, (_, i) => currentYear - i);
export function FilterPanel({ values, onChange, genres }) {
  const { t } = useTranslation();
  const set = (k, v) => onChange({ ...values, [k]: v });
  return _jsxs('aside', {
    className: 'card sticky top-20 space-y-5 self-start',
    children: [
      _jsxs('div', {
        children: [
          _jsx('h3', {
            className: 'text-base font-semibold text-ink',
            children: t('discover.filters.title'),
          }),
          _jsx('p', {
            className: 'mt-1 text-xs text-ink-muted',
            children: t('discover.filters.subtitle'),
          }),
        ],
      }),
      _jsx(Field, {
        label: t('discover.filters.type'),
        children: _jsx('div', {
          className: 'grid grid-cols-2 gap-1 rounded-lg bg-surface p-1 ring-1 ring-white/5',
          children: ['movie', 'tv'].map((tt) =>
            _jsx(
              'button',
              {
                type: 'button',
                onClick: () => set('type', tt),
                className:
                  'rounded-md px-3 py-1.5 text-sm font-semibold transition-colors ' +
                  (values.type === tt ? 'bg-accent text-surface' : 'text-ink-muted hover:text-ink'),
                children:
                  tt === 'movie' ? t('discover.filters.movies') : t('discover.filters.shows'),
              },
              tt,
            ),
          ),
        }),
      }),
      _jsx(Field, {
        label: t('discover.filters.sortBy'),
        children: _jsxs('select', {
          className: 'input',
          value: values.sortBy,
          onChange: (e) => set('sortBy', e.target.value),
          children: [
            _jsx('option', {
              value: 'popularity.desc',
              children: t('discover.filters.sortPopularity'),
            }),
            _jsx('option', {
              value: 'vote_average.desc',
              children: t('discover.filters.sortRating'),
            }),
            _jsx('option', {
              value: values.type === 'movie' ? 'primary_release_date.desc' : 'release_date.desc',
              children: t('discover.filters.sortRecent'),
            }),
          ],
        }),
      }),
      _jsx(Field, {
        label: t('discover.filters.year'),
        children: _jsxs('select', {
          className: 'input',
          value: values.year ?? '',
          onChange: (e) => set('year', e.target.value ? Number(e.target.value) : undefined),
          children: [
            _jsx('option', { value: '', children: t('discover.filters.any') }),
            YEARS.map((y) => _jsx('option', { value: y, children: y }, y)),
          ],
        }),
      }),
      _jsx(Field, {
        label: t('discover.filters.genre'),
        children: _jsxs('select', {
          className: 'input',
          value: values.genre ?? '',
          onChange: (e) => set('genre', e.target.value ? Number(e.target.value) : undefined),
          children: [
            _jsx('option', { value: '', children: t('discover.filters.any') }),
            genres.map((g) => _jsx('option', { value: g.id, children: g.name }, g.id)),
          ],
        }),
      }),
      _jsx(Field, {
        label: `${t('discover.filters.minRating')} ${values.minRating ?? '–'}`,
        children: _jsx('input', {
          type: 'range',
          min: '0',
          max: '9',
          step: '1',
          value: values.minRating ?? 0,
          onChange: (e) =>
            set('minRating', Number(e.target.value) === 0 ? undefined : Number(e.target.value)),
          className: 'w-full accent-accent',
        }),
      }),
      _jsx('button', {
        type: 'button',
        onClick: () => onChange({ type: values.type, sortBy: 'popularity.desc' }),
        className: 'btn-ghost w-full',
        children: t('discover.filters.reset'),
      }),
    ],
  });
}
function Field({ label, children }) {
  return _jsxs('label', {
    className: 'block',
    children: [_jsx('span', { className: 'label', children: label }), children],
  });
}
