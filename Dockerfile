# ---- Build Stage ----
FROM node:20-alpine AS builder

WORKDIR /app

# Copy package files and install production dependencies only
COPY backend/package.json ./backend/
RUN cd backend && npm install --omit=dev

# ---- Runtime Stage ----
FROM node:20-alpine

WORKDIR /app

# Copy backend source and installed modules
COPY --from=builder /app/backend/node_modules ./backend/node_modules
COPY backend/ ./backend/

# Copy frontend static files
COPY frontend/ ./frontend/

# Expose application port
EXPOSE 3000

# Environment variable defaults (override at runtime)
ENV PORT=3000 \
    NODE_ENV=production

# Start the server
CMD ["node", "backend/server.js"]
