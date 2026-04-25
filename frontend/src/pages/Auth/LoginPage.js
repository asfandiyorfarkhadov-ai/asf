import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from 'react/jsx-runtime';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { AxiosError } from 'axios';
import { AuthShell } from '@/components/auth/AuthShell';
import { loginSchema } from '@/features/auth/schemas';
import { useAuthStore } from '@/features/auth/authStore';
export default function LoginPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const login = useAuthStore((s) => s.login);
  const [serverError, setServerError] = useState(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(loginSchema) });
  const onSubmit = handleSubmit(async (values) => {
    setServerError(null);
    try {
      await login(values.identifier, values.password);
      const target = location.state?.from ?? '/';
      navigate(target, { replace: true });
    } catch (err) {
      const message = err instanceof AxiosError ? err.response?.data?.message : null;
      setServerError(message ?? t('auth.errors.unexpected'));
    }
  });
  return _jsx(AuthShell, {
    title: t('auth.loginTitle'),
    subtitle: t('auth.loginSubtitle'),
    footer: _jsxs(_Fragment, {
      children: [
        t('auth.noAccount'),
        ' ',
        _jsx(Link, {
          to: '/register',
          className: 'font-semibold text-accent hover:underline',
          children: t('auth.register'),
        }),
      ],
    }),
    children: _jsxs('form', {
      noValidate: true,
      onSubmit: onSubmit,
      className: 'space-y-4',
      children: [
        _jsxs('div', {
          children: [
            _jsx('label', {
              className: 'label',
              htmlFor: 'identifier',
              children: t('auth.identifier'),
            }),
            _jsx('input', {
              id: 'identifier',
              autoComplete: 'username',
              className: 'input',
              placeholder: 'alice / alice@test.dev',
              ...register('identifier'),
            }),
            errors.identifier &&
              _jsx('p', { className: 'form-error', children: t(errors.identifier.message) }),
          ],
        }),
        _jsxs('div', {
          children: [
            _jsx('label', {
              className: 'label',
              htmlFor: 'password',
              children: t('auth.password'),
            }),
            _jsx('input', {
              id: 'password',
              type: 'password',
              autoComplete: 'current-password',
              className: 'input',
              placeholder: '\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022',
              ...register('password'),
            }),
            errors.password &&
              _jsx('p', { className: 'form-error', children: t(errors.password.message) }),
          ],
        }),
        serverError &&
          _jsx('div', {
            className: 'rounded-md bg-rating-low/10 px-3 py-2 text-sm text-rating-low',
            children: serverError,
          }),
        _jsx('button', {
          type: 'submit',
          disabled: isSubmitting,
          className: 'btn-primary w-full',
          children: isSubmitting ? t('auth.loggingIn') : t('auth.login'),
        }),
      ],
    }),
  });
}
