import { useEffect, useState } from 'react'
import type { Project, ProjectsFile } from './types'

export type ProjectsState =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'ready'; projects: Project[] }

export function useProjects(reloadKey: number): ProjectsState {
  const [state, setState] = useState<ProjectsState>({ status: 'loading' })

  useEffect(() => {
    const controller = new AbortController()
    setState({ status: 'loading' })

    fetch(`${import.meta.env.BASE_URL}projects.json`, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.json() as Promise<ProjectsFile>
      })
      .then((data) => {
        if (!Array.isArray(data.projects)) throw new Error('Unexpected data format')
        setState({ status: 'ready', projects: data.projects })
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted) return
        setState({ status: 'error', message: err instanceof Error ? err.message : 'Unknown error' })
      })

    return () => controller.abort()
  }, [reloadKey])

  return state
}
