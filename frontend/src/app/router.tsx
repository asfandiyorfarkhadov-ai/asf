import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import { RootLayout } from '@/components/layout/RootLayout';

const HomePage = lazy(() => import('@/pages/Home/HomePage'));
const NotFoundPage = lazy(() => import('@/pages/NotFound/NotFoundPage'));

export function AppRouter() {
  return (
    <Suspense fallback={<div className="p-8 text-slate-400">Yükleniyor…</div>}>
      <Routes>
        <Route element={<RootLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
