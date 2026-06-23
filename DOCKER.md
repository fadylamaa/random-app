# Docker Instructions

## Overview

A simple Node.js HTTP server built with the built-in `http` module. It listens on port `3000` and exposes a `/healthcheck` endpoint.

## Build

From the root of the extracted source directory:

```bash
docker build -t test .
```

## Run

```bash
docker run -p 3000:3000 test
```

## Endpoints

| Path | Method | Description | Response Code |
|---|---|---|---|
| `/healthcheck` | GET | Health check endpoint | `201 OK` |
| `/*` | GET | Default response | `403 Forbidden` |

## Health Check

```bash
curl -i http://localhost:3000/healthcheck
```

Expected response: `HTTP/1.1 201`

## Environment Variables

No environment variables are required to run this application.

## Notes

- The application runs as a non-root user (`appuser`) for security.
- Logs are written to stdout, making them compatible with ECS/CloudWatch.
