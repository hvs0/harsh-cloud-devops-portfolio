import { afterEach, describe, expect, it, vi } from 'vitest'
import { renderHook, waitFor } from '@testing-library/react'
import { useProjects } from './useProjects'

afterEach(() => {
  vi.unstubAllGlobals()
})

function stubFetch(impl: () => Promise<Response>) {
  const fn = vi.fn(impl)
  vi.stubGlobal('fetch', fn)
  return fn
}

describe('useProjects', () => {
  it('starts in the loading state', () => {
    stubFetch(() => new Promise<Response>(() => {}))
    const { result } = renderHook(() => useProjects(0))
    expect(result.current).toEqual({ status: 'loading' })
  })

  it('returns the project list when the file loads', async () => {
    const projects = [{ id: 'a', name: 'A' }]
    stubFetch(async () => new Response(JSON.stringify({ projects }), { status: 200 }))
    const { result } = renderHook(() => useProjects(0))
    await waitFor(() => expect(result.current.status).toBe('ready'))
    expect(result.current).toEqual({ status: 'ready', projects })
  })

  it('returns an empty list without an error when projects is empty', async () => {
    stubFetch(async () => new Response(JSON.stringify({ projects: [] }), { status: 200 }))
    const { result } = renderHook(() => useProjects(0))
    await waitFor(() => expect(result.current.status).toBe('ready'))
    expect(result.current).toEqual({ status: 'ready', projects: [] })
  })

  it('reports an HTTP error status', async () => {
    stubFetch(async () => new Response('nope', { status: 500 }))
    const { result } = renderHook(() => useProjects(0))
    await waitFor(() => expect(result.current.status).toBe('error'))
    expect(result.current).toEqual({ status: 'error', message: 'HTTP 500' })
  })

  it('reports a malformed payload', async () => {
    stubFetch(async () => new Response(JSON.stringify({ nope: true }), { status: 200 }))
    const { result } = renderHook(() => useProjects(0))
    await waitFor(() => expect(result.current.status).toBe('error'))
    expect(result.current).toEqual({ status: 'error', message: 'Unexpected data format' })
  })

  it('reports a network failure', async () => {
    stubFetch(async () => {
      throw new TypeError('Failed to fetch')
    })
    const { result } = renderHook(() => useProjects(0))
    await waitFor(() => expect(result.current.status).toBe('error'))
    expect(result.current).toEqual({ status: 'error', message: 'Failed to fetch' })
  })

  it('fetches again when the reload key changes', async () => {
    const fetchMock = stubFetch(async () => new Response(JSON.stringify({ projects: [] }), { status: 200 }))
    const { result, rerender } = renderHook(({ key }: { key: number }) => useProjects(key), {
      initialProps: { key: 0 },
    })
    await waitFor(() => expect(result.current.status).toBe('ready'))
    rerender({ key: 1 })
    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(2))
  })
})
