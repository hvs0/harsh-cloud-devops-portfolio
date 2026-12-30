import { Activity, ArrowUpRight, Boxes, Cloud, GitBranch, ShieldCheck } from 'lucide-react'
import type { Accent, Project } from '../types'
import type { ProjectsState } from '../useProjects'
import { statusClasses } from '../status'
import DashboardStatus from './DashboardStatus'
import { EmptyPanel, ErrorPanel, LoadingGrid } from './ProjectsState'

export const iconMap = { Boxes, Cloud, Activity, ShieldCheck }

export const accentClasses: Record<Accent, { bar: string; icon: string }> = {
  sky: { bar: 'bg-sky-400', icon: 'text-sky-300 bg-sky-400/10' },
  amber: { bar: 'bg-amber-400', icon: 'text-amber-300 bg-amber-400/10' },
  violet: { bar: 'bg-violet-400', icon: 'text-violet-300 bg-violet-400/10' },
  emerald: { bar: 'bg-emerald-400', icon: 'text-emerald-300 bg-emerald-400/10' },
}

function ProjectCard({ project }: { project: Project }) {
  const Icon = iconMap[project.icon]
  const accent = accentClasses[project.accent]

  return (
    <article
      aria-labelledby={`card-${project.id}`}
      className="project-card group relative flex min-w-0 flex-col overflow-hidden rounded-lg border border-line bg-panel transition hover:border-accent/50"
    >
      <div className={`h-1 w-full ${accent.bar}`} />
      <div className="flex flex-1 flex-col gap-5 p-6 sm:p-7">
        <div className="flex items-start gap-4">
          <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-md ${accent.icon}`}>
            <Icon size={20} aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <h3 id={`card-${project.id}`} className="text-xl font-semibold leading-snug text-ink">
              {project.name}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{project.summary}</p>
          </div>
        </div>

        <ul className="project-stack flex flex-wrap gap-1.5" aria-label={`${project.name} status`}>
          {project.statuses.map((s) => (
            <li key={s.label} className={`rounded border px-2 py-0.5 font-mono text-xs ${statusClasses[s.label]}`}>
              {s.label}
            </li>
          ))}
        </ul>

        <ul className="flex flex-wrap gap-1.5" aria-label={`${project.name} stack preview`}>
          {project.stack.slice(0,4).map(tech => <li className="skill-chip" key={tech}>{tech}</li>)}
          {project.stack.length > 4 && <li className="skill-chip">+{project.stack.length - 4} more</li>}
        </ul>
        <div className="mt-auto flex flex-col gap-4 border-t border-line pt-4">
          <DashboardStatus dashboard={project.dashboard} />
          <div className="flex flex-wrap gap-4 text-sm">
            <a className="inline-flex items-center gap-1 text-accent hover:underline" href={`#project-${project.id}`}>
              Project details <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <a
              className="inline-flex items-center gap-1.5 text-muted hover:text-ink"
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
            >
              <GitBranch size={14} aria-hidden="true" /> Repository
            </a>
          </div>
        </div>
      </div>
    </article>
  )
}

export default function Projects({ state, onRetry }: { state: ProjectsState; onRetry: () => void }) {
  if (state.status === 'loading') return <LoadingGrid label="Loading projects" />
  if (state.status === 'error') return <ErrorPanel message={state.message} onRetry={onRetry} />
  if (state.projects.length === 0) return <EmptyPanel />

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {state.projects.map((p) => (
        <ProjectCard key={p.id} project={p} />
      ))}
    </div>
  )
}
