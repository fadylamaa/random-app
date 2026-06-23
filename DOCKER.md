# Docker Instructions

## Overview

A minimal Node.js HTTP server running on port `3000`.

- **Default route (`/`):** Returns HTTP 403 with body `Hello World!`
- **Health check (`/healthcheck`):** Returns HTTP 201 with body `OK`

## Prerequisites

- [Docker](https://docs.docker.com/get-docker/) installed and running

## Build

From the root of the extracted source directory:

```bash
docker build -t grinko-test .
```

## Run

```bash
docker run -p 3000:3000 grinko-test
```

The server will be available at `http://localhost:3000/`.

## Health Check

```bash
curl -i http://localhost:3000/healthcheck
# Expected: HTTP/1.1 201 Created
```

## Environment Variables

No environment variables are required for this application.

## Notes

- The application runs as a non-root user (`appuser`) inside the container.
- Logs are written to stdout and are compatible with ECS/CloudWatch logging.
