import rateLimit from 'express-rate-limit';

export const authRateLimiter = rateLimit({
  windowMs: 60_000,
  limit: 5,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: {
    code: 'RATE_LIMIT',
    message: 'Çok fazla deneme. Lütfen bir dakika sonra tekrar deneyin.',
  },
});

export const generalRateLimiter = rateLimit({
  windowMs: 60_000,
  limit: 120,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
});
