import { jsx as _jsx, jsxs as _jsxs } from 'react/jsx-runtime';
import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { apiClient } from '@/api/client';
export default function ProfilePage() {
  const { username = '' } = useParams();
  const { t } = useTranslation();
  const { data, isLoading, isError } = useQuery({
    queryKey: ['profile', username],
    queryFn: async () => {
      const { data } = await apiClient.get(`/users/${username}`);
      return data;
    },
    enabled: Boolean(username),
  });
  if (isLoading) {
    return _jsxs('div', {
      className: 'card animate-pulse',
      children: [
        _jsx('div', { className: 'h-24 w-24 rounded-full bg-surface-muted' }),
        _jsx('div', { className: 'mt-4 h-6 w-48 rounded bg-surface-muted' }),
        _jsx('div', { className: 'mt-2 h-4 w-32 rounded bg-surface-muted' }),
      ],
    });
  }
  if (isError || !data) {
    return _jsx('div', {
      className: 'card text-center text-ink-muted',
      children: t('profile.notFound'),
    });
  }
  const initial = (data.displayName ?? data.username).charAt(0).toUpperCase();
  return _jsxs('div', {
    className: 'space-y-6',
    children: [
      _jsxs('header', {
        className: 'card relative overflow-hidden',
        children: [
          _jsx('div', {
            className:
              'absolute inset-x-0 top-0 h-32 bg-gradient-to-br from-accent/30 via-accent-cyan/20 to-transparent blur-2xl',
          }),
          _jsxs('div', {
            className: 'relative flex flex-col gap-4 sm:flex-row sm:items-center',
            children: [
              _jsx('div', {
                className:
                  'flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent-cyan text-3xl font-bold text-surface ring-4 ring-surface',
                children: data.avatarUrl
                  ? _jsx('img', {
                      src: data.avatarUrl,
                      alt: '',
                      className: 'h-full w-full rounded-full object-cover',
                    })
                  : initial,
              }),
              _jsxs('div', {
                className: 'flex-1',
                children: [
                  _jsx('h1', {
                    className: 'font-display text-2xl font-bold text-ink',
                    children: data.displayName ?? data.username,
                  }),
                  _jsxs('p', {
                    className: 'text-sm text-ink-muted',
                    children: ['@', data.username],
                  }),
                  data.bio &&
                    _jsx('p', {
                      className: 'mt-2 max-w-prose text-sm text-ink',
                      children: data.bio,
                    }),
                ],
              }),
              _jsx('button', {
                type: 'button',
                disabled: true,
                title: t('profile.followComingSoon'),
                className: 'btn-outline',
                children: t('profile.follow'),
              }),
            ],
          }),
          _jsxs('div', {
            className:
              'relative mt-6 grid grid-cols-3 gap-2 border-t border-white/5 pt-4 text-center',
            children: [
              _jsx(Stat, { label: t('profile.reviews'), value: data._count.reviews }),
              _jsx(Stat, { label: t('profile.followers'), value: data._count.followers }),
              _jsx(Stat, { label: t('profile.following'), value: data._count.following }),
            ],
          }),
        ],
      }),
      _jsx('div', { className: 'card text-sm text-ink-muted', children: t('profile.empty') }),
    ],
  });
}
function Stat({ label, value }) {
  return _jsxs('div', {
    children: [
      _jsx('div', { className: 'font-display text-xl font-bold text-ink', children: value }),
      _jsx('div', {
        className: 'text-xs uppercase tracking-wider text-ink-muted',
        children: label,
      }),
    ],
  });
}
