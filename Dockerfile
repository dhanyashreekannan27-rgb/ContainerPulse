
FROM node:24-alpine

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000
ENV APP_NAME=ContainerPulse
ENV APP_ENV=Production

COPY --chown=node:node server.js ./server.js
COPY --chown=node:node public ./public

USER node

EXPOSE 3000

CMD ["node", "server.js"]
