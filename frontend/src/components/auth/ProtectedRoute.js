import { jsx as _jsx, Fragment as _Fragment } from 'react/jsx-runtime';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '@/features/auth/authStore';
export function ProtectedRoute({ children }) {
  const user = useAuthStore((s) => s.user);
  const location = useLocation();
  if (!user) {
    return _jsx(Navigate, { to: '/login', state: { from: location.pathname }, replace: true });
  }
  return _jsx(_Fragment, { children: children });
}
