FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
COPY tsconfig*.json ./
COPY nest-cli.json ./

COPY proto/ ./proto/

COPY apps/consumer/ ./apps/consumer/

RUN npm ci

RUN npm run build:consumer

CMD ["node", "dist/apps/consumer/src/main"]