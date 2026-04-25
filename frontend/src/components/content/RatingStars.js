import { jsx as _jsx, jsxs as _jsxs } from 'react/jsx-runtime';
function colorFor(value) {
  if (value <= 2) return 'text-rating-low';
  if (value < 4) return 'text-rating-mid';
  return 'text-rating-high';
}
const SIZE = {
  sm: 'h-3.5 w-3.5',
  md: 'h-4 w-4',
  lg: 'h-5 w-5',
};
export function RatingStars({ value, max = 5, size = 'md', showValue = false }) {
  const color = colorFor(value);
  const dim = size;
  return _jsxs('div', {
    className: 'flex items-center gap-1.5',
    'aria-label': `${value}/${max}`,
    children: [
      _jsx('div', {
        className: `flex ${color}`,
        children: Array.from({ length: max }).map((_, i) => {
          const fillRatio = Math.max(0, Math.min(1, value - i));
          return _jsxs(
            'span',
            {
              className: `relative inline-block ${SIZE[dim]}`,
              children: [
                _jsx(Star, { className: `${SIZE[dim]} text-surface-ring` }),
                _jsx('span', {
                  className: 'absolute inset-0 overflow-hidden',
                  style: { width: `${fillRatio * 100}%` },
                  children: _jsx(Star, { className: `${SIZE[dim]} ${color}` }),
                }),
              ],
            },
            i,
          );
        }),
      }),
      showValue &&
        _jsx('span', { className: `text-xs font-semibold ${color}`, children: value.toFixed(1) }),
    ],
  });
}
function Star({ className }) {
  return _jsx('svg', {
    viewBox: '0 0 24 24',
    fill: 'currentColor',
    className: className,
    'aria-hidden': 'true',
    children: _jsx('path', {
      d: 'M12 2.5l2.95 6.34 6.93.73-5.21 4.7 1.5 6.84L12 17.77 5.83 21.1l1.5-6.84L2.12 9.57l6.93-.73L12 2.5z',
    }),
  });
}
