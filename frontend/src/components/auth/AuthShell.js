import { jsx as _jsx, jsxs as _jsxs } from 'react/jsx-runtime';
import { Link } from 'react-router-dom';
export function AuthShell({ title, subtitle, footer, children }) {
  return _jsxs('div', {
    className: 'relative mx-auto flex min-h-[calc(100vh-200px)] max-w-md flex-col justify-center',
    children: [
      _jsx('div', {
        className:
          'absolute inset-x-0 -top-10 h-72 bg-gradient-to-br from-accent/15 via-accent-cyan/10 to-transparent blur-3xl',
      }),
      _jsxs('div', {
        className: 'card relative animate-lift-in p-8 ring-white/10',
        children: [
          _jsxs(Link, {
            to: '/',
            className: 'mb-8 flex items-center gap-2',
            children: [
              _jsx('span', {
                className:
                  'grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-accent to-accent-cyan font-black text-surface shadow-glow',
                children: 'S',
              }),
              _jsx('span', {
                className: 'font-display text-lg font-bold tracking-tight',
                children: 'SineFiles',
              }),
            ],
          }),
          _jsx('h1', { className: 'font-display text-2xl font-bold text-ink', children: title }),
          subtitle && _jsx('p', { className: 'mt-1 text-sm text-ink-muted', children: subtitle }),
          _jsx('div', { className: 'mt-6', children: children }),
          footer &&
            _jsx('div', { className: 'mt-6 text-center text-sm text-ink-muted', children: footer }),
        ],
      }),
    ],
  });
}
