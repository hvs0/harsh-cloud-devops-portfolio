import { useState, type ReactNode } from 'react'
import { ArrowDown, ArrowUpRight, Code2, GitBranch } from 'lucide-react'
import { GITHUB_URL, highlights, skillGroups } from './content'
import { useProjects } from './useProjects'
import Projects from './components/Projects'
import Architecture from './components/Architecture'

function Section({ id, title, intro, children }: { id: string; title: string; intro?: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line py-16">
      <div className="mx-auto max-w-6xl px-6">
        <p className="font-mono text-xs uppercase tracking-widest text-accent">{id}</p>
        <h2 id={`${id}-title`} className="mt-2 text-2xl font-semibold text-ink sm:text-3xl">
          {title}
        </h2>
        {intro && <p className="mt-3 max-w-3xl text-muted">{intro}</p>}
        <div className="mt-10">{children}</div>
      </div>
    </section>
  )
}

export default function App() {
  const [reloadKey, setReloadKey] = useState(0)
  const projectsState = useProjects(reloadKey)

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-10 border-b border-line bg-canvas/90 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3" aria-label="Main">
          <a href="#top" className="font-mono text-sm font-semibold text-ink">
            hvs0<span className="text-accent">.</span>portfolio
          </a>
          <ul className="flex min-w-0 gap-3 text-xs text-muted sm:gap-6 sm:text-sm">
            <li><a className="hover:text-ink" href="#projects">Projects</a></li>
            <li className="hidden sm:block"><a className="hover:text-ink" href="#architecture">Architecture</a></li>
            <li className="hidden sm:block"><a className="hover:text-ink" href="#highlights">Highlights</a></li>
            <li><a className="hover:text-ink" href="#skills">Skills</a></li>
            <li><a className="hover:text-ink" href="#proof">Proof</a></li>
          </ul>
        </nav>
      </header>

      <main id="top">
        <section className="mx-auto max-w-6xl px-6 pb-20 pt-20 sm:pt-28" aria-labelledby="hero-title">
          <p className="font-mono text-sm text-accent">Cloud / DevOps / SRE / Platform Engineering</p>
          <h1 id="hero-title" className="mt-4 text-4xl font-bold tracking-tight text-ink sm:text-6xl">
            Harsh
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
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
          <pre className="mt-14 overflow-x-auto rounded-lg border border-line bg-panel p-5 font-mono text-xs leading-6 text-muted sm:text-sm">
            <span className="text-accent">$</span> code {'->'} security gates {'->'} terraform + ansible {'->'} argocd {'->'} prometheus / grafana / loki {'->'} outage drill
          </pre>
        </section>

        <Section
          id="projects"
          title="Projects"
          intro="Each project lives in its own repository. Status is stated as it is: where a project runs, and what has been checked."
        >
          <Projects state={projectsState} onRetry={() => setReloadKey((k) => k + 1)} />
        </Section>

        <Section
          id="architecture"
          title="Architecture overview"
          intro="How a change moves from source control to deployment and incident response."
        >
          <Architecture />
        </Section>

        <Section id="highlights" title="Engineering highlights" intro="What the repositories implement, and nothing beyond that.">
          <dl className="grid gap-4 md:grid-cols-2">
            {highlights.map((h) => (
              <div key={h.title} className="rounded-lg border border-line bg-panel p-5">
                <dt className="flex items-center gap-2 font-semibold text-ink">
                  <GitBranch size={15} className="text-accent" aria-hidden="true" /> {h.title}
                </dt>
                <dd className="mt-2 text-sm leading-relaxed text-muted">{h.body}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="skills" title="Technical skills" intro="Only technologies used in these repositories.">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((group) => (
              <div key={group.category} className="rounded-lg border border-line bg-panel p-5">
                <h3 className="font-mono text-xs uppercase tracking-wider text-muted">{group.category}</h3>
                <ul className="mt-3 flex flex-wrap gap-1.5">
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
          title="Proof of work"
          intro="Source repositories and the live URL that has been checked. Screenshots are not included in this build."
        >
          {projectsState.status === 'ready' ? (
            <ul className="divide-y divide-line rounded-lg border border-line bg-panel">
              {projectsState.projects.map((p) => (
                <li key={p.id} className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 text-sm">
                  <span className="text-ink">{p.name}</span>
                  <span className="flex flex-wrap gap-4">
                    <a className="text-accent hover:underline" href={p.repo} target="_blank" rel="noopener noreferrer">
                      Repository
                    </a>
                    {p.dashboard && (
                      <a
                        className="text-accent hover:underline"
                        href={p.dashboard.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Live dashboard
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
              <button type="button" className="text-accent hover:underline" onClick={() => setReloadKey((k) => k + 1)}>
                Retry
              </button>
            </p>
          )}
        </Section>
      </main>

      <footer className="border-t border-line py-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 text-sm text-muted">
          <span>Harsh (hvs0)</span>
          <a className="hover:text-ink" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
            github.com/hvs0
          </a>
        </div>
      </footer>
    </div>
  )
}
