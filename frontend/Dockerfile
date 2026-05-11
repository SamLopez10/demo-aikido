# Use a lightweight node image
FROM node:16-alpine

WORKDIR /app

# Copy package.json and install dependencies
COPY package.json .
RUN npm install

# Copy the rest of the application
COPY . .

# Build the app (assuming a simple build process or serving dev)
# For this demo, we'll just run it in development mode
EXPOSE 80
CMD ["npm", "start"]
