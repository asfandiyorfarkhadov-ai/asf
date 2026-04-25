import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from 'react/jsx-runtime';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { AxiosError } from 'axios';
import { AuthShell } from '@/components/auth/AuthShell';
import { registerSchema } from '@/features/auth/schemas';
import { useAuthStore } from '@/features/auth/authStore';
export default function RegisterPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const register = useAuthStore((s) => s.register);
  const [serverError, setServerError] = useState(null);
  const {
    register: rhfRegister,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(registerSchema) });
  const onSubmit = handleSubmit(async (values) => {
    setServerError(null);
    try {
      await register({
        email: values.email,
        username: values.username,
        password: values.password,
        displayName: values.displayName || undefined,
      });
      navigate('/', { replace: true });
    } catch (err) {
      const message = err instanceof AxiosError ? err.response?.data?.message : null;
      setServerError(message ?? t('auth.errors.unexpected'));
    }
  });
  return _jsx(AuthShell, {
    title: t('auth.registerTitle'),
    subtitle: t('auth.registerSubtitle'),
    footer: _jsxs(_Fragment, {
      children: [
        t('auth.hasAccount'),
        ' ',
        _jsx(Link, {
          to: '/login',
          className: 'font-semibold text-accent hover:underline',
          children: t('auth.login'),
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
            _jsx('label', { className: 'label', htmlFor: 'email', children: t('auth.email') }),
            _jsx('input', {
              id: 'email',
              type: 'email',
              autoComplete: 'email',
              className: 'input',
              placeholder: 'you@cinema.com',
              ...rhfRegister('email'),
            }),
            errors.email &&
              _jsx('p', { className: 'form-error', children: t(errors.email.message) }),
          ],
        }),
        _jsxs('div', {
          children: [
            _jsx('label', {
              className: 'label',
              htmlFor: 'username',
              children: t('auth.username'),
            }),
            _jsx('input', {
              id: 'username',
              autoComplete: 'username',
              className: 'input',
              placeholder: 'alice',
              ...rhfRegister('username'),
            }),
            errors.username &&
              _jsx('p', { className: 'form-error', children: t(errors.username.message) }),
          ],
        }),
        _jsxs('div', {
          children: [
            _jsxs('label', {
              className: 'label',
              htmlFor: 'displayName',
              children: [
                t('auth.displayName'),
                ' ',
                _jsxs('span', {
                  className: 'text-ink-dim',
                  children: ['(', t('auth.optional'), ')'],
                }),
              ],
            }),
            _jsx('input', {
              id: 'displayName',
              className: 'input',
              placeholder: 'Alice K.',
              ...rhfRegister('displayName'),
            }),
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
              autoComplete: 'new-password',
              className: 'input',
              placeholder: '\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022',
              ...rhfRegister('password'),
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
          children: isSubmitting ? t('auth.registering') : t('auth.createAccount'),
        }),
      ],
    }),
  });
}
