# harsh-cloud-devops-portfolio

Central portfolio site for Harsh (hvs0). It links the four independent project repositories and shows their status honestly.

Stack: React, TypeScript, Vite, Tailwind CSS, Lucide icons.

## Projects
- enterprise-gitops-platform: Helm chart, ArgoCD GitOps on a local kind cluster
- aws-infrastructure-automation: Terraform and Ansible on a public EC2 instance, dashboard live
- sre-observability-platform: Prometheus, Grafana, Loki, alert rules and an outage drill, verified locally on kind
- devsecops-security-platform: GitHub Actions with five security gates

The project list is loaded at runtime from `public/projects.json`. Edit that file to change project status or links.

## Develop
```powershell
npm install
npm run dev
```

## Build and check
```powershell
npm run build
```

## Deploy
The build output in `dist/` is uploaded to the S3 bucket behind a CloudFront distribution (default `*.cloudfront.net` certificate).

```powershell
aws s3 sync dist s3://cloud-projects-showcase-049404128526 --region ap-southeast-1
aws cloudfront create-invalidation --distribution-id <DISTRIBUTION_ID> --paths "/*"
```
