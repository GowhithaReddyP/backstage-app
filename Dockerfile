# Stage 1 - Create yarn install skeleton layer
FROM node:18-bullseye-slim AS packages

WORKDIR /app
COPY package.json yarn.lock ./
COPY packages packages

# Comment this out if you don't have any internal plugins
COPY plugins plugins

RUN find packages -type f -not -path "*/node_modules/*" -not -path "*/dist/*" -not -path "*/dist-types/*" | sort > /app/packages.txt
RUN find plugins -type f -not -path "*/node_modules/*" -not -path "*/dist/*" -not -path "*/dist-types/*" | sort > /app/plugins.txt

# Stage 2 - Install dependencies and build packages
FROM node:18-bullseye-slim AS build

WORKDIR /app
COPY --from=packages /app/package.json /app/yarn.lock ./
COPY --from=packages /app/packages.txt /app/plugins.txt ./

RUN apt-get update && apt-get install -y --no-install-recommends python3 build-essential && rm -rf /var/lib/apt/lists/*

COPY --from=packages /app/packages packages
COPY --from=packages /app/plugins plugins

RUN yarn install --frozen-lockfile --network-timeout 600000

COPY . .

RUN yarn tsc
RUN yarn --cwd packages/backend build

# Stage 3 - Build the actual backend image and install production dependencies
FROM node:18-bullseye-slim

WORKDIR /app

# Copy the compiled packages from the build stage
COPY --from=build /app/packages/backend/dist/bundle.tar.gz app-backend.tar.gz
RUN tar xzf app-backend.tar.gz && rm app-backend.tar.gz

# Copy any other files that we need at runtime
COPY app-config.yaml app-config.production.yaml ./

# Install production dependencies
RUN yarn install --frozen-lockfile --production --network-timeout 600000

# Create a non-root user to run the app
RUN groupadd -r backstage && useradd -r -g backstage backstage
RUN chown -R backstage:backstage /app
USER backstage

CMD ["node", "packages/backend", "--config", "app-config.yaml", "--config", "app-config.production.yaml"]