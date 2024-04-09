###################
# BUILD FOR LOCAL DEVELOPMENT
###################
# Use the official Node.js version 21 image based on Alpine Linux as the base image for the development stage
FROM node:21.7.1-alpine3.19 As development

# Set the working directory inside the container to /usr/src/reports_app
WORKDIR /usr/src/reports_app

# Copy package.json and package-lock.json files into the working directory
COPY package*.json ./

# Install global dependencies for development
RUN npm install glob rimraf

# Install only development dependencies
RUN npm install

# Copy the entire application code into the working directory
COPY . .

# Run the build command to create the development bundle
RUN npm run build

# Set the user for subsequent commands to 'node'
USER node
###################
# BUILD FOR PRODUCTION
###################
# Use the official Node.js version 21 image based on Alpine Linux as the base image for the production stage
FROM node:21.7.1-alpine3.19 As production

# Set the NODE_ENV environment variable to "production"
ARG NODE_ENV=production
ENV NODE_ENV=${NODE_ENV}

# Set the working directory inside the container to /usr/src/reports_app
WORKDIR /usr/src/reports_app

# Copy package.json and package-lock.json files into the working directory
COPY package*.json ./

# Install only production dependencies using npm ci with the --omit=dev flag and clean the npm cache
RUN npm install --omit=dev

# Copy the production-ready code from the development stage to the production stage
COPY --from=development /usr/src/reports_app/dist ./dist

# Define the default command to start the application in production mode
CMD ["npm", "run", "start:prod"]
