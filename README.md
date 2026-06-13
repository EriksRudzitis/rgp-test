## Code quality

### Frontend

```bash
docker exec test-frontend npx eslint . # lint
docker exec test-frontend npx prettier --write "app/**/*.{ts,tsx}"  # format
```

### Backend

```bash
docker exec test-backend ./vendor/bin/pint # format
docker exec test-backend ./vendor/bin/phpstan analyse  # static analysis
```

## Setup

### 1. Configure the backend

```bash
cp api/.env.example api/.env
```

Open `api/.env` and set your OMDB API key

```env
OMDB_API_KEY=your_key_here
```

### 2. Start the services

```bash
docker-compose up -d
```

Package instalation and migrations is automatic in start-container

The app is now running:

| Service  | URL                   |
|----------|-----------------------|
| Frontend | http://localhost:3000 |
| API      | http://localhost:8080 |

## Running tests

```bash
docker exec test-backend php artisan test
```
