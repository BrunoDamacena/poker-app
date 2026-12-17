FROM node:22-alpine AS base
WORKDIR /app
COPY package.json yarn.lock ./

# Compile with the development dependencies...
FROM base AS build
RUN yarn install --frozen-lockfile
COPY nest-cli.json tsconfig.json tsconfig.build.json ./
COPY src ./src
RUN yarn build

# ...and ship only the production ones.
FROM base
ENV NODE_ENV=production
RUN yarn install --frozen-lockfile --production && yarn cache clean
COPY --from=build /app/dist ./dist
USER node
EXPOSE 3000
CMD ["node", "dist/main"]
