import request from 'supertest';
import { randomUUID } from 'node:crypto';
import { createApp } from '../../app.js';
import { prisma } from '../../config/db.js';

const app = createApp();

const created: string[] = [];

function uniqueUser() {
  const slug = randomUUID().replace(/-/g, '').slice(0, 12);
  return {
    email: `test_${slug}@sinefiles.test`,
    username: `t_${slug}`,
    password: 'password1234',
    displayName: 'Test User',
  };
}

afterAll(async () => {
  if (created.length) {
    await prisma.user.deleteMany({ where: { id: { in: created } } });
  }
  await prisma.$disconnect();
});

describe('POST /api/auth/register', () => {
  test('creates user, returns tokens, auto-creates 3 system lists', async () => {
    const input = uniqueUser();
    const res = await request(app).post('/api/auth/register').send(input);

    expect(res.status).toBe(201);
    expect(res.body.user.username).toBe(input.username);
    expect(res.body.user.role).toBe('USER');
    expect(res.body.user).not.toHaveProperty('passwordHash');
    expect(typeof res.body.accessToken).toBe('string');
    expect(typeof res.body.refreshToken).toBe('string');

    created.push(res.body.user.id);

    const lists = await prisma.list.findMany({
      where: { userId: res.body.user.id },
      orderBy: { type: 'asc' },
    });
    expect(lists.map((l) => l.type)).toEqual(
      expect.arrayContaining(['FAVORITES', 'WATCHED', 'WATCHLIST']),
    );
    expect(lists).toHaveLength(3);
  });

  test('rejects duplicate username with 409', async () => {
    const input = uniqueUser();
    const first = await request(app).post('/api/auth/register').send(input);
    expect(first.status).toBe(201);
    created.push(first.body.user.id);

    const dup = await request(app)
      .post('/api/auth/register')
      .send({ ...input, email: `other_${input.email}` });
    expect(dup.status).toBe(409);
  });

  test('rejects weak password with 400 validation error', async () => {
    const input = uniqueUser();
    const res = await request(app)
      .post('/api/auth/register')
      .send({ ...input, password: 'short' });
    expect(res.status).toBe(400);
    expect(res.body.code).toBe('VALIDATION_ERROR');
  });
});

describe('POST /api/auth/login', () => {
  test('returns tokens for valid credentials (username or email)', async () => {
    const input = uniqueUser();
    const reg = await request(app).post('/api/auth/register').send(input);
    created.push(reg.body.user.id);

    const byUsername = await request(app)
      .post('/api/auth/login')
      .send({ identifier: input.username, password: input.password });
    expect(byUsername.status).toBe(200);
    expect(byUsername.body.user.id).toBe(reg.body.user.id);

    const byEmail = await request(app)
      .post('/api/auth/login')
      .send({ identifier: input.email, password: input.password });
    expect(byEmail.status).toBe(200);
    expect(byEmail.body.user.id).toBe(reg.body.user.id);
  });

  test('rejects invalid password with 401 (no user enumeration)', async () => {
    const input = uniqueUser();
    const reg = await request(app).post('/api/auth/register').send(input);
    created.push(reg.body.user.id);

    const wrongPass = await request(app)
      .post('/api/auth/login')
      .send({ identifier: input.username, password: 'wrong-password' });
    const unknownUser = await request(app)
      .post('/api/auth/login')
      .send({ identifier: 'nope_no_user', password: 'whatever' });

    expect(wrongPass.status).toBe(401);
    expect(unknownUser.status).toBe(401);
    // Aynı mesaj — kullanıcı varlığını sızdırmaz
    expect(wrongPass.body.message).toBe(unknownUser.body.message);
  });
});

describe('POST /api/auth/refresh', () => {
  test('rotates refresh token and revokes the old one', async () => {
    const input = uniqueUser();
    const reg = await request(app).post('/api/auth/register').send(input);
    created.push(reg.body.user.id);

    const oldRefresh = reg.body.refreshToken as string;

    const rotated = await request(app).post('/api/auth/refresh').send({ refreshToken: oldRefresh });
    expect(rotated.status).toBe(200);
    expect(rotated.body.refreshToken).not.toBe(oldRefresh);
    expect(rotated.body.accessToken).toBeTruthy();

    // Eski token artık reddedilmeli
    const reused = await request(app).post('/api/auth/refresh').send({ refreshToken: oldRefresh });
    expect(reused.status).toBe(401);
  });

  test('rejects malformed refresh token with 401', async () => {
    const res = await request(app).post('/api/auth/refresh').send({ refreshToken: 'not-a-jwt' });
    expect(res.status).toBe(401);
  });
});
