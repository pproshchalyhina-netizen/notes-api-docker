# ---- BUILD STAGE ----
FROM node:18-alpine AS builder

WORKDIR /app
COPY app/package*.json ./
RUN npm install --only=production
COPY app .

# ---- PRODUCTION STAGE ----
FROM node:18-alpine

WORKDIR /app

RUN addgroup -S appgroup && adduser -S appuser -G appgroup

COPY --from=builder /app .

USER appuser

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=5s   CMD wget -qO- http://localhost:3000/health || exit 1

CMD ["node", "server.js"]
