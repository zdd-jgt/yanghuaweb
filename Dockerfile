# Build stage
FROM node:22-alpine AS base
RUN corepack enable && corepack prepare pnpm@10.32.0 --activate
WORKDIR /app

# Copy package files for dependency installation
COPY package.json pnpm-workspace.yaml pnpm-lock.yaml turbo.json tsconfig.json ./
COPY packages/env/package.json ./packages/env/
COPY packages/db/package.json ./packages/db/
COPY packages/auth/package.json ./packages/auth/
COPY packages/api/package.json ./packages/api/
COPY packages/ui/package.json ./packages/ui/
COPY packages/config/package.json ./packages/config/
COPY apps/server/package.json ./apps/server/
COPY apps/web/package.json ./apps/web/

# Install dependencies
RUN pnpm install --frozen-lockfile

# Copy full source
COPY packages/ ./packages/
COPY apps/ ./apps/

# Build all packages and apps
RUN pnpm turbo run build --filter=server --filter=web

# ── Server ──────────────────────────────────────────────
FROM base AS server

# Copy built server and runtime dependencies
COPY --from=base /app/apps/server/dist ./apps/server/dist
COPY --from=base /app/apps/server/package.json ./apps/server/
COPY --from=base /app/node_modules ./node_modules
COPY --from=base /app/packages ./packages

# Ensure workspace packages resolve
COPY --from=base /app/package.json /app/pnpm-workspace.yaml ./

ENV NODE_ENV=production
EXPOSE 3000

CMD ["node", "apps/server/dist/index.mjs"]

# ── Web ──────────────────────────────────────────────────
FROM base AS web

# React Router SSR needs the build output + react-router-serve
COPY --from=base /app/apps/web/build ./apps/web/build
COPY --from=base /app/apps/web/package.json ./apps/web/
COPY --from=base /app/node_modules ./node_modules
COPY --from=base /app/packages ./packages

COPY --from=base /app/package.json /app/pnpm-workspace.yaml ./

ENV NODE_ENV=production
ENV PORT=3001

CMD ["npx", "react-router-serve", "./apps/web/build/server/index.js"]
