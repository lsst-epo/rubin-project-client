FROM node:26.12.1-alpine AS builder
WORKDIR /app
COPY --exclude=.env . /app
RUN apk add --no-cache libc6-compat git fontconfig

RUN corepack enable
RUN yarn install --immutable

ARG NEXT_PUBLIC_API_URL=http://localhost:8080/api
ARG NEXT_PUBLIC_BASE_URL=http://localhost:3000

RUN npx update-browserslist-db@latest && yarn static:build

FROM builder AS runner
WORKDIR /app

RUN apk add --no-cache fontconfig
RUN addgroup -g 1001 -S nodejs
RUN adduser -S nextjs -u 1001

RUN chown -R nextjs:nodejs /app

USER nextjs

EXPOSE 8080

CMD ["yarn", "start"]
