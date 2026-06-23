# Docker Instructions

## Overview

This is a minimal Node.js HTTP server with no external dependencies.

- **Port:** `3000`
- **Health check endpoint:** `GET /healthcheck` → HTTP 201
- **Runtime:** Node.js 20 on Amazon Linux 2023

## Build

From the root of the extracted source directory:

```bash
docker build -t test .
```

## Run

```bash
docker run -p 3000:3000 test
```

The server will be available at `http://localhost:3000/`.

## Health Check

```bash
curl -i http://localhost:3000/healthcheck
# Expected: HTTP/1.1 201 Created
```

## Environment Variables

No environment variables are required to run this application.

## Notes for Amazon ECS (AWS Fargate)

- **Container port:** `3000`
- **Health check:** `GET /healthcheck` — expected HTTP status `201`
- No persistent storage (EFS volumes) is required.
- No secrets or credentials are needed.
- Logs are written to stdout and are compatible with Amazon CloudWatch Logs.
