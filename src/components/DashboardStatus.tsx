import { ExternalLink } from 'lucide-react'
import type { Dashboard } from '../types'
import { dashboardState } from '../status'

export default function DashboardStatus({ dashboard }: { dashboard: Dashboard | null }) {
  const state = dashboardState(dashboard)
  if (!dashboard || state === 'none') return <div className="dashboard-state">No public dashboard • repository evidence</div>
  if (state === 'down') return <div className="dashboard-state">Unavailable · last HTTP check {dashboard.httpStatus} on {dashboard.checkedAt}</div>

  return (
    <a
      href={dashboard.url}
      target="_blank"
      rel="noopener noreferrer"
      className="dashboard-link inline-flex flex-wrap items-center gap-1.5 rounded-md border border-accent/40 px-3 py-1.5 text-sm text-accent transition hover:bg-accent/10"
    >
      <ExternalLink size={14} aria-hidden="true" />
      {state === 'preview' ? 'Dashboard preview' : 'View dashboard'}
      <span className="text-xs text-muted">
        {state === 'preview' ? (dashboard.connected === false ? 'NOT CONNECTED · ' : 'Connection not verified · ') : 'Recorded check · '}{dashboard.shows ?? 'Hosted interface'} · {dashboard.checkedAt}
      </span>
    </a>
  )
}
