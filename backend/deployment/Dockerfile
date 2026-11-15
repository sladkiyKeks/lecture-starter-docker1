FROM node:22-alpine

WORKDIR /app

# Залежності встановлюються окремо для кешування шару.
COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build && npm prune --omit=dev && npm cache clean --force

ENV NODE_ENV=production
EXPOSE 4001
CMD ["npm", "run", "serve"]
