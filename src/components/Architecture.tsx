import { architectureStages } from '../content'

export default function Architecture() {
  return (
    <div>
      <p className="mb-6 max-w-3xl text-sm text-muted">
        The stages run in order, from a commit to an incident drill. The AWS stage is the only one running on public
        infrastructure. The Kubernetes and observability stages are verified on a local kind cluster.
      </p>
      <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {architectureStages.map((stage, i) => (
          <li key={stage.title} className="rounded-lg border border-line bg-panel p-5">
            <div className="mb-3 flex items-center justify-between gap-3">
              <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, '0')}</span>
              <span className="rounded border border-line px-2 py-0.5 font-mono text-[11px] text-muted">
                {stage.environment}
              </span>
            </div>
            <h3 className="font-semibold text-ink">{stage.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{stage.detail}</p>
            <p className="mt-3 font-mono text-xs text-muted">Project: {stage.project}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}
