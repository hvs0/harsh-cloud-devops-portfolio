export const GITHUB_URL = 'https://github.com/hvs0'

export const architectureStages = [
  {
    title: 'Code',
    detail: 'Application and infrastructure code live in four Git repositories.',
    project: 'All repos',
    environment: 'GitHub',
  },
  {
    title: 'Security gates',
    detail: 'GitHub Actions runs gitleaks, bandit, pip-audit, Checkov and Trivy. A failing gate fails the build.',
    project: 'DevSecOps',
    environment: 'GitHub Actions',
  },
  {
    title: 'Provision',
    detail: 'Terraform creates the VPC, EC2 instance, IAM role and ECR repository. Ansible configures the instance and runs the API container.',
    project: 'AWS Infrastructure',
    environment: 'AWS (deployed)',
  },
  {
    title: 'Deploy',
    detail: 'Helm chart synced by ArgoCD from Git to the cluster.',
    project: 'Kubernetes & GitOps',
    environment: 'kind (local)',
  },
  {
    title: 'Observe',
    detail: 'Prometheus scrapes metrics and evaluates SLO alert rules. Loki collects logs. Grafana dashboards are provisioned from code.',
    project: 'SRE Observability',
    environment: 'kind (local)',
  },
  {
    title: 'Incident drill',
    detail: 'A scripted outage drill checks that the alerting fires when the service is down.',
    project: 'SRE Observability',
    environment: 'kind (local)',
  },
] as const

export const highlights = [
  {
    title: 'GitOps',
    body: 'ArgoCD keeps the cluster in sync with the Git repository. The Helm chart includes a security context, a NetworkPolicy and health probes.',
  },
  {
    title: 'Infrastructure as Code',
    body: 'Terraform defines the network, compute, IAM and registry. Ansible handles instance configuration and container rollout, and the playbook waits for /healthz before finishing.',
  },
  {
    title: 'CI/CD',
    body: 'A GitHub Actions pipeline runs five security gates on each change. All five pass on main.',
  },
  {
    title: 'Observability',
    body: 'Prometheus scrapes the API metrics and evaluates SLO alert rules for availability, error rate and latency. Loki collects logs and a Grafana dashboard is provisioned from code.',
  },
  {
    title: 'Incident response',
    body: 'A scripted outage drill was run on a local kind cluster to verify that the alerting fires when the API is stopped.',
  },
  {
    title: 'DevSecOps',
    body: 'gitleaks (secrets), bandit (Python code), pip-audit (dependencies), Checkov (IaC) and Trivy (container image) are all enforced in CI.',
  },
  {
    title: 'Cloud security',
    body: 'EC2 requires IMDSv2 and uses an encrypted gp3 root volume. SSH is limited to an admin CIDR. The instance reads from ECR through an IAM role, so no static keys live on the server.',
  },
] as const

export const skillGroups = [
  { category: 'Cloud', items: ['AWS EC2', 'AWS Lambda', 'API Gateway', 'S3', 'CloudFront', 'ECR', 'CloudWatch'] },
  { category: 'Infrastructure as Code', items: ['Terraform', 'Ansible', 'Helm'] },
  { category: 'Containers & Orchestration', items: ['Docker', 'Kubernetes (kind)', 'ArgoCD'] },
  { category: 'Observability', items: ['Prometheus', 'Grafana', 'Loki', 'CloudWatch'] },
  { category: 'CI/CD & Security', items: ['GitHub Actions', 'gitleaks', 'bandit', 'pip-audit', 'Checkov', 'Trivy'] },
  { category: 'Application', items: ['Python', 'FastAPI', 'TypeScript', 'React', 'Neon Postgres'] },
] as const
