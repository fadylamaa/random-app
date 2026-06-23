# Docker Instructions

## Overview

A minimal Node.js HTTP server running on port `3000`.

- **Main endpoint:** `GET /` — returns `Hello World!` (HTTP 403)
- **Health check:** `GET /healthcheck` — returns `OK` (HTTP 201)

## Prerequisites

- [Docker](https://docs.docker.com/get-docker/) installed and running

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

## Security Notes

- The application runs as a non-root user (`appuser`) inside the container.
- For production deployments, manage secrets using:
  - **ECS:** [AWS Secrets Manager integration](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/secrets-envvar-secrets-manager.html)
  - **EKS:** [Secrets Manager or KMS encryption](https://docs.aws.amazon.com/eks/latest/userguide/security-k8s.html)
