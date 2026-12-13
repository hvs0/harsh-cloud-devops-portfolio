# harsh-cloud-devops-portfolio

Central portfolio site for Harsh (hvs0). It links the four independent project repositories and shows their status honestly.

Stack: React, TypeScript, Vite, Tailwind CSS, Lucide icons. Tests: Vitest with Testing Library, and Playwright.

## Screenshots
| Desktop (1280 px) | Tablet (768 px) | Mobile (390 px) |
|---|---|---|
| ![Desktop](docs/screenshots/desktop-1280.png) | ![Tablet](docs/screenshots/tablet-768.png) | ![Mobile](docs/screenshots/mobile-390.png) |

## Projects and status (checked 2026-12-14)
- aws-infrastructure-automation: Terraform-managed AWS resources, a read-only inventory Lambda and dashboard. Live on Vercel (HTTP 200).
- enterprise-gitops-platform: Helm chart synced by ArgoCD to a local kind cluster. The k3s status API is not public yet.
- sre-observability-platform: Prometheus SLO alerts, Grafana, Loki and an outage drill. Local only, not always-on. The hosted dashboard answers HTTP 200 but shows NOT CONNECTED.
- devsecops-security-platform: GitHub Actions with five security gates and an aggregate gate. Dashboard live on Vercel (HTTP 200).

The project list is loaded at runtime from `public/projects.json`. Edit that file to change status, links, details and limits. A dashboard is shown as live only when its recorded check returned HTTP 200 and `connected` is true. A 200 page with no data is shown as NOT CONNECTED. A project with no public dashboard shows "Not deployed yet".

Project screenshots are in `public/screenshots/` and were captured from the live dashboards with Playwright at 1280 px. Portfolio screenshots are in `docs/screenshots/`.

## Develop
```powershell
npm install
npm run dev
```

## Build and check
```powershell
npm run build        # typecheck + production build
npm test             # unit tests (Vitest, Testing Library)
npm run test:e2e     # Playwright e2e test against the live URL (set SITE_URL to test another URL)
node scripts/capture-screenshots.mjs [url]   # portfolio screenshots at 390, 768, 1280 px and overflow check (default: live URL)
```

## Deploy
The site is served by CloudFront from a private S3 bucket. CloudFront reaches the bucket through an Origin Access Control (OAC). Block Public Access is on, and the bucket policy allows only `cloudfront.amazonaws.com` for this distribution. The S3 website endpoint and the direct object URLs return 403.

```powershell
npm run build
aws s3 sync dist s3://cloud-projects-showcase-049404128526 --region ap-southeast-1 --exclude "*.html" --exclude "projects.json" --cache-control "public,max-age=31536000,immutable"
aws s3 sync dist s3://cloud-projects-showcase-049404128526 --region ap-southeast-1 --exclude "*" --include "*.html" --include "projects.json" --cache-control "no-cache"
aws cloudfront create-invalidation --distribution-id E2THC9XYSAUJX0 --paths "/*"
```
