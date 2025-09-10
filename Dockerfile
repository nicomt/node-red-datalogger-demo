# Multi-stage build (lightweight) for Node-RED data logger
FROM nodered/node-red:4.1.0-22-minimal
ENV NODE_ENV production


RUN --mount=type=bind,source=package.json,target=package.json \
    --mount=type=bind,source=package-lock.json,target=package-lock.json \
    --mount=type=cache,target=/root/.npm \
    npm ci --omit=dev

COPY . .

EXPOSE 1880