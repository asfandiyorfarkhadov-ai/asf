import { jsx as _jsx, jsxs as _jsxs } from 'react/jsx-runtime';
import { Outlet, Link, NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { LanguageSwitcher } from './LanguageSwitcher';
import { SearchBar } from './SearchBar';
import { ProfileMenu } from './ProfileMenu';
const navItems = [
  { to: '/', key: 'nav.home' },
  { to: '/discover', key: 'nav.discover' },
  { to: '/feed', key: 'nav.feed' },
];
export function RootLayout() {
  const { t } = useTranslation();
  return _jsxs('div', {
    className: 'flex min-h-screen flex-col',
    children: [
      _jsx('header', {
        className: 'sticky top-0 z-30 border-b border-white/5 bg-surface/70 backdrop-blur-xl',
        children: _jsxs('div', {
          className: 'mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 sm:px-6',
          children: [
            _jsxs(Link, {
              to: '/',
              className:
                'group flex items-center gap-2 font-display text-xl font-extrabold tracking-tight',
              children: [
                _jsx('span', {
                  className:
                    'grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-accent to-accent-cyan font-black text-surface shadow-glow',
                  children: 'S',
                }),
                _jsx('span', {
                  className:
                    'hidden bg-gradient-to-r from-ink to-ink-muted bg-clip-text text-transparent sm:inline',
                  children: 'SineFiles',
                }),
              ],
            }),
            _jsx('nav', {
              className: 'hidden items-center gap-1 lg:flex',
              children: navItems.map((item) =>
                _jsx(
                  NavLink,
                  {
                    to: item.to,
                    end: item.to === '/',
                    className: ({ isActive }) =>
                      `rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${isActive ? 'text-accent' : 'text-ink-muted hover:text-ink'}`,
                    children: t(item.key),
                  },
                  item.to,
                ),
              ),
            }),
            _jsx(SearchBar, {}),
            _jsxs('div', {
              className: 'flex items-center gap-3',
              children: [_jsx(LanguageSwitcher, {}), _jsx(ProfileMenu, {})],
            }),
          ],
        }),
      }),
      _jsx('main', {
        className: 'mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6',
        children: _jsx(Outlet, {}),
      }),
      _jsxs('footer', {
        className: 'border-t border-white/5 py-8 text-center text-xs text-ink-dim',
        children: ['\u00A9 ', new Date().getFullYear(), ' SineFiles \u00B7 ', t('footer.tagline')],
      }),
    ],
  });
}
