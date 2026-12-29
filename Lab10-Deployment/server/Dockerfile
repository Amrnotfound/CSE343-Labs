# Base image: Linux (alpine) with Node.js already installed
ARG NODE_VERSION=22.21.0
FROM node:${NODE_VERSION}-alpine

# Production mode
ENV NODE_ENV=production

# Folder inside the container where the next commands run
WORKDIR /usr/src/app

# Copy the package files first, so npm ci runs again only when the dependencies change
COPY package.json package-lock.json ./
RUN npm ci --omit=dev

# Copy the rest of the code (.dockerignore lists what is left out)
COPY . .

# Run the app as a normal user, not as root
USER node

# The port the app listens on (information only, -p is what opens it)
EXPOSE 5000

# The command that starts the app
CMD ["node", "server.js"]
