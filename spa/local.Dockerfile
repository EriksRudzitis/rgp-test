FROM node:24.16.0-bookworm AS build

RUN apt-get update && \
    apt-get -y install supervisor dos2unix

WORKDIR /app

COPY ./spa/docker/development/start-container /usr/local/bin/start-container
RUN dos2unix /usr/local/bin/start-container
COPY ./spa/docker/development/supervisord.conf /etc/supervisor/conf.d/supervisord.conf
RUN chmod +x /usr/local/bin/start-container

EXPOSE 3000

ENTRYPOINT ["start-container"]
