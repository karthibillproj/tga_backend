###################
# BUILD FOR LOCAL DEVELOPMENT
###################

FROM node:21.6-alpine3.18

USER node

# Create app directory
WORKDIR /usr/src/app

# Copy application dependency manifests to the container image.
# A wildcard is used to ensure copying both package.json AND package-lock.json (when available).
# Copying this first prevents re-running npm install on every code change.
COPY --chown=node:node package*.json ./

RUN chown -R node:node /usr/src/app

# Bundle app source
COPY --chown=node:node . .

# Use the node user from the image (instead of the root user)


# Install app dependencies using the `npm ci` command instead of `npm install`
RUN npm ci
# In order to run `npm run build` we need access to the Nest CLI which is a dev dependency. In the previous development stage we ran `npm ci` which installed all dependencies, so we can copy over the node_modules directory from the development image
#COPY --chown=node:node /usr/src/app/node_modules ./node_modules

# Run the build command which creates the production bundle
RUN npm run build


#COPY --chown=node:node /usr/src/app/dist ./dist

EXPOSE 3002
# Start the server using the production build
CMD [ "node", "/usr/src/app/dist/src/main" ]

#ENTRYPOINT ["tail", "-f", "/dev/null"]
