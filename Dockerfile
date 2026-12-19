# syntax=docker/dockerfile:1.7

# ---------- deps: cached unless package files change ----------
FROM node:22-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
COPY .flowbite-react ./.flowbite-react
RUN --mount=type=cache,target=/root/.npm \
    npm ci --prefer-offline --no-audit --no-fund

# ---------- build ----------
FROM node:22-alpine AS build
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
# Vite bakes VITE_* values into the bundle at build time. Precedence:
#   1. Dokploy "Build-time Arguments" (Docker build args) below
#   2. a .env file in the build context (Dokploy may write one from Environment)
#   3. the production API, so the build never ships localhost
ARG VITE_API_URL
ARG VITE_PUBLIC_POSTHOG_KEY
ARG VITE_PUBLIC_POSTHOG_HOST
# build:fast skips the tsc type-check; run `npm run build` in CI for full checks
RUN if [ -z "$VITE_API_URL" ] && ! grep -qs '^VITE_API_URL=.' .env .env.production; then \
      export VITE_API_URL=https://api.homepoint.co.in; \
    fi; \
    echo "Building with VITE_API_URL=${VITE_API_URL:-<from .env>}"; \
    npm run build:fast

# ---------- runtime ----------
FROM nginx:1.27-alpine AS runtime
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
