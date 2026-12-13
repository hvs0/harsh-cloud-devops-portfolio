export const GITHUB_URL = 'https://github.com/hvs0'

export type StageStatus = 'deployed' | 'local' | 'not-public' | 'not-connected'

export interface DiagramNode {
  id: string
  lane: 'delivery' | 'gitops'
  title: string
  sub: string
  status: StageStatus
}

// Status values come from the repository READMEs and from the live checks recorded in public/projects.json.
// Anything not reachable from the internet is marked local only or not public.
export const architectureNodes: readonly DiagramNode[] = [
  { id: 'github', lane: 'delivery', title: 'GitHub', sub: 'Four project repositories', status: 'deployed' },
  { id: 'actions', lane: 'delivery', title: 'GitHub Actions', sub: 'Five security gates + aggregate', status: 'deployed' },
  { id: 'iac', lane: 'delivery', title: 'Terraform + Ansible', sub: 'VPC, EC2, IAM role, ECR', status: 'deployed' },
  { id: 'aws', lane: 'delivery', title: 'AWS (ap-southeast-1)', sub: 'Read-only inventory Lambda', status: 'deployed' },
  { id: 'dashboard', lane: 'delivery', title: 'AWS dashboard', sub: 'Vercel, HTTP 200 on 2026-12-14', status: 'deployed' },
  { id: 'git', lane: 'gitops', title: 'Git (Helm chart)', sub: 'Source of truth', status: 'local' },
  { id: 'argocd', lane: 'gitops', title: 'ArgoCD', sub: 'Syncs the kind cluster from Git', status: 'local' },
  { id: 'kind', lane: 'gitops', title: 'Kubernetes (kind)', sub: 'Local cluster on the PC', status: 'local' },
  { id: 'observability', lane: 'gitops', title: 'Observability', sub: 'Prometheus, Grafana, Loki', status: 'local' },
  { id: 'status-api', lane: 'gitops', title: 'Status API (k3s)', sub: 'Not reachable from the internet yet', status: 'not-public' },
] as const

export const statusLabels: Record<StageStatus, string> = {
  deployed: 'Deployed',
  local: 'Local only',
  'not-public': 'Not public',
  'not-connected': 'Not connected',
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
    body: 'A GitHub Actions pipeline runs five security gates on each change. All five pass on main.',
  },
  {
    title: 'Observability',
    body: 'Prometheus scrapes the orders-api metrics and evaluates SLO alert rules for availability and error rate, unit-tested with promtool. Loki collects logs, and the Grafana dashboard is provisioned from code.',
  },
  {
    title: 'Incident response',
    body: 'A scripted outage drill stops the API on the local kind cluster. Detection time and MTTR are recorded only after a drill has run.',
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
  { category: 'Cloud', items: ['AWS EC2', 'AWS Lambda', 'HTTP API', 'ECR', 'IAM', 'S3', 'CloudFront'] },
  { category: 'Infrastructure as Code', items: ['Terraform', 'Ansible', 'Helm'] },
  { category: 'Containers & Orchestration', items: ['Docker', 'Kubernetes (kind)', 'ArgoCD'] },
  { category: 'Observability', items: ['Prometheus', 'Alertmanager', 'Grafana', 'Loki', 'promtool'] },
  { category: 'CI/CD & Security', items: ['GitHub Actions', 'gitleaks', 'bandit', 'pip-audit', 'Checkov', 'Trivy'] },
  { category: 'Application', items: ['Python', 'FastAPI', 'TypeScript', 'React', 'Vite', 'Vercel'] },
] as const
