FROM node:20-alpine

# Instala curl para healthcheck
RUN apk add --no-cache curl

WORKDIR /app

# Copia archivos de dependencias
COPY package*.json ./

# Instala dependencias
RUN npm install

# Copia el resto del código
COPY . .

# Expone el puerto
EXPOSE 3001

# Variables de entorno
ENV PORT=3001
ENV NODE_ENV=development
ENV AMQP_URL=amqp://rabbitmq

# Ejecuta el backend con ts-node
CMD ["npm", "run", "dev"]