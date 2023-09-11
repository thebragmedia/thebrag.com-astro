FROM node:lts-alpine as runtime
WORKDIR /app

COPY . .

RUN npm install && \
    npm rebuild --arch=x64 --platform=linux --libc=musl sharp && \
    npm run build

ENV HOST=0.0.0.0
ENV PORT=4321
EXPOSE 4321
CMD node ./dist/server/entry.mjs