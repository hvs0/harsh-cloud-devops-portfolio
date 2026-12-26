export const GITHUB_URL = 'https://github.com/hvs0'

export type StageStatus = 'deployed' | 'local' | 'in-progress'

export interface DiagramNode {
  id: string
  lane: 'delivery' | 'gitops'
  title: string
  sub: string
  status: StageStatus
}

// Status values are taken from the repositories and from a read-only AWS check
// (EC2 instance running, ECR repository and Lambda function present in ap-southeast-1).
// Anything not verified on public infrastructure is marked local only.
export const architectureNodes: readonly DiagramNode[] = [
  { id: 'github', lane: 'delivery', title: 'GitHub', sub: '4 repositories', status: 'deployed' },
  { id: 'actions', lane: 'delivery', title: 'GitHub Actions', sub: '5 security gates', status: 'deployed' },
  { id: 'iac', lane: 'delivery', title: 'Terraform + Ansible', sub: 'VPC, EC2, IAM, ECR', status: 'deployed' },
  { id: 'aws', lane: 'delivery', title: 'AWS', sub: 'EC2, ECR, Lambda', status: 'deployed' },
  { id: 'dashboard', lane: 'delivery', title: 'AWS dashboard', sub: 'HTTP 200 on 2026-12-26', status: 'deployed' },
  { id: 'git', lane: 'gitops', title: 'Git (Helm chart)', sub: 'source of truth', status: 'local' },
  { id: 'argocd', lane: 'gitops', title: 'ArgoCD', sub: 'syncs the cluster from Git', status: 'local' },
  { id: 'kind', lane: 'gitops', title: 'Kubernetes (kind)', sub: 'local lab cluster', status: 'local' },
  { id: 'observability', lane: 'gitops', title: 'Observability', sub: 'Prometheus, Grafana, Loki', status: 'local' },
] as const

export const statusLabels: Record<StageStatus, string> = {
  deployed: 'Deployed',
  local: 'Local lab',
  'in-progress': 'In progress',
}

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
    body: 'A GitHub Actions pipeline runs five security gates on each change. A successful workflow on main was verified.',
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
