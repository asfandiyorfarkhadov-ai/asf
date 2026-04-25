import { jsx as _jsx, jsxs as _jsxs } from 'react/jsx-runtime';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuthStore } from '@/features/auth/authStore';
export function ProfileMenu() {
  const { t } = useTranslation();
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  if (!user) {
    return _jsxs('div', {
      className: 'flex items-center gap-2',
      children: [
        _jsx(Link, {
          to: '/login',
          className: 'btn-outline hidden sm:inline-flex',
          children: t('auth.login'),
        }),
        _jsx(Link, { to: '/register', className: 'btn-primary', children: t('auth.register') }),
      ],
    });
  }
  const initial = (user.displayName || user.username).charAt(0).toUpperCase();
  return _jsxs('div', {
    className: 'group relative',
    children: [
      _jsx('button', {
        type: 'button',
        className:
          'flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent-cyan\n                   font-semibold text-surface ring-2 ring-transparent transition-all\n                   hover:ring-accent/50 focus-visible:ring-accent',
        'aria-label': t('nav.profileMenu'),
        children: user.avatarUrl
          ? _jsx('img', {
              src: user.avatarUrl,
              alt: '',
              className: 'h-full w-full rounded-full object-cover',
            })
          : initial,
      }),
      _jsx('div', {
        className:
          'invisible absolute right-0 top-full mt-2 w-56 origin-top-right scale-95 opacity-0 transition-all\n                   group-hover:visible group-hover:scale-100 group-hover:opacity-100\n                   group-focus-within:visible group-focus-within:scale-100 group-focus-within:opacity-100',
        children: _jsxs('div', {
          className: 'glass overflow-hidden rounded-xl py-1.5 shadow-card',
          children: [
            _jsxs('div', {
              className: 'border-b border-white/5 px-3 py-2',
              children: [
                _jsx('p', {
                  className: 'text-sm font-semibold text-ink',
                  children: user.displayName ?? user.username,
                }),
                _jsxs('p', { className: 'text-xs text-ink-muted', children: ['@', user.username] }),
              ],
            }),
            _jsx(Link, {
              to: `/u/${user.username}`,
              className: 'block px-3 py-2 text-sm text-ink hover:bg-surface-muted',
              children: t('nav.viewProfile'),
            }),
            _jsx(Link, {
              to: '/settings',
              className: 'block px-3 py-2 text-sm text-ink hover:bg-surface-muted',
              children: t('nav.settings'),
            }),
            _jsx('button', {
              type: 'button',
              onClick: () => void logout(),
              className:
                'block w-full px-3 py-2 text-left text-sm text-rating-low hover:bg-surface-muted',
              children: t('auth.logout'),
            }),
          ],
        }),
      }),
    ],
  });
}
