FROM node:22-alpine

RUN apk add --no-cache python3 make g++

WORKDIR /usr/src/app

COPY package*.josn ./

RUN npm ci --only=production --omit=dev && npm cache clean --force

COPY . .

RUN addgroup -g 1001 -S nodejs && \
    adduser -S nodejs -u 1001 && \
    chown -R nodejs:nodejs /usr/src/app

USER nodejs

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=3s --start-period=10s --retries=3 \
  CMD node -e "require('http').request({host: 'localhost', port: 3000, path: '/health', timeout: 2000}, (r) => {process.exit(r.statusCode === 200 ? 0 : 1)}).on('error', () => process.exit(1)).end()"

CMD ["node", "app.js"]