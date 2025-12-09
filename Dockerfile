# Dockerfile for nda-did-driver

# ARG NODE_VERSION=16.16.0
ARG NODE_VERSION=22
FROM node:${NODE_VERSION}-alpine AS base

RUN apk update && apk upgrade --no-cache busybox busybox-binsh ssl_client \
    && npm install -g glob@11.1.0 \
    && rm -rf /usr/local/lib/node_modules/npm/node_modules/glob \
    && cp -r /usr/local/lib/node_modules/glob /usr/local/lib/node_modules/npm/node_modules/glob \
    && rm -rf /usr/local/lib/node_modules/glob \
    && npm cache clean --force

WORKDIR /usr/src/app
COPY package.json ./
RUN npm install
COPY . .

EXPOSE 8080

CMD [ "node", "index.js" ]
