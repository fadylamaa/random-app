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

The server will be available at: `http://localhost:3000`

## Health Check

```bash
curl -i http://localhost:3000/healthcheck
# Expected: HTTP 201 OK
```

## Environment Variables

No environment variables are required for this application.

## Ports

| Port | Protocol | Description          |
|------|----------|----------------------|
| 3000 | HTTP     | Main application port |

## Secret Handling

This application currently has no secrets. If secrets are added in the future, use:
- **Amazon ECS**: [Secrets Manager integration](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/secrets-envvar-secrets-manager.html)
- **Amazon EKS**: [Secrets Manager or KMS encryption](https://docs.aws.amazon.com/eks/latest/userguide/security-k8s.html)
