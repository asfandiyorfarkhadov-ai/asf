import { jsx as _jsx, jsxs as _jsxs } from 'react/jsx-runtime';
import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import { RootLayout } from '@/components/layout/RootLayout';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
const HomePage = lazy(() => import('@/pages/Home/HomePage'));
const DiscoverPage = lazy(() => import('@/pages/Discover/DiscoverPage'));
const ContentDetailPage = lazy(() => import('@/pages/ContentDetail/ContentDetailPage'));
const LoginPage = lazy(() => import('@/pages/Auth/LoginPage'));
const RegisterPage = lazy(() => import('@/pages/Auth/RegisterPage'));
const ProfilePage = lazy(() => import('@/pages/Profile/ProfilePage'));
const SettingsPage = lazy(() => import('@/pages/Settings/SettingsPage'));
const NotFoundPage = lazy(() => import('@/pages/NotFound/NotFoundPage'));
function PageFallback() {
  return _jsx('div', { className: 'p-8 text-ink-muted', children: 'Y\u00FCkleniyor\u2026' });
}
export function AppRouter() {
  return _jsx(Suspense, {
    fallback: _jsx(PageFallback, {}),
    children: _jsx(Routes, {
      children: _jsxs(Route, {
        element: _jsx(RootLayout, {}),
        children: [
          _jsx(Route, { path: '/', element: _jsx(HomePage, {}) }),
          _jsx(Route, { path: '/discover', element: _jsx(DiscoverPage, {}) }),
          _jsx(Route, {
            path: '/movie/:tmdbId',
            element: _jsx(ContentDetailPage, { type: 'movie' }),
          }),
          _jsx(Route, { path: '/tv/:tmdbId', element: _jsx(ContentDetailPage, { type: 'tv' }) }),
          _jsx(Route, { path: '/login', element: _jsx(LoginPage, {}) }),
          _jsx(Route, { path: '/register', element: _jsx(RegisterPage, {}) }),
          _jsx(Route, { path: '/u/:username', element: _jsx(ProfilePage, {}) }),
          _jsx(Route, {
            path: '/settings',
            element: _jsx(ProtectedRoute, { children: _jsx(SettingsPage, {}) }),
          }),
          _jsx(Route, { path: '*', element: _jsx(NotFoundPage, {}) }),
        ],
      }),
    }),
  });
}
