FROM node:20-alpine

WORKDIR /app

# Copy package files first so Docker caches npm install when only code changes
COPY package*.json ./
RUN npm ci --omit=dev

COPY . .

EXPOSE 5000
CMD ["node", "server.js"]