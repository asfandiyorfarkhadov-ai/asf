import { useTranslation } from 'react-i18next';

const LANGS = [
  { code: 'tr', label: 'TR' },
  { code: 'en', label: 'EN' },
] as const;

export function LanguageSwitcher() {
  const { i18n } = useTranslation();
  return (
    <div className="flex items-center gap-1 rounded-md bg-surface-muted p-1">
      {LANGS.map(({ code, label }) => (
        <button
          key={code}
          type="button"
          onClick={() => i18n.changeLanguage(code)}
          className={
            'rounded px-2 py-0.5 text-xs font-semibold transition-colors ' +
            (i18n.resolvedLanguage === code
              ? 'bg-brand-500 text-white'
              : 'text-slate-400 hover:text-white')
          }
        >
          {label}
        </button>
      ))}
    </div>
  );
}
