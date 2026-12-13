import { architectureNodes, statusLabels, type DiagramNode, type StageStatus } from '../content'

const palette: Record<StageStatus, { stroke: string; text: string }> = {
  deployed: { stroke: '#34d399', text: '#6ee7b7' },
  local: { stroke: '#38bdf8', text: '#7dd3fc' },
  'not-public': { stroke: '#fbbf24', text: '#fcd34d' },
  'not-connected': { stroke: '#fbbf24', text: '#fcd34d' },
}

// Desktop: two lanes, left to right. Mobile: one column, top to bottom.
const DESK = { w: 176, h: 84, colGap: 200, deliveryY: 56, gitopsY: 236, width: 1000, height: 340 }
const MOB = { w: 300, h: 84, x: 30, step: 108, gitopsOffset: 40, width: 360 }

interface Placed {
  node: DiagramNode
  x: number
  y: number
}

function placeDesktop(): Placed[] {
  const counters = { delivery: 0, gitops: 0 }
  return architectureNodes.map((node) => {
    const col = counters[node.lane]++
    return { node, x: 12 + col * DESK.colGap, y: node.lane === 'delivery' ? DESK.deliveryY : DESK.gitopsY }
  })
}

function placeMobile(): { placed: Placed[]; height: number } {
  let y = 36
  const placed: Placed[] = []
  let lane: DiagramNode['lane'] | null = null
  for (const node of architectureNodes) {
    if (node.lane !== lane) {
      if (lane !== null) y += MOB.gitopsOffset
      lane = node.lane
    }
    placed.push({ node, x: MOB.x, y })
    y += MOB.step
  }
  return { placed, height: y + 16 }
}

function Node({ placed, width, height, textX }: { placed: Placed; width: number; height: number; textX: number }) {
  const { node, x, y } = placed
  const colors = palette[node.status]
  return (
    <g>
      <title>{`${node.title}: ${node.sub}. ${statusLabels[node.status]}.`}</title>
      <rect x={x} y={y} width={width} height={height} rx={8} fill="#12161c" stroke={colors.stroke} strokeWidth={1.5} />
      <text x={x + textX} y={y + 28} fill="#e6e9ef" fontSize={14} fontWeight={600}>
        {node.title}
      </text>
      <text x={x + textX} y={y + 48} fill="#8d97a6" fontSize={11.5}>
        {node.sub}
      </text>
      <text x={x + textX} y={y + 70} fill={colors.text} fontSize={10.5} fontWeight={600} letterSpacing="0.08em">
        {statusLabels[node.status].toUpperCase()}
      </text>
    </g>
  )
}

const arrowDefs = (
  <defs>
    <marker id="arch-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#8d97a6" />
    </marker>
  </defs>
)

function DesktopDiagram() {
  const placed = placeDesktop()
  const byId = new Map(placed.map((p) => [p.node.id, p]))
  const edges: [Placed, Placed][] = []
  for (let i = 0; i < placed.length - 1; i++) {
    const a = placed[i]
    const b = placed[i + 1]
    if (a.node.lane === b.node.lane) edges.push([a, b])
  }
  const github = byId.get('github')!
  const git = byId.get('git')!
  const gx = github.x + DESK.w / 2

  return (
    <svg
      viewBox={`0 0 ${DESK.width} ${DESK.height}`}
      role="img"
      aria-labelledby="arch-desktop-title arch-desktop-desc"
      className="hidden w-full lg:block"
    >
      <title id="arch-desktop-title">Delivery and GitOps architecture</title>
      <desc id="arch-desktop-desc">
        Delivery lane: GitHub, GitHub Actions security gates, Terraform and Ansible, AWS EC2, ECR and Lambda, and the AWS
        dashboard on Vercel. GitOps lane: Git, ArgoCD, Kubernetes on kind, Prometheus, Grafana and Loki, and the k3s status
        API, which is not public. Each stage shows its status.
      </desc>
      {arrowDefs}
      <text x={12} y={36} fill="#8d97a6" fontSize={12} letterSpacing="0.12em">
        DELIVERY · SOURCE TO AWS
      </text>
      <text x={12} y={216} fill="#8d97a6" fontSize={12} letterSpacing="0.12em">
        GITOPS · KUBERNETES AND OBSERVABILITY (LOCAL KIND)
      </text>
      {edges.map(([a, b]) => (
        <line
          key={`${a.node.id}-${b.node.id}`}
          x1={a.x + DESK.w}
          y1={a.y + DESK.h / 2}
          x2={b.x}
          y2={b.y + DESK.h / 2}
          stroke="#8d97a6"
          strokeWidth={1.5}
          markerEnd="url(#arch-arrow)"
        />
      ))}
      <line
        x1={gx}
        y1={github.y + DESK.h}
        x2={git.x + DESK.w / 2}
        y2={git.y}
        stroke="#8d97a6"
        strokeWidth={1.5}
        strokeDasharray="5 4"
        markerEnd="url(#arch-arrow)"
      />
      <text x={gx + 10} y={192} fill="#8d97a6" fontSize={11}>
        git sync
      </text>
      {placed.map((p) => (
        <Node key={p.node.id} placed={p} width={DESK.w} height={DESK.h} textX={14} />
      ))}
    </svg>
  )
}

function MobileDiagram() {
  const { placed, height } = placeMobile()
  const edges: [Placed, Placed][] = []
  for (let i = 0; i < placed.length - 1; i++) {
    if (placed[i].node.lane === placed[i + 1].node.lane) edges.push([placed[i], placed[i + 1]])
  }
  const firstGitops = placed.find((p) => p.node.lane === 'gitops')!

  return (
    <svg
      viewBox={`0 0 ${MOB.width} ${height}`}
      role="img"
      aria-labelledby="arch-mobile-title arch-mobile-desc"
      className="mx-auto block w-full max-w-md lg:hidden"
    >
      <title id="arch-mobile-title">Delivery and GitOps architecture</title>
      <desc id="arch-mobile-desc">
        The same stages as the wide diagram, stacked top to bottom: the delivery lane first, then the GitOps lane. Each stage
        shows its status.
      </desc>
      {arrowDefs}
      <text x={MOB.x} y={20} fill="#8d97a6" fontSize={12} letterSpacing="0.12em">
        DELIVERY · SOURCE TO AWS
      </text>
      <text x={MOB.x} y={firstGitops.y - 18} fill="#8d97a6" fontSize={12} letterSpacing="0.12em">
        GITOPS · LOCAL KIND
      </text>
      {edges.map(([a, b]) => (
        <line
          key={`${a.node.id}-${b.node.id}`}
          x1={a.x + MOB.w / 2}
          y1={a.y + MOB.h}
          x2={b.x + MOB.w / 2}
          y2={b.y}
          stroke="#8d97a6"
          strokeWidth={1.5}
          markerEnd="url(#arch-arrow)"
        />
      ))}
      {placed.map((p) => (
        <Node key={p.node.id} placed={p} width={MOB.w} height={MOB.h} textX={16} />
      ))}
    </svg>
  )
}

const legend: StageStatus[] = ['deployed', 'local', 'not-public']
const legendClass: Record<StageStatus, string> = {
  deployed: 'border-emerald-400/40 text-emerald-300',
  local: 'border-sky-400/40 text-sky-300',
  'not-public': 'border-amber-400/40 text-amber-300',
  'not-connected': 'border-amber-400/40 text-amber-300',
}

export default function Architecture() {
  const notPublic = architectureNodes.filter((n) => n.status === 'not-public' || n.status === 'not-connected')

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center gap-3 text-sm text-muted">
        <span>Status:</span>
        {legend.map((s) => (
          <span key={s} className={`rounded border px-2.5 py-0.5 font-mono text-xs ${legendClass[s]}`}>
            {statusLabels[s]}
          </span>
        ))}
        <span className="text-xs">
          {notPublic.length === 0 ? 'Every stage is public.' : `${notPublic.length} stage(s) not reachable from the internet.`}
        </span>
      </div>

      <div className="rounded-lg border border-line bg-panel p-4 sm:p-6">
        <DesktopDiagram />
        <MobileDiagram />
      </div>

      <p className="mt-4 text-xs leading-relaxed text-muted">
        Deployed means the stage runs on public infrastructure or in GitHub. Local only means it has run on a local kind cluster
        and is not always-on. Not public means it exists but cannot be reached from the internet yet.
      </p>
    </div>
  )
}
