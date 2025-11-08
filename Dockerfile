# Imagen base con Node
FROM node:18

# Crear directorio de trabajo
WORKDIR /app

# Copiar dependencias
COPY package*.json ./
RUN npm install

# Copiar el resto del proyecto
COPY . .

# Exponer el puerto de desarrollo
EXPOSE 4200

# Comando para levantar Angular en modo desarrollo
CMD ["npm", "run", "start"]