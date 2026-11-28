
# Use the official Node.js 24 LTS image
FROM node:24-bookworm-slim

# Set the working directory inside the container
WORKDIR /app

# Copy dependency files first
COPY package*.json ./

# Install production dependencies only
RUN npm ci --omit=dev

# Copy application source code
COPY --chown=node:node src ./src

# Run the application as a non-root user
USER node

# Document the application port
EXPOSE 3000

# Start the FormFlow backend
CMD ["npm", "start"]
