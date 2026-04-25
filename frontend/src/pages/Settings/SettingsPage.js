import { jsx as _jsx, jsxs as _jsxs } from 'react/jsx-runtime';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AxiosError } from 'axios';
import { useAuthStore } from '@/features/auth/authStore';
const LANG_TO_I18N = { TR: 'tr', EN: 'en' };
const I18N_TO_LANG = { tr: 'TR', en: 'EN' };
export default function SettingsPage() {
  const { t, i18n } = useTranslation();
  const user = useAuthStore((s) => s.user);
  const updateProfile = useAuthStore((s) => s.updateProfile);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const onLanguageChange = async (code) => {
    setError(null);
    setSaving(true);
    const previous = i18n.resolvedLanguage;
    try {
      // UI'yi anında çevir
      await i18n.changeLanguage(code);
      // Sunucuyla senkronize
      await updateProfile({ language: I18N_TO_LANG[code] });
    } catch (err) {
      // Geri al
      if (previous) await i18n.changeLanguage(previous);
      const message = err instanceof AxiosError ? err.response?.data?.message : null;
      setError(message ?? t('settings.saveError'));
    } finally {
      setSaving(false);
    }
  };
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
          _jsxs('div', {
            className: 'mt-3 flex gap-2',
            children: [
              ['tr', 'en'].map((code) => {
                const active = i18n.resolvedLanguage === code;
                const persisted = user && LANG_TO_I18N[user.language] === code;
                return _jsxs(
                  'button',
                  {
                    type: 'button',
                    onClick: () => void onLanguageChange(code),
                    disabled: saving || active,
                    className: active ? 'btn-primary' : 'btn-outline',
                    children: [
                      code.toUpperCase(),
                      persisted &&
                        _jsx('span', {
                          className: 'ml-1 text-[10px] font-bold uppercase text-accent',
                          children: '\u25CF',
                        }),
                    ],
                  },
                  code,
                );
              }),
              saving &&
                _jsx('span', {
                  className: 'self-center text-xs text-ink-muted',
                  children: t('settings.saving'),
                }),
            ],
          }),
          error && _jsx('p', { className: 'form-error mt-2', children: error }),
        ],
      }),
    ],
  });
}
