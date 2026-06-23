# Docker Instructions

## Overview

This is a minimal Node.js HTTP server built with the built-in `http` module. It listens on port `3000` and exposes a `/healthcheck` endpoint.

## Prerequisites

- Docker installed and running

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
```

Expected response: `HTTP/1.1 201 Created` with body `OK`.

## Endpoints

| Endpoint       | Method | Response Code | Description          |
|----------------|--------|---------------|----------------------|
| `/healthcheck` | GET    | 201           | Health check endpoint |
| `/*`           | GET    | 403           | Default response      |

## Environment Variables

No environment variables are required for this application.

## Notes

- The application runs as a non-root user (`appuser`) for security.
- Logs are written to stdout, making them compatible with ECS/CloudWatch.
- For secret handling in production, use [ECS Secrets Manager integration](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/secrets-envvar-secrets-manager.html) or [EKS Secrets Manager/KMS](https://docs.aws.amazon.com/eks/latest/userguide/security-k8s.html).
