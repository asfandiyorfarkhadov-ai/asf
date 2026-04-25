import { useTranslation } from 'react-i18next';
import { useAuthStore } from '@/features/auth/authStore';

export default function SettingsPage() {
  const { t, i18n } = useTranslation();
  const user = useAuthStore((s) => s.user);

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
            return (
              <button
                key={code}
                type="button"
                onClick={() => void i18n.changeLanguage(code)}
                className={active ? 'btn-primary' : 'btn-outline'}
              >
                {code.toUpperCase()}
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
