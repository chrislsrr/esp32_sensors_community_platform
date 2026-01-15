FROM nginx:alpine

WORKDIR /etc/nginx/conf.d

COPY  default.conf default.conf


# Trouver un moyen de changer d'utilisateur

WORKDIR /usr/share/nginx/html
EXPOSE 80
COPY ./dist .
