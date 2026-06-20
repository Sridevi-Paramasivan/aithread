FROM node:20-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install packages
RUN npm ci --legacy-peer-deps

# Copy configuration files
COPY tsconfig*.json ./
COPY vite.config.ts ./
COPY tailwind.config.js ./
COPY postcss.config.js ./
COPY index.html ./

# Copy source folder
COPY src ./src

EXPOSE 3000

# Start Vite server
CMD ["npm", "run", "dev"]
