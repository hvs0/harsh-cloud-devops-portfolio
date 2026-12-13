import { Activity, AlertTriangle, Boxes, Cloud, ExternalLink, GitBranch, ArrowRight, ShieldCheck } from 'lucide-react'
import type { Accent, Project, ProjectStatus } from '../types'
import type { ProjectsState } from '../useProjects'

const iconMap = { Boxes, Cloud, Activity, ShieldCheck }

const accentClasses: Record<Accent, { bar: string; icon: string }> = {
  sky: { bar: 'bg-sky-400', icon: 'text-sky-300 bg-sky-400/10' },
  amber: { bar: 'bg-amber-400', icon: 'text-amber-300 bg-amber-400/10' },
  violet: { bar: 'bg-violet-400', icon: 'text-violet-300 bg-violet-400/10' },
  emerald: { bar: 'bg-emerald-400', icon: 'text-emerald-300 bg-emerald-400/10' },
}

const statusClasses: Record<ProjectStatus['label'], string> = {
  Implemented: 'border-line text-muted',
  Tested: 'border-sky-400/40 text-sky-300',
  Verified: 'border-violet-400/40 text-violet-300',
  Deployed: 'border-emerald-400/40 text-emerald-300',
}

function SkeletonCard() {
  return (
    <div className="animate-pulse rounded-lg border border-line bg-panel p-6">
      <div className="mb-4 h-10 w-10 rounded-md bg-line" />
      <div className="mb-3 h-5 w-2/3 rounded bg-line" />
      <div className="mb-2 h-3 w-full rounded bg-line" />
      <div className="mb-6 h-3 w-4/5 rounded bg-line" />
      <div className="h-16 rounded bg-line/60" />
    </div>
  )
}

function ProjectCard({ project }: { project: Project }) {
  const Icon = iconMap[project.icon]
  const accent = accentClasses[project.accent]

  return (
    <article className="relative flex min-w-0 flex-col overflow-hidden rounded-lg border border-line bg-panel">
      <div className={`h-1 w-full ${accent.bar}`} />
      <div className="flex flex-1 flex-col gap-5 p-6">
        <header className="flex items-start gap-4">
          <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-md ${accent.icon}`}>
            <Icon size={20} aria-hidden="true" />
          </span>
          <div>
            <h3 className="text-lg font-semibold text-ink">{project.name}</h3>
            <p className="mt-1 text-sm leading-relaxed text-muted">{project.summary}</p>
          </div>
        </header>

        <div>
          <h4 className="mb-2 font-mono text-xs uppercase tracking-wider text-muted">Architecture</h4>
          <ol className="flex flex-wrap items-center gap-1.5 font-mono text-xs text-ink" aria-label="Architecture preview">
            {project.architecture.map((node, i) => (
              <li key={node} className="flex items-center gap-1.5">
                <span className="rounded border border-line bg-canvas px-2 py-1">{node}</span>
                {i < project.architecture.length - 1 && <ArrowRight size={12} className="text-muted" aria-hidden="true" />}
              </li>
            ))}
          </ol>
        </div>

        <div>
          <h4 className="mb-2 font-mono text-xs uppercase tracking-wider text-muted">Stack</h4>
          <ul className="flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <li key={tech} className="rounded-full border border-line px-2.5 py-0.5 text-xs text-muted">
                {tech}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-2 font-mono text-xs uppercase tracking-wider text-muted">Status</h4>
          <ul className="space-y-2">
            {project.statuses.map((s) => (
              <li key={s.label} className="flex flex-wrap items-start gap-x-3 gap-y-1 text-sm">
                <span className={`rounded border px-2 py-0.5 font-mono text-xs ${statusClasses[s.label]}`}>{s.label}</span>
                <span className="text-muted">{s.note}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-muted">{project.deployment}</p>
        </div>

        <footer className="mt-auto flex flex-wrap gap-3 border-t border-line pt-4 text-sm">
          <a
            href={project.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md border border-line px-3 py-1.5 text-ink transition hover:border-accent hover:text-accent"
          >
            <GitBranch size={14} aria-hidden="true" /> Repository
          </a>
          {project.dashboard && (
            <a
              href={project.dashboard.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-emerald-400/40 px-3 py-1.5 text-emerald-300 transition hover:bg-emerald-400/10"
            >
              <ExternalLink size={14} aria-hidden="true" /> Live dashboard
              <span className="ml-1 font-mono text-xs text-muted">
                HTTP {project.dashboard.httpStatus} on {project.dashboard.checkedAt}
              </span>
            </a>
          )}
        </footer>
      </div>
    </article>
  )
}

export default function Projects({ state, onRetry }: { state: ProjectsState; onRetry: () => void }) {
  if (state.status === 'loading') {
    return (
      <div className="grid gap-6 md:grid-cols-2" aria-busy="true" aria-label="Loading projects">
        {Array.from({ length: 4 }, (_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    )
  }

  if (state.status === 'error') {
    return (
      <div role="alert" className="flex flex-col items-start gap-4 rounded-lg border border-amber-400/40 bg-panel p-6">
        <div className="flex items-center gap-2 text-amber-300">
          <AlertTriangle size={18} aria-hidden="true" />
          <span className="font-semibold">Could not load the project list.</span>
        </div>
        <p className="font-mono text-sm text-muted">{state.message}</p>
        <button
          type="button"
          onClick={onRetry}
          className="rounded-md border border-line px-3 py-1.5 text-sm text-ink transition hover:border-accent hover:text-accent"
        >
          Retry
        </button>
      </div>
    )
  }

  if (state.projects.length === 0) {
    return <p className="rounded-lg border border-line bg-panel p-6 text-muted">No projects are listed yet.</p>
  }

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {state.projects.map((p) => (
        <ProjectCard key={p.id} project={p} />
      ))}
    </div>
  )
}
