import { AlertTriangle } from 'lucide-react'

export function LoadingGrid({ label }: { label: string }) {
  return (
    <div className="grid gap-6 md:grid-cols-2" aria-busy="true" aria-label={label}>
      {Array.from({ length: 4 }, (_, i) => (
        <div key={i} className="animate-pulse rounded-lg border border-line bg-panel p-6" data-testid="skeleton">
          <div className="mb-4 h-10 w-10 rounded-md bg-line" />
          <div className="mb-3 h-5 w-2/3 rounded bg-line" />
          <div className="mb-2 h-3 w-full rounded bg-line" />
          <div className="h-3 w-4/5 rounded bg-line" />
        </div>
      ))}
    </div>
  )
}

export function ErrorPanel({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div role="alert" className="flex flex-col items-start gap-4 rounded-lg border border-amber-400/40 bg-panel p-6">
      <div className="flex items-center gap-2 text-amber-300">
        <AlertTriangle size={18} aria-hidden="true" />
        <span className="font-semibold">Could not load the project list.</span>
      </div>
      <p className="font-mono text-sm text-muted">{message}</p>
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

export function EmptyPanel() {
  return <p className="rounded-lg border border-line bg-panel p-6 text-muted">No projects are listed yet.</p>
}
