###################
# BUILD FOR LOCAL DEVELOPMENT
###################
FROM node:21.7.1-alpine3.19 As development

# Set working directory for development stage
WORKDIR /usr/src/app

# Copy package.json and package-lock.json files into the working directory, ensuring ownership by the node user and group
COPY --chown=node:node package*.json ./

# Install dependencies using npm ci for a clean install
RUN npm ci

# Copy the entire application code into the working directory, ensuring ownership by the node user and group
COPY --chown=node:node . .

# Set the user for subsequent commands to 'node'
USER node

###################
# BUILD
###################
FROM node:21.7.1-alpine3.19 As build

# Set working directory for build stage
WORKDIR /usr/src/app

# Copy package.json and package-lock.json files into the working directory, ensuring ownership by the node user and group
COPY --chown=node:node package*.json ./

# Copy over the node_modules directory from the development image to access Nest CLI for running 'npm run build'
COPY --chown=node:node --from=development /usr/src/app/node_modules ./node_modules

# Copy the entire application code into the working directory, ensuring ownership by the node user and group
COPY --chown=node:node . .

# Run the build command which creates the production bundle
RUN npm run build

# Set NODE_ENV environment variable to 'production'
ARG NODE_ENV=production
ENV NODE_ENV=${NODE_ENV}

# Running 'npm ci --omit=dev' ensures that only production dependencies are installed, optimizing the node_modules directory
RUN npm ci --omit=dev && npm cache clean --force

# Set the user for subsequent commands to 'node'
USER node

###################
# PRODUCTION
###################
FROM node:21.7.1-alpine3.19 As production

# Set working directory for production stage
WORKDIR /usr/src/app

# Copy package.json and package-lock.json files into the working directory, and set the ownership to the node user and group
COPY --chown=node:node  package*.json ./


# Copy the production-ready build files from the build stage
COPY --chown=node:node --from=build /usr/src/app/dist ./dist

# Copy over the optimized node_modules directory from the build stage
COPY --chown=node:node --from=build /usr/src/app/node_modules ./node_modules

# Define the default command to start the application in production mode
CMD ["npm", "run", "start:prod"]
