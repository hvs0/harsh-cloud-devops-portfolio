import { AlertTriangle, ExternalLink } from 'lucide-react'
import type { Dashboard } from '../types'
import { dashboardState } from '../status'

// Shows the dashboard as it was last checked. Only a 200 result with backend data is labelled live.
export default function DashboardStatus({ dashboard }: { dashboard: Dashboard | null }) {
  const state = dashboardState(dashboard)

  if (state === 'none' || !dashboard) {
    return <span className="text-sm text-muted">Dashboard: Not deployed yet</span>
  }

  if (state === 'down') {
    return (
      <span className="text-sm text-amber-300">
        Dashboard returned HTTP {dashboard.httpStatus} on {dashboard.checkedAt}
      </span>
    )
  }

  if (state === 'not-connected') {
    return (
      <div className="flex flex-col gap-2 text-sm">
        <span className="inline-flex items-center gap-1.5 text-amber-300">
          <AlertTriangle size={14} aria-hidden="true" /> Hosted page: NOT CONNECTED
        </span>
        <span className="text-muted">{dashboard.shows}. Checked {dashboard.checkedAt}.</span>
        <a
          href={dashboard.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-fit items-center gap-1.5 text-accent hover:underline"
        >
          <ExternalLink size={14} aria-hidden="true" /> Open hosted page (no live data)
        </a>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-2 text-sm">
      <a
        href={dashboard.url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex w-fit flex-wrap items-center gap-1.5 rounded-md border border-emerald-400/40 px-3 py-1.5 text-emerald-300 transition hover:bg-emerald-400/10"
      >
        <ExternalLink size={14} aria-hidden="true" /> Live dashboard
        <span className="text-xs text-muted">
          (HTTP {dashboard.httpStatus} on {dashboard.checkedAt})
        </span>
      </a>
      <span className="text-muted">{dashboard.shows}</span>
    </div>
  )
}
