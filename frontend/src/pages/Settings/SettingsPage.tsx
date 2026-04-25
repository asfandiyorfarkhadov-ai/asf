import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AxiosError } from 'axios';
import { useAuthStore } from '@/features/auth/authStore';
import type { Language } from '@/types/auth';

const LANG_TO_I18N: Record<Language, 'tr' | 'en'> = { TR: 'tr', EN: 'en' };
const I18N_TO_LANG: Record<'tr' | 'en', Language> = { tr: 'TR', en: 'EN' };

export default function SettingsPage() {
  const { t, i18n } = useTranslation();
  const user = useAuthStore((s) => s.user);
  const updateProfile = useAuthStore((s) => s.updateProfile);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onLanguageChange = async (code: 'tr' | 'en') => {
    setError(null);
    setSaving(true);
    const previous = i18n.resolvedLanguage as 'tr' | 'en' | undefined;
    try {
      // UI'yi anında çevir
      await i18n.changeLanguage(code);
      // Sunucuyla senkronize
      await updateProfile({ language: I18N_TO_LANG[code] });
    } catch (err) {
      // Geri al
      if (previous) await i18n.changeLanguage(previous);
      const message =
        err instanceof AxiosError
          ? (err.response?.data as { message?: string } | undefined)?.message
          : null;
      setError(message ?? t('settings.saveError'));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-display text-2xl font-bold text-ink">{t('settings.title')}</h1>
        <p className="mt-1 text-sm text-ink-muted">{t('settings.subtitle')}</p>
      </header>

      <section className="card">
        <h2 className="text-base font-semibold text-ink">{t('settings.account')}</h2>
        <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-xs uppercase tracking-wider text-ink-muted">{t('auth.email')}</dt>
            <dd className="text-ink">{user?.email}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wider text-ink-muted">
              {t('auth.username')}
            </dt>
            <dd className="text-ink">@{user?.username}</dd>
          </div>
        </dl>
      </section>

      <section className="card">
        <h2 className="text-base font-semibold text-ink">{t('settings.language')}</h2>
        <p className="mt-1 text-sm text-ink-muted">{t('settings.languageHelp')}</p>
        <div className="mt-3 flex gap-2">
          {(['tr', 'en'] as const).map((code) => {
            const active = i18n.resolvedLanguage === code;
            const persisted = user && LANG_TO_I18N[user.language] === code;
            return (
              <button
                key={code}
                type="button"
                onClick={() => void onLanguageChange(code)}
                disabled={saving || active}
                className={active ? 'btn-primary' : 'btn-outline'}
              >
                {code.toUpperCase()}
                {persisted && (
                  <span className="ml-1 text-[10px] font-bold uppercase text-accent">●</span>
                )}
              </button>
            );
          })}
          {saving && (
            <span className="self-center text-xs text-ink-muted">{t('settings.saving')}</span>
          )}
        </div>
        {error && <p className="form-error mt-2">{error}</p>}
      </section>
    </div>
  );
}
