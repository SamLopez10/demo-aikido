# VULNERABILITY: Outdated base image (Container Scanning)
FROM node:14

WORKDIR /app

COPY package.json .
RUN npm install

COPY . .

# VULNERABILITY: Running as root (IaC / Best Practices)
EXPOSE 3000
CMD ["node", "index.js"]
