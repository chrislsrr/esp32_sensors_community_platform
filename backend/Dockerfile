FROM node:18.6.0-alpine3.16 AS build
ARG NODE_ENV=production
ENV NODE_ENV=${NODE_ENV}
WORKDIR /usr/src/app
COPY $env_file *.json src/ ./
RUN npm install @nestjs/cli -g
RUN npm install --only=production
RUN npm run build production

FROM node:18.6.0-alpine3.16
WORKDIR app/
ARG NODE_ENV=production
ENV NODE_ENV=${NODE_ENV}
COPY --from=build /usr/src/app/node_modules/ ./app/node_modules/
COPY --from=build /usr/src/app/dist ./app/dist
CMD ["node", "app/dist/main"]
