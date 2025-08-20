FROM node:18-alpine

WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm ci --only=production

# Copy application code
COPY . .

# Expose the service port
EXPOSE ${{ values.port }}

# Start the service
CMD ["node", "src/index.js"]