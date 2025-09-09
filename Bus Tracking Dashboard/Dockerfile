# Multi-stage build for React app
FROM node:20-alpine AS builder

# Set working directory
WORKDIR /app

# Copy only package.json to avoid lockfile mismatch
COPY package.json ./

# Install deps (include dev for Vite build)
RUN npm install && npm cache clean --force
# Pin esbuild version to match package.json to avoid binary mismatch
RUN npm install esbuild@0.25.9 && npm cache clean --force

# Copy source code
COPY . .

# Ensure native deps like esbuild match the installed JS wrapper
RUN npm rebuild esbuild || true

# Build the application (Vite outputs to dist)
RUN npm run build

# Production stage
FROM nginx:alpine

# Copy built assets from builder stage (Vite dist)
COPY --from=builder /app/dist /usr/share/nginx/html

# Copy nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Expose port
EXPOSE 3000

# Start nginx
CMD ["nginx", "-g", "daemon off;"]
