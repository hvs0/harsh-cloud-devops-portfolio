# harsh-cloud-devops-portfolio

## Hosted site and dashboards

- **Portfolio site:** https://d2djn9rm8pmdu5.cloudfront.net/ (CloudFront in front of a private S3 bucket). Checked HTTP 200 on 14 Dec 2026.
- **AWS inventory dashboard:** https://aws-infra-dashboard.vercel.app (HTTP 200). Read-only view of the AWS inventory.
- **DevSecOps results dashboard:** https://devsecops-dashboard.vercel.app (HTTP 200). Read-only view of the security gate results.
- **SRE dashboard:** https://sre-dashboard-blond.vercel.app (HTTP 200). Shows NOT CONNECTED unless the local monitoring collector is running. It is not always-on.

## What it does

A portfolio site that presents the four project repositories and states each project's status honestly, including what is not deployed.

## Technologies

React, TypeScript, Vite, Tailwind CSS, Lucide icons, Vitest with Testing Library, Playwright end-to-end tests, CloudFront, S3.


Central portfolio site for Harsh (hvs0). It links the four independent project repositories and shows their status honestly.

Stack: React, TypeScript, Vite, Tailwind CSS, Lucide icons. Tests: Vitest with Testing Library, and Playwright.

## Screenshots
| Desktop (1280 px) | Tablet (768 px) | Mobile (390 px) |
|---|---|---|
| ![Desktop](docs/screenshots/desktop-1280.png) | ![Tablet](docs/screenshots/tablet-768.png) | ![Mobile](docs/screenshots/mobile-390.png) |

## Projects
- enterprise-gitops-platform: Helm chart, ArgoCD GitOps on a local kind cluster
- aws-infrastructure-automation: Terraform and Ansible on a public EC2 instance, dashboard live
- sre-observability-platform: Prometheus, Grafana, Loki, alert rules and an outage drill, verified locally on kind
- devsecops-security-platform: GitHub Actions with five security gates

The project list is loaded at runtime from `public/projects.json`. Edit that file to change project status or links. A dashboard is shown as live only when its recorded check returned HTTP 200. Otherwise the page shows "Not deployed yet".

## Develop
```powershell
npm install
npm run dev
```

## Build and check
```powershell
npm run build        # typecheck + production build
npm test             # unit tests (Vitest, Testing Library)
npm run test:e2e     # Playwright end-to-end test against the live URL
node scripts/capture-screenshots.mjs   # screenshots at 390, 768, 1280 px and overflow check
```

## Deploy
The site is served by CloudFront from a private S3 bucket. CloudFront reaches the bucket through an Origin Access Control (OAC). Block Public Access is on, and the bucket policy allows only `cloudfront.amazonaws.com` for this distribution. The S3 website endpoint and the direct object URLs return 403.

```powershell
npm run build
aws s3 sync dist s3://cloud-projects-showcase-049404128526 --region ap-southeast-1 --exclude "*.html" --exclude "projects.json" --cache-control "public,max-age=31536000,immutable"
aws s3 sync dist s3://cloud-projects-showcase-049404128526 --region ap-southeast-1 --exclude "*" --include "*.html" --include "projects.json" --cache-control "no-cache"
aws cloudfront create-invalidation --distribution-id E2THC9XYSAUJX0 --paths "/*"
```
