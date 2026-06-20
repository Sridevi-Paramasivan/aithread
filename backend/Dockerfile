FROM node:20-alpine

# Install openssl for Prisma
RUN apk add --no-cache openssl ca-certificates

WORKDIR /app

# Copy package files
COPY package*.json ./
COPY tsconfig.json ./

# Install dependencies
RUN npm ci

# Copy Prisma schema first so client can be generated
COPY prisma ./prisma/

# Generate Prisma client
RUN npx prisma generate

# Copy source code
COPY src ./src

# Expose port
EXPOSE 5000

# Start dev server
CMD ["npm", "run", "dev"]
