import type { NestExpressApplication } from '@nestjs/platform-express';
import { mountBetterAuth } from '@/iam/infrastructure/better-auth/mount-better-auth';

/**
 * Shared by `main.ts` and the e2e helper. Order is load-bearing: better-auth
 * reads the raw body, so it mounts before Nest's JSON parser (create the app
 * with `bodyParser: false`).
 */
export function setupApp(app: NestExpressApplication): void {
  app.setGlobalPrefix('api');
  mountBetterAuth(app);
  // Same cap as `request_body` in apps/web/Caddyfile: change both together.
  app.useBodyParser('json', { limit: '100kb' });
}
