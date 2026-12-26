import type { Dashboard, ProjectStatus } from './types'

export const statusClasses: Record<ProjectStatus['label'], string> = {
  Implemented: 'border-line text-muted',
  Tested: 'border-sky-400/40 text-sky-300',
  Verified: 'border-violet-400/40 text-violet-300',
  Deployed: 'border-emerald-400/40 text-emerald-300',
}

// Distinguish a hosted interface from a dashboard with a data source.
export function dashboardState(dashboard: Dashboard | null): 'none' | 'live' | 'preview' | 'down' {
  if (!dashboard) return 'none'
  return dashboard.httpStatus !== 200 ? 'down' : dashboard.connected === false ? 'preview' : 'live'
}
