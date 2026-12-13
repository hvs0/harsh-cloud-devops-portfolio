import { useState, type ReactNode } from 'react'
import { ArrowDown, ArrowUpRight, Code2, GitBranch } from 'lucide-react'
import { GITHUB_URL, highlights, skillGroups } from './content'
import { dashboardState } from './status'
import { useProjects } from './useProjects'
import Projects from './components/Projects'
import ProjectPages from './components/ProjectPages'
import Architecture from './components/Architecture'

const navItems = [
  { href: '#projects', label: 'Projects' },
  { href: '#project-pages', label: 'Project pages' },
  { href: '#architecture', label: 'Architecture' },
  { href: '#highlights', label: 'Highlights' },
  { href: '#skills', label: 'Skills' },
  { href: '#proof', label: 'Proof' },
]

function Section({
  id,
  eyebrow,
  title,
  intro,
  children,
}: {
  id: string
  eyebrow: string
  title: string
  intro?: string
  children: ReactNode
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-32 border-t border-line py-20 sm:scroll-mt-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">{eyebrow}</p>
        <h2 id={`${id}-title`} className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          {title}
        </h2>
        {intro && <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted">{intro}</p>}
        <div className="mt-12">{children}</div>
      </div>
    </section>
  )
}

export default function App() {
  const [reloadKey, setReloadKey] = useState(0)
  const projectsState = useProjects(reloadKey)
  const retry = () => setReloadKey((k) => k + 1)
  const liveCount =
    projectsState.status === 'ready' ? projectsState.projects.filter((p) => dashboardState(p.dashboard) === 'live').length : 0
  const notConnectedCount =
    projectsState.status === 'ready'
      ? projectsState.projects.filter((p) => dashboardState(p.dashboard) === 'not-connected').length
      : 0

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-20 border-b border-line bg-canvas/90 backdrop-blur supports-[backdrop-filter]:bg-canvas/75">
        <nav className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6" aria-label="Main">
          <a href="#top" className="font-mono text-sm font-semibold text-ink">
            hvs0<span className="text-accent">.</span>portfolio
          </a>
          <ul className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted">
            {navItems.map((item) => (
              <li key={item.href}>
                <a className="transition hover:text-ink" href={item.href}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main id="top">
        <section className="mx-auto max-w-6xl px-5 pb-20 pt-16 sm:px-6 sm:pt-24" aria-labelledby="hero-title">
          <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
            <div>
              <p className="font-mono text-sm text-accent">Cloud / DevOps / SRE / Platform Engineering</p>
              <h1 id="hero-title" className="mt-4 text-5xl font-bold tracking-tight text-ink sm:text-7xl">
                Harsh
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
                I build infrastructure as code, GitOps delivery, security gates and observability for cloud services.
                Four linked projects, each in its own repository, show how the pieces fit together.
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-canvas transition hover:bg-sky-300"
                >
                  Explore projects <ArrowDown size={16} aria-hidden="true" />
                </a>
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-line px-5 py-2.5 text-sm font-semibold text-ink transition hover:border-accent hover:text-accent"
                >
                  <Code2 size={16} aria-hidden="true" /> GitHub profile <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            </div>

            <aside aria-labelledby="where-title" className="rounded-lg border border-line bg-panel p-6">
              <h2 id="where-title" className="font-mono text-xs uppercase tracking-wider text-muted">
                Where things run
              </h2>
              <dl className="mt-5 space-y-5 text-sm">
                <div>
                  <dt className="font-semibold text-emerald-300">Deployed</dt>
                  <dd className="mt-1 leading-relaxed text-muted">
                    AWS resources managed by Terraform in ap-southeast-1, a read-only inventory Lambda and its dashboard on Vercel.
                    GitHub Actions security gates run on each push.
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-sky-300">Local only</dt>
                  <dd className="mt-1 leading-relaxed text-muted">
                    Kubernetes (kind), ArgoCD, Prometheus, Grafana and Loki on a local kind cluster. Not always-on.
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-amber-300">Not public</dt>
                  <dd className="mt-1 leading-relaxed text-muted">
                    The k3s status API, ArgoCD, Prometheus, Grafana and the Kubernetes API. The SRE hosted dashboard is up but
                    shows NOT CONNECTED.
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-ink">Public dashboards</dt>
                  <dd className="mt-1 leading-relaxed text-muted">
                    {`${liveCount} live with data (HTTP 200 on the last check). ${notConnectedCount} answers but shows NOT CONNECTED. The others are not deployed yet.`}
                  </dd>
                </div>
              </dl>
            </aside>
          </div>

          <pre className="mt-14 overflow-x-auto rounded-lg border border-line bg-panel p-5 font-mono text-xs leading-6 text-muted sm:text-sm">
            <span className="text-accent">$</span> code {'->'} security gates {'->'} terraform + ansible {'->'} argocd {'->'} prometheus / grafana / loki {'->'} outage drill
          </pre>
        </section>

        <Section
          id="projects"
          eyebrow="01 · Projects"
          title="Four projects, stated as they are"
          intro="Each project lives in its own repository. Status labels are the ones recorded for each project. A dashboard is shown as live only when its last check returned HTTP 200 and it has data."
        >
          <Projects state={projectsState} onRetry={retry} />
        </Section>

        <Section
          id="project-pages"
          eyebrow="02 · Project pages"
          title="Project details"
          intro="What each project does, its limits, architecture, stack and dashboard state. Where a project has no public dashboard, it says so."
        >
          <ProjectPages state={projectsState} onRetry={retry} />
        </Section>

        <Section
          id="architecture"
          eyebrow="03 · Architecture"
          title="From commit to running system"
          intro="Two paths: the delivery path takes a change from GitHub through the security gates to AWS, and the GitOps path runs on a local kind cluster. Each stage carries its real status."
        >
          <Architecture />
        </Section>

        <Section id="highlights" eyebrow="04 · Highlights" title="Engineering highlights" intro="What the repositories implement, and nothing beyond that.">
          <dl className="grid gap-5 md:grid-cols-2">
            {highlights.map((h) => (
              <div key={h.title} className="rounded-lg border border-line bg-panel p-6">
                <dt className="flex items-center gap-2 font-semibold text-ink">
                  <GitBranch size={15} className="text-accent" aria-hidden="true" /> {h.title}
                </dt>
                <dd className="mt-3 text-sm leading-relaxed text-muted">{h.body}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="skills" eyebrow="05 · Skills" title="Technical skills" intro="Only technologies used in these repositories.">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((group) => (
              <div key={group.category} className="rounded-lg border border-line bg-panel p-6">
                <h3 className="font-mono text-xs uppercase tracking-wider text-muted">{group.category}</h3>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <li key={item} className="rounded border border-line bg-canvas px-2 py-1 text-xs text-ink">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section
          id="proof"
          eyebrow="06 · Proof"
          title="Repositories and checked links"
          intro="Source repositories and the dashboard links checked on 2026-12-14. Each link is labelled by what it actually shows."
        >
          {projectsState.status === 'ready' ? (
            <ul className="divide-y divide-line rounded-lg border border-line bg-panel">
              {projectsState.projects.map((p) => (
                <li key={p.id} className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 text-sm">
                  <span className="text-ink">{p.name}</span>
                  <span className="flex flex-wrap gap-4">
                    <a className="text-accent hover:underline" href={p.repo} target="_blank" rel="noopener noreferrer">
                      Repository
                    </a>
                    {dashboardState(p.dashboard) === 'live' && p.dashboard && (
                      <a className="text-accent hover:underline" href={p.dashboard.url} target="_blank" rel="noopener noreferrer">
                        Live dashboard (HTTP {p.dashboard.httpStatus})
                      </a>
                    )}
                    {dashboardState(p.dashboard) === 'not-connected' && p.dashboard && (
                      <a className="text-amber-300 hover:underline" href={p.dashboard.url} target="_blank" rel="noopener noreferrer">
                        Hosted page: NOT CONNECTED
                      </a>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          ) : projectsState.status === 'loading' ? (
            <div className="h-24 animate-pulse rounded-lg border border-line bg-panel" aria-label="Loading links" />
          ) : (
            <p className="text-sm text-muted">
              Links are unavailable because the project list failed to load.{' '}
              <button type="button" className="text-accent hover:underline" onClick={retry}>
                Retry
              </button>
            </p>
          )}
        </Section>
      </main>

      <footer className="border-t border-line py-10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 text-sm text-muted sm:px-6">
          <span>Harsh (hvs0)</span>
          <a className="hover:text-ink" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
            github.com/hvs0
          </a>
        </div>
      </footer>
    </div>
  )
}
