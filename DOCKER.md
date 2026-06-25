# Docker Instructions

## Overview

A simple Node.js HTTP server built with the built-in `http` module. It listens on port `3000` and exposes a `/healthcheck` endpoint.

## Build

From the root of the extracted source directory:

```bash
docker build -t grinko-test-test .
```

## Run

```bash
docker run -p 3000:3000 grinko-test-test
```

The server will be available at `http://localhost:3000/`.

## Health Check

```
GET /healthcheck
```

Returns HTTP `201 OK` when the service is healthy.

## Endpoints

| Method | Path | Description | Response Code |
|--------|------|-------------|---------------|
| GET | `/healthcheck` | Health check endpoint | 201 |
| GET | `/*` | Default handler | 403 |

## Environment Variables

No environment variables are required to run this application.

## Notes

- The application runs as a non-root user (`appuser`) for security.
- Logs are written to stdout and are compatible with ECS/CloudWatch.
