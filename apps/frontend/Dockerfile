FROM node:20-bookworm-slim

WORKDIR /app

COPY tsconfig.base.json tsconfig.base.json

COPY package.json package-lock.json ./
COPY apps/backend/package.json apps/backend/package.json
COPY apps/frontend/package.json apps/frontend/package.json

RUN npm ci

COPY apps/frontend apps/frontend

EXPOSE 5173

CMD ["npm", "--workspace", "apps/frontend", "run", "dev"]

