FROM node:22-bookworm-slim AS base
WORKDIR /app
RUN corepack enable && corepack prepare pnpm@10.4.1 --activate

FROM base AS build
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile
COPY tsconfig.json vite.config.ts ./
COPY client ./client
COPY shared ./shared
COPY server ./server
COPY scripts ./scripts
# Only the non-secret mode is needed to build the static pages.
ARG SITE_MODE=preview
RUN SITE_MODE=$SITE_MODE pnpm build

FROM base AS runtime-dependencies
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --prod --frozen-lockfile

FROM node:22-bookworm-slim AS runtime
WORKDIR /app
ENV NODE_ENV=production
ENV HOST=0.0.0.0
COPY --from=runtime-dependencies /app/node_modules ./node_modules
COPY --from=runtime-dependencies /app/package.json ./package.json
COPY --from=build /app/dist/index.js ./dist/index.js
COPY --from=build /app/dist/release.json ./dist/release.json
COPY --from=build /app/dist/public ./dist/public
USER node
CMD ["node", "dist/index.js"]
