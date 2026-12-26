export type Accent = 'sky' | 'amber' | 'violet' | 'emerald'

export interface ProjectStatus {
  label: 'Implemented' | 'Tested' | 'Deployed' | 'Verified'
  note: string
}

export interface Dashboard {
  url: string
  checkedAt: string
  httpStatus: number
  connected?: boolean
  shows?: string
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
  deployment: string
  details?: string[]
  dashboard: Dashboard | null
}

export interface ProjectsFile {
  projects: Project[]
}
