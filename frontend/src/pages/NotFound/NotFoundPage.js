import { jsx as _jsx, jsxs as _jsxs } from 'react/jsx-runtime';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
export default function NotFoundPage() {
  const { t } = useTranslation();
  return _jsxs('div', {
    className: 'card text-center',
    children: [
      _jsx('h1', { className: 'font-display text-5xl text-brand-400', children: '404' }),
      _jsx('p', { className: 'mt-2 text-slate-400', children: t('notFound.message') }),
      _jsx(Link, { to: '/', className: 'btn-primary mt-4', children: t('notFound.backHome') }),
    ],
  });
}
