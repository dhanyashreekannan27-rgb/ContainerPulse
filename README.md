
# ContainerPulse

A lightweight DevOps monitoring dashboard packaged
and deployed inside a single Docker container.

## Features

- Modern responsive monitoring dashboard
- Docker container deployment
- Environment variable configuration
- Application health-check endpoint
- Server uptime monitoring
- Non-root container execution

## Technologies

- Node.js
- HTML, CSS and JavaScript
- Docker

## Configuration

| Variable | Default | Description |
|---|---|---|
| PORT | 3000 | Server port |
| APP_NAME | ContainerPulse | Application name |
| APP_ENV | Production | Environment |

## Build and Run

### 1. Build the Docker image

```bash
docker build -t containerpulse .
```

### 2. Run the container

```bash
docker run -d --name containerpulse -p 3000:3000 -e APP_NAME=ContainerPulse -e APP_ENV=Production -e PORT=3000 containerpulse
```

Open http://localhost:3000

## Health Check

Visit http://localhost:3000/health

The endpoint returns the application status,
environment and uptime in JSON format.

## Stop the container

```bash
docker stop containerpulse
docker rm containerpulse
```

## Project Structure

```text
ContainerPulse/
├── public/
│   └── index.html
├── server.js
├── Dockerfile
├── .dockerignore
└── README.md
```
