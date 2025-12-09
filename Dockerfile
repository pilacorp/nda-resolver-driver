# Dockerfile for nda-did-driver

ARG NODE_VERSION=16.16.0
FROM node:${NODE_VERSION}-slim as base

WORKDIR /usr/src/app
COPY package.json ./
RUN npm install
COPY . .

EXPOSE 8080

CMD [ "node", "index.js" ]
