FROM node:20-bookworm-slim

WORKDIR /app

COPY tsconfig.base.json tsconfig.base.json

RUN apt-get update -y \
  && apt-get install -y --no-install-recommends openssl ca-certificates \
  && rm -rf /var/lib/apt/lists/*

COPY package.json package-lock.json ./
COPY apps/backend/package.json apps/backend/package.json
COPY apps/frontend/package.json apps/frontend/package.json

RUN npm ci

COPY apps/backend apps/backend

EXPOSE 3000

CMD ["sh", "-lc", "npm --workspace apps/backend run db:generate && npm --workspace apps/backend run db:migrate:deploy && npm --workspace apps/backend run dev"]

