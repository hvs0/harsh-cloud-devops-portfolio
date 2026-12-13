import { ArrowRight, GitBranch } from 'lucide-react'
import type { Project } from '../types'
import type { ProjectsState } from '../useProjects'
import { statusClasses } from '../status'
import DashboardStatus from './DashboardStatus'
import { accentClasses, iconMap } from './Projects'
import { EmptyPanel, ErrorPanel, LoadingGrid } from './ProjectsState'

function ProjectPage({ project }: { project: Project }) {
  const Icon = iconMap[project.icon]
  const accent = accentClasses[project.accent]

  return (
    <article id={`project-${project.id}`} aria-labelledby={`page-${project.id}`} className="scroll-mt-32 sm:scroll-mt-24">
      <div className="rounded-lg border border-line bg-panel">
        <div className={`h-1 w-full rounded-t-lg ${accent.bar}`} />
        <div className="grid gap-10 p-6 sm:p-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="min-w-0">
            <div className="flex items-center gap-3">
              <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-md ${accent.icon}`}>
                <Icon size={20} aria-hidden="true" />
              </span>
              <h3 id={`page-${project.id}`} className="text-xl font-semibold text-ink sm:text-2xl">
                {project.name}
              </h3>
            </div>
            <p className="mt-5 leading-relaxed text-muted">{project.summary}</p>

            <h4 className="mt-8 font-mono text-xs uppercase tracking-wider text-muted">What it does</h4>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted">
              {project.details.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <h4 className="mt-8 font-mono text-xs uppercase tracking-wider text-muted">Architecture</h4>
            <ol className="mt-3 flex flex-wrap items-center gap-1.5 font-mono text-xs text-ink" aria-label="Architecture">
              {project.architecture.map((node, i) => (
                <li key={node} className="flex items-center gap-1.5">
                  <span className="rounded border border-line bg-canvas px-2 py-1">{node}</span>
                  {i < project.architecture.length - 1 && (
                    <ArrowRight size={12} className="text-muted" aria-hidden="true" />
                  )}
                </li>
              ))}
            </ol>

            <h4 className="mt-8 font-mono text-xs uppercase tracking-wider text-muted">Stack</h4>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <li key={tech} className="rounded-full border border-line px-2.5 py-0.5 text-xs text-muted">
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex min-w-0 flex-col gap-6">
            <div>
              <h4 className="font-mono text-xs uppercase tracking-wider text-muted">Status</h4>
              <ul className="mt-3 space-y-3">
                {project.statuses.map((s) => (
                  <li key={s.label} className="flex flex-wrap items-start gap-x-3 gap-y-1 text-sm">
                    <span className={`rounded border px-2 py-0.5 font-mono text-xs ${statusClasses[s.label]}`}>
                      {s.label}
                    </span>
                    <span className="text-muted">{s.note}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-mono text-xs uppercase tracking-wider text-muted">Where it runs</h4>
              <p className="mt-3 text-sm leading-relaxed text-muted">{project.deployment}</p>
            </div>

            <div>
              <h4 className="font-mono text-xs uppercase tracking-wider text-muted">Limits</h4>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted">
                {project.limits.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-mono text-xs uppercase tracking-wider text-muted">Dashboard</h4>
              <div className="mt-3">
                <DashboardStatus dashboard={project.dashboard} />
              </div>
            </div>

            {project.screenshot && (
              <figure className="overflow-hidden rounded-md border border-line bg-canvas">
                <img
                  src={`${import.meta.env.BASE_URL}${project.screenshot.src}`}
                  alt={project.screenshot.alt}
                  width={1280}
                  height={800}
                  loading="lazy"
                  className="block h-auto w-full"
                />
                <figcaption className="border-t border-line px-3 py-2 text-xs text-muted">
                  {project.screenshot.caption}
                </figcaption>
              </figure>
            )}

            <div className="mt-auto border-t border-line pt-5">
              <a
                className="inline-flex items-center gap-1.5 rounded-md border border-line px-3 py-1.5 text-sm text-ink transition hover:border-accent hover:text-accent"
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
              >
                <GitBranch size={14} aria-hidden="true" /> Source repository
              </a>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}

export default function ProjectPages({ state, onRetry }: { state: ProjectsState; onRetry: () => void }) {
  if (state.status === 'loading') return <LoadingGrid label="Loading project pages" />
  if (state.status === 'error') return <ErrorPanel message={state.message} onRetry={onRetry} />
  if (state.projects.length === 0) return <EmptyPanel />

  return (
    <div className="flex flex-col gap-8">
      {state.projects.map((p) => (
        <ProjectPage key={p.id} project={p} />
      ))}
    </div>
  )
}
