# syntax=docker/dockerfile:1

# -------------------------------------------------------------
# Stage 1: Base Dependencies
# -------------------------------------------------------------
FROM node:20-alpine AS deps
WORKDIR /app

RUN apk add --no-cache libc6-compat

COPY package.json package-lock.json* bun.lock* ./
RUN npm install

# -------------------------------------------------------------
# Stage 2: Builder
# -------------------------------------------------------------
FROM node:20-alpine AS builder
WORKDIR /app

COPY --from=deps /app/node_modules ./node_modules
COPY . .

ENV NODE_ENV=production
RUN npm run build

# Prune devDependencies to keep production container lean
RUN npm prune --omit=dev

# -------------------------------------------------------------
# Stage 3: Minimal Production Runner (< 150MB Target)
# -------------------------------------------------------------
FROM node:20-alpine AS runner
WORKDIR /app

# Install curl for container healthcheck & tzdata for Jakarta Timezone
RUN apk add --no-cache curl tzdata && \
    cp /usr/share/zoneinfo/Asia/Jakarta /etc/localtime && \
    echo "Asia/Jakarta" > /etc/timezone

ENV NODE_ENV=production
ENV PORT=3000
ENV HOST=0.0.0.0

# Create non-root user for container security hardening
RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 sveltekit

# Copy build artifacts & runtime dependencies
COPY --from=builder --chown=sveltekit:nodejs /app/package.json ./package.json
COPY --from=builder --chown=sveltekit:nodejs /app/node_modules ./node_modules
COPY --from=builder --chown=sveltekit:nodejs /app/build ./build
COPY --from=builder --chown=sveltekit:nodejs /app/drizzle ./drizzle
COPY --from=builder --chown=sveltekit:nodejs /app/scripts ./scripts

USER sveltekit

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=15s --retries=3 \
  CMD curl -f http://localhost:3000/ || exit 1

CMD ["node", "build/index.js"]
