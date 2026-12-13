import type { Dashboard, StatusLabel } from './types'

export const statusClasses: Record<StatusLabel, string> = {
  Implemented: 'border-line text-muted',
  Tested: 'border-sky-400/40 text-sky-300',
  Live: 'border-emerald-400/40 text-emerald-300',
  'Local only': 'border-sky-400/40 text-sky-300',
  'Not public': 'border-amber-400/40 text-amber-300',
  'Not connected': 'border-amber-400/40 text-amber-300',
}

export type DashboardState = 'none' | 'live' | 'not-connected' | 'down'

// Live only when the stored check returned HTTP 200 and the page has backend data.
// A 200 page with no data is "not connected", never "live".
export function dashboardState(dashboard: Dashboard | null): DashboardState {
  if (!dashboard) return 'none'
  if (dashboard.httpStatus !== 200) return 'down'
  return dashboard.connected ? 'live' : 'not-connected'
}
