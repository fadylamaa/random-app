# Docker Instructions

## Overview

A minimal Node.js HTTP server built with the built-in `http` module. It listens on port `3000` and exposes a `/healthcheck` endpoint.

## Build

```bash
# From the root of the extracted source archive:
docker build -t grinko-test .
```

## Run

```bash
docker run -p 3000:3000 grinko-test
```

## Endpoints

| Path           | Method | Response Code | Description         |
|----------------|--------|---------------|---------------------|
| `/healthcheck` | GET    | 201           | Health check        |
| `/*`           | GET    | 403           | Hello World         |

## Health Check

```bash
curl -i http://localhost:3000/healthcheck
# Expected: HTTP/1.1 201 Created
```

## Environment Variables

No environment variables are required for this application.

## Deployment on Amazon ECS with AWS Fargate

When deploying to Amazon ECS with AWS Fargate:

- **Container port:** `3000`
- **Health check path:** `/healthcheck`
- **Expected health check HTTP code:** `201`
- **Protocol:** HTTP

### ECS Task Definition (excerpt)

```json
{
  "containerDefinitions": [
    {
      "name": "grinko-test",
      "image": "<ECR_IMAGE_URI>",
      "portMappings": [
        {
          "containerPort": 3000,
          "protocol": "tcp"
        }
      ],
      "healthCheck": {
        "command": ["CMD-SHELL", "curl -f http://localhost:3000/healthcheck || exit 1"],
        "interval": 30,
        "timeout": 5,
        "retries": 3,
        "startPeriod": 10
      },
      "logConfiguration": {
        "logDriver": "awslogs",
        "options": {
          "awslogs-group": "/ecs/grinko-test",
          "awslogs-region": "<AWS_REGION>",
          "awslogs-stream-prefix": "ecs"
        }
      }
    }
  ],
  "requiresCompatibilities": ["FARGATE"],
  "networkMode": "awsvpc",
  "cpu": "256",
  "memory": "512"
}
```

### Secrets Management

This application has no secrets. If secrets are added in the future, use:
- **ECS:** [AWS Secrets Manager integration](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/secrets-envvar-secrets-manager.html)
- **EKS:** [Secrets Manager or KMS encryption](https://docs.aws.amazon.com/eks/latest/userguide/security-k8s.html)
