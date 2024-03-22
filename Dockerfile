###################
# BUILD FOR LOCAL DEVELOPMENT
###################
# Use the official Node.js version 21 image based on Alpine Linux as the base image for the development stage
FROM node:21.7.1-alpine3.19 As development

# Set the working directory inside the container to /usr/src/reports_app
WORKDIR /usr/src/reports_app


# Copy package.json and package-lock.json files into the working directory, and set the ownership to the node user and group
COPY --chown=node:node  package*.json ./

RUN chown -R node:node /usr/src/reports_app

# Install dependencies using npm ci for a more deterministic and faster installation
RUN npm ci

# Copy the rest of the application code into the working directory, and set the ownership to the node user and group
COPY --chown=node:node  . .
# Expose port 3002 for the application to be accessible from outside the container
EXPOSE 3002
# Define the default command to start the application using npm run start:dev
CMD ["npm", "run", "start:watch"]

###################
# BUILD
###################
# Use the official Node.js version 21 image based on Alpine Linux as the base image for the build stage
FROM node:21.7.1-alpine3.19 As build

# Set the working directory inside the container to /usr/src/reports_app
WORKDIR /usr/src/reports_app

# Copy package.json and package-lock.json files into the working directory, and set the ownership to the node user and group
COPY --chown=node:node  package*.json ./

# Copy the node_modules directory from the development stage to the build stage, and set the ownership to the node user and group
COPY --chown=node:node  --from=development /usr/src/reports_app/node_modules ./node_modules

# Copy the rest of the application code into the working directory, and set the ownership to the node user and group
COPY --chown=node:node  . .

# Run the build command to create the production bundle
RUN npm run build

# Set the NODE_ENV environment variable to "production"
ARG NODE_ENV=production
ENV NODE_ENV=${NODE_ENV}

# Set the user for subsequent commands to node
USER node

###################
# PRODUCTION
###################
# Use the official Node.js version 21 image based on Alpine Linux as the base image for the production stage
FROM node:21.7.1-alpine3.19 As production

# Set the working directory inside the container to /usr/src/reports_app
WORKDIR /usr/src/reports_app

# Copy package.json and package-lock.json files into the working directory, and set the ownership to the node user and group
COPY --chown=node:node  package*.json ./

# Install only production dependencies using npm ci with the --omit=dev flag and clean the npm cache
RUN npm ci --omit=dev && npm cache clean --force

# Copy the dist directory from the build stage to the production stage, and set the ownership to the node user and group
COPY --chown=node:node  --from=build /usr/src/reports_app/dist ./dist

# Copy the node_modules directory from the build stage to the production stage, and set the ownership to the node user and group
COPY --chown=node:node  --from=build /usr/src/reports_app/node_modules ./node_modules

# Expose port 3002 for the application to be accessible from outside the container
EXPOSE 3002

# Define the default command to start the application using npm run start:prod
CMD ["npm", "run", "start:prod"]