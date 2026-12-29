# Stage 1: build the React app with Node. The result is plain files in dist/
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
# Railway passes VITE_API_URL here. It must be set before the build.
ARG VITE_API_URL
RUN npm run build

# Stage 2: serve dist/ with the Caddy web server
FROM caddy:2-alpine
COPY --from=build /app/dist /srv
# Railway sets PORT
CMD ["sh", "-c", "caddy file-server --root /srv --listen :${PORT:-80}"]
