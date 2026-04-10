# Service Health Dashboard

A full-stack application that monitors the health of external services in real time.

## Project Structure

```
├── backend/
│   ├── config.js          # Service URLs (env-overridable)
│   ├── healthChecker.js   # HTTP health check logic
│   ├── logger.js          # Structured JSON logger
│   ├── server.js          # Express server + API
│   └── package.json
├── frontend/
│   └── index.html         # Dashboard UI (auto-refreshes every 5s)
├── terraform/
│   ├── main.tf            # ECR, ECS Cluster, Fargate service
│   ├── variables.tf
│   └── outputs.tf
├── Dockerfile
├── Jenkinsfile
└── .dockerignore
```

## Running Locally

```bash
cd backend
npm install
node server.js
# Open http://localhost:3000
```

## Docker

```bash
docker build -t service-health-dashboard .
docker run -p 3000:3000 service-health-dashboard
```

Override service URLs at runtime:
```bash
docker run -p 3000:3000 \
  -e SERVICE_GOOGLE=https://www.google.com \
  -e SERVICE_GITHUB=https://github.com \
  service-health-dashboard
```

## Terraform (AWS)

```bash
cd terraform
terraform init
terraform plan -var="aws_region=us-east-1"
terraform apply
```

## CI/CD (Jenkins)

Set these environment variables in Jenkins:
- `AWS_ACCOUNT_ID` — your 12-digit AWS account ID
- `AWS_REGION` — target region (default: us-east-1)

The pipeline will: clone → install → build image → push to ECR → deploy to ECS.
