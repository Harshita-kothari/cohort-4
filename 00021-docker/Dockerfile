# Base image
FROM node:22

# Create an app folder in the container and set it as the current folder.
WORKDIR /app 

# Copy the current build context into the app folder.
COPY . .

# Run the app when the container starts.
CMD ["npm","run","start"]

