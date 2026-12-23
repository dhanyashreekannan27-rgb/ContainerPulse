# ContainerPulse – Docker Monitoring & Delivery Pipeline

ContainerPulse is a lightweight Docker-based monitoring dashboard with an automated CI/CD delivery pipeline, staged deployments, health checks, structured logging, and rollback support.

## Features

- Modern responsive monitoring dashboard
- Docker container deployment
- Staging and Production environments
- Production promotion with manual approval
- Automated Docker image build and publishing through GitHub Actions
- Application health-check endpoint
- Structured JSON application logs
- Server uptime monitoring
- Deployment health verification
- Previous-version rollback support
- Non-root container execution

## Technologies

- Node.js
- HTML, CSS and JavaScript
- Docker
- GitHub Actions
- GitHub Container Registry (GHCR)
- PowerShell

## Configuration

| Variable | Default | Description |
|---|---|---|
| PORT | 3000 | Server port |
| APP_NAME | ContainerPulse | Application name |
| APP_ENV | Production | Deployment environment |

## Local Build and Run

### 1. Build Docker image

```bash
docker build -t containerpulse:latest .
```

### 2. Run container

```bash
docker run -d --name containerpulse --restart unless-stopped -p 3000:3000 -e APP_NAME=ContainerPulse -e APP_ENV=Production -e PORT=3000 containerpulse:latest
```

Open http://localhost:3000

## Health Checks

Health endpoint:

`http://localhost:3000/health`

Returns JSON information containing:

- Application health status
- Application name
- Deployment environment
- Server uptime

The deployment pipeline checks the health endpoint after deployment and fails if the application is unhealthy.

## CI/CD Delivery Pipeline

The GitHub Actions workflow uses three stages:

1. **Build:** Builds and publishes a Docker image to GHCR.
2. **Staging:** Deploys the exact published image to port 3001 and verifies application health.
3. **Production:** Promotes the same image to port 3000 after staging succeeds and the configured production environment approval is granted.

The pipeline uses the image digest to ensure the same image is promoted between environments.

## Observability

ContainerPulse provides basic application observability through structured JSON logs and health monitoring.

### Structured Logging

Each log entry includes:

- Timestamp
- Log level
- Event name
- Application name
- Environment
- Request method and path
- HTTP status code
- Request duration

Example events include `server_started` and `http_request`.

### Health Monitoring

The `/health` endpoint provides a real-time application health signal. GitHub Actions uses this endpoint to validate staging and production deployments.

### Container Logs

View application logs using:

```bash
docker logs --tail 20 containerpulse
```

## Rollback

The manual GitHub Actions rollback workflow restores the previously deployed GHCR image.

It pulls the previous image, recreates the production container, and verifies its health before reporting success.

## Project Structure

```text
ContainerPulse/
├── .github/
│   └── workflows/
│       ├── ci.yml
│       ├── deploy.yml
│       └── rollback.yml
├── public/
│   └── index.html
├── test/
├── server.js
├── Dockerfile
├── package.json
├── eslint.config.mjs
├── .dockerignore
├── .gitignore
└── README.md
```

## Run Tests

```bash
npm test
npm run lint
```

## Stop the Container

```bash
docker stop containerpulse
docker rm containerpulse
```

## Author

Dhanyashree Kannan