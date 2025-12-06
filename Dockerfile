From node:25-alpine3.21 AS base

WORKDIR /app

COPY package*.json package-lock*.json ./

RUN npm ci

COPY . .
EXPOSE 3002

CMD ["node", "index.js"]


