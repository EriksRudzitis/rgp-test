FROM php:8.5-fpm-bookworm

ARG COMPOSER_VERSION=2.9.5

WORKDIR /srv/www

RUN apt-get update && apt-get install -y curl nginx \
    libonig-dev libxml2-dev libzip-dev zip \
    unzip nano procps wget supervisor \
    libcurl4-openssl-dev pkg-config libpq-dev dos2unix

RUN pear config-set php_ini "$PHP_INI_DIR"

RUN pecl install xdebug && \
    docker-php-ext-enable xdebug

RUN docker-php-ext-install bcmath intl curl pdo pdo_pgsql pcntl
RUN docker-php-ext-enable pdo_pgsql pcntl

# Install composer
RUN curl -sS https://getcomposer.org/installer | php -- --install-dir=/usr/local/bin --version=${COMPOSER_VERSION} --filename=composer

COPY ./api/docker/nginx/conf.d/vhost.conf /etc/nginx/conf.d/vhost.conf
RUN rm /etc/nginx/sites-available/default /etc/nginx/sites-enabled/default

COPY ./api/docker/start-container /usr/local/bin/start-container
RUN dos2unix /usr/local/bin/start-container
COPY ./api/docker/supervisord.conf /etc/supervisor/conf.d/supervisord.conf
COPY ./api/docker/php/custom.ini /usr/local/etc/php/conf.d/custom.ini
COPY ./api/docker/php/xdebug.ini /usr/local/etc/php/conf.d/docker-php-ext-xdebug.ini

RUN chmod +x /usr/local/bin/start-container

EXPOSE 8080

ENTRYPOINT ["start-container"]
