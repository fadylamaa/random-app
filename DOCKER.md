# Docker Instructions

## Overview

A minimal Node.js HTTP server running on port `3000`.

- **Health check endpoint:** `GET /healthcheck` → HTTP 201
- **Default response:** `GET /` → HTTP 403 with body `Hello World!`

## Build

```bash
# From the root of the extracted source archive:
docker build -t grinko-test .
```

## Run

```bash
docker run -p 3000:3000 grinko-test
```

The server will be available at `http://localhost:3000`.

## Environment Variables

No environment variables are required for this application.

## Health Check

```bash
curl -i http://localhost:3000/healthcheck
# Expected: HTTP/1.1 201 Created
```

## Notes

- The application runs as a non-root user (`appuser`) for security.
- Logs are written to stdout, making them compatible with ECS/CloudWatch.
