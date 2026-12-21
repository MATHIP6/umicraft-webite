# --- Build: Astro static site ---
FROM node:22-alpine AS build
WORKDIR /app
RUN corepack enable
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile
COPY . .
# Base path of the site, e.g. /umicraft/ when served under a sub-path.
ARG SITE_BASE=/
ENV SITE_BASE=$SITE_BASE
RUN pnpm build

# --- Runtime: nginx, non-root, port 8080 ---
FROM nginxinc/nginx-unprivileged:1.27-alpine
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s --retries=3 \
  CMD wget -qO- http://127.0.0.1:8080/ >/dev/null || exit 1
LABEL org.opencontainers.image.title="umicraft-website" \
      org.opencontainers.image.source="https://github.com/MATHIP6/umicraft"
