FROM node:26-bookworm-slim

WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3000
ENV DB_PATH=/data/imoveis.db

COPY package*.json ./
RUN npm ci --omit=dev --ignore-scripts

COPY --chown=node:node . .
RUN mkdir -p /data && chown node:node /data

USER node
VOLUME ["/data"]
EXPOSE 3000

CMD ["node", "apps/backend/src/server.js"]
