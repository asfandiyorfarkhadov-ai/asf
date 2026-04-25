import { createApp } from './app.js';
import { env } from './config/env.js';
import { logger } from './utils/logger.js';
import { connectRedis, disconnectRedis } from './config/redis.js';
import { disconnectDb } from './config/db.js';

async function bootstrap() {
  await connectRedis().catch((err) => logger.warn({ err }, 'Redis bağlantısı başlatılamadı'));

  const app = createApp();
  const server = app.listen(env.PORT, () => {
    logger.info(`🎬 SineFiles API ${env.APP_URL} adresinde çalışıyor (${env.NODE_ENV})`);
  });

  const shutdown = async (signal: string) => {
    logger.info({ signal }, 'Sunucu kapatılıyor');
    server.close(async () => {
      await disconnectDb();
      await disconnectRedis();
      process.exit(0);
    });
  };

  process.on('SIGTERM', () => void shutdown('SIGTERM'));
  process.on('SIGINT', () => void shutdown('SIGINT'));
}

bootstrap().catch((err) => {
  logger.fatal({ err }, 'Sunucu başlatılamadı');
  process.exit(1);
});
