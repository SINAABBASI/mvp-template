FROM node:20-slim
WORKDIR /app
# If you add dependencies, uncomment these two lines:
# COPY package*.json ./
# RUN npm install --omit=dev
COPY . .
EXPOSE 3000
CMD ["node", "server.js"]
