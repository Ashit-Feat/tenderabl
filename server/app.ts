import express, { type ErrorRequestHandler, type RequestHandler } from 'express';
import compression from 'compression';
import path from 'node:path';
import type { RuntimeConfig } from './config';
import { createContactHandler, type ContactDependencies } from './contact';
import { createContactStore } from './contact-store';
import { NOINDEX_ROBOTS } from '../shared/seo';

type AppOptions = {
  config: RuntimeConfig;
  publicDir: string;
  development?: boolean;
  developmentMiddleware?: RequestHandler;
  developmentPage?: RequestHandler;
  contactDependencies?: ContactDependencies;
};

export function createApp(options: AppOptions) {
  const { config, publicDir, development = false } = options;

  const localDeliveryConfig = {
    ...config.delivery,
    enabled: true,
    origin: process.env.CONTACT_ALLOWED_ORIGIN,
  };

  const runtimeConfig: RuntimeConfig = {
    ...config,
    delivery: localDeliveryConfig,
  };

  const app = express();

  app.use(compression());

  const contactStore = options.contactDependencies?.store || createContactStore();

  app.locals.closeContact = () => contactStore?.close?.();

  app.disable('x-powered-by');

  app.set('trust proxy', runtimeConfig.proxyHops);

  app.use((_req, res, next) => {
    res.set({
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
      'X-Frame-Options': 'DENY',
      'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
      ...(runtimeConfig.mode === 'preview' ? { 'X-Robots-Tag': NOINDEX_ROBOTS } : {}),
    });

    if (!development) {
      res.set(
        'Content-Security-Policy',
        "default-src 'self'; " +
          "script-src 'self'; " +
          "style-src 'self' 'unsafe-inline'; " +
          "img-src 'self' data:; " +
          "font-src 'self'; " +
          "connect-src 'self'; " +
          "form-action 'self'; " +
          "base-uri 'self'; " +
          "frame-ancestors 'none'",
      );
    }

    next();
  });

  app.use('/api', (_req, res, next) => {
    res.set({
      'Cache-Control': 'no-store',
      'X-Robots-Tag': NOINDEX_ROBOTS,
    });

    next();
  });

  app.get('/api/contact-config', (_req, res) => {
    res.json(runtimeConfig.publicContact);
  });

  app.get('/health', (_req, res) => res.set('X-Robots-Tag', NOINDEX_ROBOTS).json({ status: 'ok' }));

  app.post(
    '/api/contact',
    (req, res, next) => {
      if (!runtimeConfig.delivery.enabled) {
        res.status(503).json({
          status: 'unavailable',
          enabled: false,
          error: 'Walkthrough requests are not enabled in this preview.',
        });
        return;
      }
      const requestOrigin = req.get('origin');
      const expectedOrigin = process.env.CONTACT_ALLOWED_ORIGIN;

      const secFetchSite = req.get('sec-fetch-site');
      if (requestOrigin !== expectedOrigin || secFetchSite === 'cross-site') {
        res.status(403).json({
          status: 'rejected',
          error: 'This request could not be verified. Reload the website and try again.',
        });
        return;
      }
      const isJson = req.is('application/json');
      if (!isJson) {
        res.status(415).json({
          status: 'invalid',
          error: 'Use the website form to send a request.',
        });
        return;
      }
      next();
    },
    express.json({
      limit: '12kb',
      strict: true,
    }),
    (req, _res, next) => {
      next();
    },
    createContactHandler(runtimeConfig, {
      ...options.contactDependencies,
      store: contactStore,
    }),
  );

  app.use('/api', (_req, res) =>
    res.status(404).json({
      error: 'Endpoint not found.',
    }),
  );

  app.use((req, res, next) => {
    let decoded = req.path;
    try {
      for (let n = 0; n < 3; n++) {
        const value = decodeURIComponent(decoded);
        if (value === decoded) {
          break;
        }
        decoded = value;
      }
    } catch {
      res.status(400).send('Invalid request path.');
      return;
    }
    decoded = decoded.replaceAll('\\', '/');
    if (
      /(?:^|\/)\.(?:env(?:[./]|$)|git(?:[./]|$))|\.md(?:$|\/)|(?:^|\/)(?:server|scripts|tests|event|docs)(?:\/|$)|(?:^|\/)(?:release\.ts|package(?:-lock)?\.json|pnpm-lock\.yaml|tsconfig\.json|vite\.config\.ts)$/i.test(
        decoded,
      ) ||
      (!development && /(?:^|\/)\.[^/]+/.test(decoded))
    ) {
      res.set('X-Robots-Tag', NOINDEX_ROBOTS).status(404).send('Not found');
      return;
    }
    next();
  });

  if (development && options.developmentMiddleware && options.developmentPage) {
    app.use(options.developmentMiddleware);
    app.use(options.developmentPage);
  } else {
    app.get(
      /^\/(platform|workspaces|ai-and-control|public-sector|integrations|get-started|privacy|terms)(?:\/+|\.html)$/,
      (req, res) => {
        const query = req.originalUrl.includes('?')
          ? req.originalUrl.slice(req.originalUrl.indexOf('?'))
          : '';
        res.redirect(301, `/${req.params[0]}${query}`);
      },
    );
    app.get('/index.html', (req, res) => {
      const query = req.originalUrl.includes('?')
        ? req.originalUrl.slice(req.originalUrl.indexOf('?'))
        : '';
      res.redirect(301, `/${query}`);
    });
    app.get(['/404', '/404.html'], (_req, res) =>
      res
        .set('X-Robots-Tag', NOINDEX_ROBOTS)
        .status(404)
        .sendFile(path.join(publicDir, '404.html')),
    );
    app.use(
      '/assets',
      express.static(path.join(publicDir, 'assets'), {
        maxAge: '1y',
        immutable: true,
        dotfiles: 'deny',
      }),
    );
    app.use(
      express.static(publicDir, {
        dotfiles: 'deny',
        extensions: ['html'],
        redirect: false,
        maxAge: 0,
      }),
    );
    app.use((_req, res) =>
      res
        .set('X-Robots-Tag', NOINDEX_ROBOTS)
        .status(404)
        .sendFile(path.join(publicDir, '404.html')),
    );
  }

  const errors: ErrorRequestHandler = (error, _req, res, _next) => {
    if (res.headersSent) {
      return;
    }
    if (error?.type === 'entity.too.large') {
      res.status(413).json({
        status: 'invalid',
        error: 'The request is too large. Shorten your message and try again.',
      });
      return;
    }
    if (error instanceof SyntaxError) {
      res.status(400).json({
        status: 'invalid',
        error: 'The request could not be read. Reload the page and try again.',
      });
      return;
    }
    res.status(500).json({
      status: 'unavailable',
      error: 'Unable to process this request.',
    });
  };

  app.use(errors);

  return app;
}
