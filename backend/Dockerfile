FROM node:20-alpine

# Instala curl para healthchecks
RUN apk add --no-cache curl

WORKDIR /app

# Copia los archivos de dependencias
COPY package*.json ./

# Instala dependencias
RUN npm install

# Copia el resto del código fuente
COPY . .

# Expone el puerto del backend
EXPOSE 3001

# Variables de entorno
ENV PORT=3001
ENV NODE_ENV=development
ENV RABBITMQ_URL=amqp://user:password@infra-ti-rabbitmq:5672

# Comando de arranque
CMD ["npm", "run", "dev"]

