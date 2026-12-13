# 1. Usar una imagen ligera de Node.js
FROM node:20-alpine

# 2. Crear carpeta de trabajo dentro del contenedor
WORKDIR /app

# 3. Copiar los archivos de librerías e instalarlas
COPY package*.json ./
RUN npm install --omit=dev

# 4. Copiar todo el código de tu backend
COPY . .

# 5. Indicar el puerto que usa tu aplicación (cámbialo si en server.js usas otro)
EXPOSE 3000

# 6. Encender el servidor
CMD ["node", "src/server.js"]
