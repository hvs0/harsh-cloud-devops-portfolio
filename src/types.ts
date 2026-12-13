export type Accent = 'sky' | 'amber' | 'violet' | 'emerald'

export type StatusLabel = 'Implemented' | 'Tested' | 'Live' | 'Local only' | 'Not public' | 'Not connected'

export interface ProjectStatus {
  label: StatusLabel
  note: string
}

export interface Dashboard {
  url: string
  checkedAt: string
  httpStatus: number
  // False when the page answers but has no backend data (for example NOT CONNECTED).
  connected: boolean
  shows: string
}

export interface Screenshot {
  src: string
  alt: string
  caption: string
}

export interface Project {
  id: string
  name: string
  icon: 'Boxes' | 'Cloud' | 'Activity' | 'ShieldCheck'
  accent: Accent
  repo: string
  summary: string
  stack: string[]
  architecture: string[]
  statuses: ProjectStatus[]
  details: string[]
  limits: string[]
  deployment: string
  screenshot: Screenshot | null
  dashboard: Dashboard | null
}

export interface ProjectsFile {
  projects: Project[]
}
