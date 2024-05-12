###################
# BASE NODE IMAGE
###################
# Define the base image with Node installed
FROM node:21.7.1-alpine3.19 As base

# Set the working directory in the Docker image
WORKDIR /usr/src/app

# Copy package.json and package-lock.json to the working directory
COPY --chown=node:node package*.json ./

###################
# DEVELOPMENT BUILD
###################
# Use the base image and tag this image 'development'
FROM base As development

# Install all dependencies, including 'devDependencies'
RUN npm ci

###################
# BUILD
###################
# Use the base image and tag this image 'build'
FROM development As build

# Copy the entire application code into the working directory, ensuring ownership by the node user and group
# This copy required to build TS file because it requires tsconfig files
COPY --chown=node:node . .

# Run the 'build' script defined in package.json
RUN npm run build

# Install only the dependencies needed for production and clear the npm cache to reduce the image size
RUN npm ci --omit=dev && npm cache clean --force

###################
# PRODUCTION
###################
# Use the base image and tag this image 'production'
FROM base As production

# Copy the compiled application from the 'dist' directory in the 'build' image
COPY --from=build /usr/src/app/dist ./dist

# Copy 'node_modules' directory from 'build' image
COPY --from=build /usr/src/app/node_modules ./node_modules

# Define the command to start the application
CMD ["npm", "run", "start:prod"]