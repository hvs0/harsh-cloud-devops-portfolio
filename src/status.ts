import type { Dashboard, ProjectStatus } from './types'

export const statusClasses: Record<ProjectStatus['label'], string> = {
  Implemented: 'border-line text-muted',
  Tested: 'border-sky-400/40 text-sky-300',
  Verified: 'border-violet-400/40 text-violet-300',
  Deployed: 'border-emerald-400/40 text-emerald-300',
}

// A dashboard is only called live when the stored check returned HTTP 200.
export function dashboardState(dashboard: Dashboard | null): 'none' | 'live' | 'down' {
  if (!dashboard) return 'none'
  return dashboard.httpStatus === 200 ? 'live' : 'down'
}
