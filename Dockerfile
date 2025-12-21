### Multi-stage build: Angular -> static files served by a Node process (managed by PM2)

FROM node:20-alpine AS build

WORKDIR /app

# Install dependencies first (better layer caching)
COPY package.json package-lock.json ./
RUN npm ci

# Copy sources and build
COPY . .
RUN npm run build


FROM node:20-alpine AS runtime

WORKDIR /app

# PM2 for process management + "serve" as simple static file server
RUN npm install -g pm2@latest serve@latest

# Angular application builder output
COPY --from=build /app/dist/pomodoro/browser/ ./public/

ENV PORT=3001
EXPOSE 3001

# Run static server under PM2 (single-page app routing via -s)
ENTRYPOINT ["sh", "-c", "pm2-runtime start $(command -v serve) --name pomodoro -- -s /app/public -l ${PORT}"]
