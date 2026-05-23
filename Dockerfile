# Stage 1: Build
FROM node:18-alpine AS builder

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy source
COPY . .

# Build React app
RUN npm run build

# Stage 2: Serve
FROM node:18-alpine

WORKDIR /app

# Install serve to run the React build
RUN npm install -g serve

# Copy built app from builder stage
COPY --from=builder /app/build ./build

# Expose port
EXPOSE 3000

# Environment variables (override with -e or --env-file)
ENV REACT_APP_AZURE_OPENAI_ENDPOINT=""
ENV REACT_APP_AZURE_OPENAI_KEY=""
ENV REACT_APP_AZURE_DEPLOYMENT="gpt-4"
ENV REACT_APP_AZURE_TEXT_ANALYTICS_ENDPOINT=""
ENV REACT_APP_AZURE_TEXT_ANALYTICS_KEY=""
ENV REACT_APP_POWER_AUTOMATE_WEBHOOK=""

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD node -e "require('http').get('http://localhost:3000', (r) => {if (r.statusCode !== 200) throw new Error(r.statusCode)})"

# Start app
CMD ["serve", "-s", "build", "-l", "3000"]
