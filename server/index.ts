import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { config as loadDotenvFile } from 'dotenv';
import { fileURLToPath } from 'node:url';
import type { RequestHandler } from 'express';
import { createApp } from './app';
import { loadLocalEnvironment, readRuntimeConfig } from './config';
import { renderDocument, type PageMetadata } from './document';
import { NOINDEX_ROBOTS } from '../shared/seo';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
loadDotenvFile({ path: path.join(projectRoot, '.env'), quiet: true });
loadLocalEnvironment(projectRoot);
const config = readRuntimeConfig();
const development = process.argv.includes('--dev');
let developmentMiddleware: RequestHandler | undefined;
let developmentPage: RequestHandler | undefined;
let closeDevelopment: (() => Promise<void>) | undefined;

if (development) {
  const { createServer } = await import('vite');
  const vite = await createServer({
    configFile: path.join(projectRoot, 'vite.config.ts'),
    server: { middlewareMode: true },
    appType: 'custom',
  });
  developmentMiddleware = vite.middlewares;
  closeDevelopment = () => vite.close();
  developmentPage = async (req, res, next) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.status(404).send('Not found');
      return;
    }
    try {
      const { render, pageMeta } = (await vite.ssrLoadModule('/src/entry-server.tsx')) as {
        render: (url: string) => string;
        pageMeta: Record<string, PageMetadata>;
      };
      const route = req.path === '/' ? '/' : req.path.replace(/\/+$/, '');
      const known = Object.hasOwn(pageMeta, route) && route !== '/404';
      const template = await vite.transformIndexHtml(
        req.originalUrl,
        await readFile(path.join(projectRoot, 'client/index.html'), 'utf8'),
      );
      if (!known) res.set('X-Robots-Tag', NOINDEX_ROBOTS);
      res
        .status(known ? 200 : 404)
        .type('html')
        .send(
          renderDocument(
            template,
            render(known ? req.originalUrl : '/404'),
            pageMeta[known ? route : '/404'],
            { route: known ? route : '/404', production: config.mode === 'production' },
          ),
        );
    } catch (error) {
      vite.ssrFixStacktrace(error as Error);
      next(error);
    }
  };
} else {
  const manifest = JSON.parse(
    await readFile(path.join(projectRoot, 'dist/release.json'), 'utf8'),
  ) as { mode?: string };
  if (manifest.mode !== config.mode)
    throw new Error(
      'The built site mode differs from SITE_MODE. Rebuild before changing deployment mode.',
    );
}

const app = createApp({
  config,
  publicDir: path.join(projectRoot, 'dist/public'),
  development,
  developmentMiddleware,
  developmentPage,
});
const server = app.listen(config.port, config.host, () => {
  const address = server.address();
  if (address && typeof address === 'object')
    console.log(
      `Tenderabl ${config.mode}: http://${address.family === 'IPv6' ? `[${address.address}]` : address.address}:${address.port}`,
    );
});
server.on('error', (error: NodeJS.ErrnoException) => {
  console.error(
    error.code === 'EADDRINUSE'
      ? `Port ${config.port} is in use. Set PORT to a free local port and restart.`
      : 'Unable to start the preview server.',
  );
  process.exitCode = 1;
  void closeDevelopment?.();
});
for (const signal of ['SIGINT', 'SIGTERM'] as const) {
  process.once(signal, () => {
    server.close(() => {
      void app.locals.closeContact?.();
    });
    void closeDevelopment?.();
  });
}