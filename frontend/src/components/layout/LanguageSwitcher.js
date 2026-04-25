import { jsx as _jsx } from 'react/jsx-runtime';
import { useTranslation } from 'react-i18next';
const LANGS = [
  { code: 'tr', label: 'TR' },
  { code: 'en', label: 'EN' },
];
export function LanguageSwitcher() {
  const { i18n } = useTranslation();
  return _jsx('div', {
    role: 'radiogroup',
    'aria-label': 'Language',
    className:
      'hidden items-center gap-0.5 rounded-full bg-surface-raised p-0.5 ring-1 ring-white/5 sm:flex',
    children: LANGS.map(({ code, label }) => {
      const active = i18n.resolvedLanguage === code;
      return _jsx(
        'button',
        {
          type: 'button',
          role: 'radio',
          'aria-checked': active,
          onClick: () => void i18n.changeLanguage(code),
          className:
            'rounded-full px-2.5 py-1 text-[11px] font-bold transition-colors ' +
            (active ? 'bg-accent text-surface' : 'text-ink-muted hover:text-ink'),
          children: label,
        },
        code,
      );
    }),
  });
}
