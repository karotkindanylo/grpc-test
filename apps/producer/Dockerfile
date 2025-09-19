FROM node:20-alpine

RUN apk add --no-cache netcat-openbsd

WORKDIR /app

COPY package*.json ./
COPY tsconfig*.json ./
COPY nest-cli.json ./

COPY proto/ ./proto/

COPY apps/producer/ ./apps/producer/

RUN npm ci

RUN npm run build:producer

EXPOSE 50051

CMD ["node", "dist/apps/producer/src/main"]