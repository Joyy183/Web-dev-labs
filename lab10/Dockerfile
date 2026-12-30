FROM node:22-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev --no-audit --no-fund
COPY app.js server.js ./
COPY models ./models
COPY public ./public
ENV NODE_ENV=production PORT=5000
USER node
EXPOSE 5000
CMD ["node","server.js"]
