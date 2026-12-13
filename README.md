# harsh-cloud-devops-portfolio

Central portfolio page linking the four independent projects. It is a single static HTML file hosted on AWS S3 (static website hosting, Singapore). It calls the live orders API in the browser.

Projects:
- enterprise-gitops-platform: Helm chart, ArgoCD GitOps, Kubernetes security context and NetworkPolicy
- aws-infrastructure-automation: Terraform and Ansible, EC2 deployment
- sre-observability-platform: Prometheus, alert rules, Grafana dashboard, Loki logs, outage drill
- devsecops-security-platform: GitHub Actions gates (gitleaks, bandit, pip-audit, Checkov, Trivy)

## Deploy
```powershell
aws s3 cp index.html s3://cloud-projects-showcase-049404128526/index.html --content-type text/html --region ap-southeast-1
```
