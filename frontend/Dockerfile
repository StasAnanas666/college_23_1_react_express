#сборка
FROM node:24-alpine AS build
WORKDIR /app
COPY package*.json .
RUN npm i
COPY . .
#сборка билда приложения
RUN npm run build

#финальный образ
FROM nginx:alpine
#копируем билд в образ nginx
COPY --from=build /app/dist /usr/share/nginx/html
#копируем наш конфиг вместо стандартного
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80