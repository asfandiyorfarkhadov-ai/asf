import { jsx as _jsx, jsxs as _jsxs } from 'react/jsx-runtime';
import { useTranslation } from 'react-i18next';
import { useAuthStore } from '@/features/auth/authStore';
export default function SettingsPage() {
  const { t, i18n } = useTranslation();
  const user = useAuthStore((s) => s.user);
  return _jsxs('div', {
    className: 'space-y-6',
    children: [
      _jsxs('header', {
        children: [
          _jsx('h1', {
            className: 'font-display text-2xl font-bold text-ink',
            children: t('settings.title'),
          }),
          _jsx('p', { className: 'mt-1 text-sm text-ink-muted', children: t('settings.subtitle') }),
        ],
      }),
      _jsxs('section', {
        className: 'card',
        children: [
          _jsx('h2', {
            className: 'text-base font-semibold text-ink',
            children: t('settings.account'),
          }),
          _jsxs('dl', {
            className: 'mt-4 grid gap-3 text-sm sm:grid-cols-2',
            children: [
              _jsxs('div', {
                children: [
                  _jsx('dt', {
                    className: 'text-xs uppercase tracking-wider text-ink-muted',
                    children: t('auth.email'),
                  }),
                  _jsx('dd', { className: 'text-ink', children: user?.email }),
                ],
              }),
              _jsxs('div', {
                children: [
                  _jsx('dt', {
                    className: 'text-xs uppercase tracking-wider text-ink-muted',
                    children: t('auth.username'),
                  }),
                  _jsxs('dd', { className: 'text-ink', children: ['@', user?.username] }),
                ],
              }),
            ],
          }),
        ],
      }),
      _jsxs('section', {
        className: 'card',
        children: [
          _jsx('h2', {
            className: 'text-base font-semibold text-ink',
            children: t('settings.language'),
          }),
          _jsx('p', {
            className: 'mt-1 text-sm text-ink-muted',
            children: t('settings.languageHelp'),
          }),
          _jsx('div', {
            className: 'mt-3 flex gap-2',
            children: ['tr', 'en'].map((code) => {
              const active = i18n.resolvedLanguage === code;
              return _jsx(
                'button',
                {
                  type: 'button',
                  onClick: () => void i18n.changeLanguage(code),
                  className: active ? 'btn-primary' : 'btn-outline',
                  children: code.toUpperCase(),
                },
                code,
              );
            }),
          }),
        ],
      }),
    ],
  });
}
