import { useEffect, useState, type ReactNode } from 'react'
import { ArrowDown, ArrowUpRight, Code2, GitBranch, Moon, Sun, Cloud, Boxes, Activity, ShieldCheck } from 'lucide-react'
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
    <section id={id} aria-labelledby={`${id}-title`} className="section-shell scroll-mt-32 border-t border-line py-14 sm:py-18 sm:scroll-mt-24">
      <div className="portfolio-container mx-auto max-w-6xl px-5 sm:px-6">
        <p className="section-kicker font-mono text-xs uppercase tracking-[0.14em] text-accent">{eyebrow}</p>
        <h2 id={`${id}-title`} className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          {title}
        </h2>
        {intro && <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted">{intro}</p>}
        <div className="mt-8">{children}</div>
      </div>
    </section>
  )
}

export default function App() {
  const [reloadKey, setReloadKey] = useState(0)
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try { return localStorage.getItem('hvs0-portfolio-theme') === 'light' ? 'light' : 'dark' } catch { return 'dark' }
  })
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('hvs0-portfolio-theme', theme) } catch { /* appearance only */ }
  }, [theme])
  const projectsState = useProjects(reloadKey)
  const retry = () => setReloadKey((k) => k + 1)
  const checkedDashboards =
    projectsState.status === 'ready' ? projectsState.projects.filter((p) => ['live', 'preview'].includes(dashboardState(p.dashboard))) : []

  return (
    <div className="min-h-screen">
      <a href="#top" className="skip-link">Skip to content</a>
      <header className="portfolio-header sticky top-0 z-20 border-b border-line">
        <nav className="portfolio-nav mx-auto max-w-6xl px-5 sm:px-6" aria-label="Main">
          <a href="#top" className="portfolio-brand font-mono" aria-label="Harsh portfolio home">
            <span className="brand-mark" aria-hidden="true">H<span>.</span></span>
            <span>harsh<span className="text-accent"> / </span>portfolio</span>
          </a>
          <ul className="nav-links text-sm text-muted">
            {navItems.map((item) => (
              <li key={item.href}><a className="transition hover:text-ink" href={item.href}>{item.label}</a></li>
            ))}
          </ul>
          <button type="button" className="theme-toggle" aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
            {theme === 'dark' ? <Sun size={19} aria-hidden="true" /> : <Moon size={19} aria-hidden="true" />}
          </button>
        </nav>
      </header>

      <main id="top" tabIndex={-1}>
        <section className="hero-shell" aria-labelledby="hero-title">
          <div className="mx-auto max-w-6xl px-5 sm:px-6">
            <div className="hero-grid">
              <div>
                <p className="hero-kicker font-mono"><span className="kicker-dot" aria-hidden="true" /> Harsh · hvs0 / Engineering portfolio</p>
                <h1 id="hero-title" className="hero-title">Cloud systems<span>.</span><br/>Built with intent.</h1>
                <p className="hero-role">Cloud · DevOps · SRE · Platform Engineering</p>
                <p className="hero-copy">I build infrastructure as code, GitOps delivery, security gates and observability for cloud services. Explore the implementation, architecture and recorded proof behind four independent projects.</p>
                <div className="hero-actions">
                  <a href="#projects" className="action-primary">Explore projects <ArrowDown size={16} aria-hidden="true" /></a>
                  <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="action-secondary"><Code2 size={17} aria-hidden="true" /> GitHub profile <ArrowUpRight size={15} aria-hidden="true" /></a>
                </div>
                <div className="hero-meta" aria-label="Portfolio technology areas">
                  <span><Cloud size={15} aria-hidden="true" /> AWS &amp; IaC</span><span><Boxes size={15} aria-hidden="true" /> Kubernetes</span><span><ShieldCheck size={15} aria-hidden="true" /> DevSecOps</span><span><Activity size={15} aria-hidden="true" /> SRE</span>
                </div>
              </div>
              <aside aria-labelledby="where-title" className="evidence-card">
                <div className="evidence-top"><div><p className="font-mono text-xs text-muted">RECORDED IMPLEMENTATION</p><h2 id="where-title">Where things run</h2></div><span className="evidence-tag">Evidence, not telemetry</span></div>
                <dl className="evidence-metrics">
                  <div><dt>Project repositories</dt><dd>{projectsState.status === 'ready' ? projectsState.projects.length : '—'}</dd></div>
                  <div><dt>Hosted interfaces checked</dt><dd>{projectsState.status === 'ready' ? checkedDashboards.length : '—'}</dd></div>
                </dl>
                <dl className="evidence-lanes">
                  <div><span className="evidence-icon"><Cloud size={22} aria-hidden="true" /></span><div><dt>Deployed evidence</dt><dd>AWS infrastructure, ECR and Lambda inventory API in ap-southeast-1; GitHub Actions gates.</dd></div></div>
                  <div><span className="evidence-icon local"><Boxes size={22} aria-hidden="true" /></span><div><dt>Local lab evidence</dt><dd>Kubernetes (kind), ArgoCD, Prometheus, Grafana and Loki, verified locally.</dd></div></div>
                </dl>
                <a href="#proof" className="evidence-link">Inspect repositories &amp; checked links <ArrowUpRight size={15} aria-hidden="true" /></a>
                <p className="evidence-note">The dashboard connection and HTTP dates below are recorded checks, not live health guarantees.</p>
              </aside>
            </div>
            <div className="delivery-strip" aria-label="Engineering toolchain">
              <span className="delivery-title font-mono">ENGINEERING TOOLCHAIN</span>
              {['Code','Security gates','Terraform + Ansible','ArgoCD','Observability','Outage drill'].map((label, i) => <span className="delivery-step" key={label}>{i > 0 && <span aria-hidden="true">·</span>}{label}</span>)}
            </div>
          </div>
        </section>

        <Section
          id="projects"
          eyebrow="01 · Projects"
          title="Selected engineering projects"
          intro="Four independent repositories — inspect the implementation, recorded outcomes and hosted interfaces where available."
        >
          <Projects state={projectsState} onRetry={retry} />
        </Section>

        <Section
          id="project-pages"
          eyebrow="02 · Project pages"
          title="Inside the systems"
          intro="Architecture, stack, implementation highlights and project demonstrations."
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

        <Section id="highlights" eyebrow="04 · Highlights" title="Engineering decisions" intro="Design choices backed by the project implementations and recorded verification.">
          <dl className="grid gap-5 md:grid-cols-2">
            {highlights.map((h) => (
              <div key={h.title} className="surface-card rounded-lg border border-line bg-panel p-6">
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
              <div key={group.category} className="surface-card rounded-lg border border-line bg-panel p-6">
                <h3 className="font-mono text-xs uppercase tracking-wider text-muted">{group.category}</h3>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <li key={item} className="skill-chip rounded border border-line bg-canvas px-2 py-1 text-xs text-ink">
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
          intro="Source repositories and hosted dashboard interfaces. Screenshots of this page are in the repository's docs folder."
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
                    {['live', 'preview'].includes(dashboardState(p.dashboard)) && p.dashboard && (
                      <a className="text-accent hover:underline" href={p.dashboard.url} target="_blank" rel="noopener noreferrer">
                        {dashboardState(p.dashboard) === 'preview' ? 'Dashboard preview' : 'View dashboard'}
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

      <footer className="portfolio-footer border-t border-line py-10">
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
