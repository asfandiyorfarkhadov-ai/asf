import { useTranslation } from 'react-i18next';

export default function HomePage() {
  const { t } = useTranslation();
  return (
    <section className="space-y-6">
      <div className="card">
        <h1 className="font-display text-4xl tracking-wide text-white">{t('home.title')}</h1>
        <p className="mt-2 text-slate-400">{t('home.subtitle')}</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="card">
            <div className="aspect-[2/3] rounded-md bg-surface-muted" />
            <p className="mt-3 text-sm text-slate-400">{t('home.placeholder', { i })}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
