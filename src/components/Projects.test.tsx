import { describe, expect, it, vi } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Projects from './Projects'
import ProjectPages from './ProjectPages'
import type { Project } from '../types'
import type { ProjectsState } from '../useProjects'
import projectsFile from '../../public/projects.json'

const realProjects = projectsFile.projects as Project[]

const fixture: Project[] = [
  {
    id: 'live',
    name: 'Fixture live project',
    icon: 'Cloud',
    accent: 'amber',
    repo: 'https://example.com/live',
    summary: 'Summary for the live fixture.',
    stack: ['Terraform'],
    architecture: ['A', 'B'],
    statuses: [
      { label: 'Implemented', note: 'Code in repo' },
      { label: 'Live', note: 'Running' },
    ],
    details: ['Detail one for the live fixture.'],
    limits: ['Limit one for the live fixture.'],
    deployment: 'Deployed for the test.',
    screenshot: null,
    dashboard: { url: 'https://example.com/dash', checkedAt: '2026-12-13', httpStatus: 200, connected: true, shows: 'Fixture data' },
  },
  {
    id: 'down',
    name: 'Fixture down project',
    icon: 'Activity',
    accent: 'violet',
    repo: 'https://example.com/down',
    summary: 'Summary for the down fixture.',
    stack: ['Prometheus'],
    architecture: ['X'],
    statuses: [{ label: 'Local only', note: 'Checked locally' }],
    details: [],
    limits: [],
    deployment: 'Local only.',
    screenshot: null,
    dashboard: { url: 'https://example.com/broken', checkedAt: '2026-12-13', httpStatus: 503, connected: false, shows: 'Fixture' },
  },
  {
    id: 'none',
    name: 'Fixture no dashboard',
    icon: 'Boxes',
    accent: 'sky',
    repo: 'https://example.com/none',
    summary: 'Summary for the no dashboard fixture.',
    stack: ['Helm'],
    architecture: ['Y'],
    statuses: [{ label: 'Implemented', note: 'Chart in repo' }],
    details: [],
    limits: [],
    deployment: 'Local only.',
    screenshot: null,
    dashboard: null,
  },
]

const ready = (projects: Project[]): ProjectsState => ({ status: 'ready', projects })

describe('Projects list rendering', () => {
  it('renders one card per project with its name and summary', () => {
    render(<Projects state={ready(fixture)} onRetry={() => {}} />)
    expect(screen.getAllByRole('article')).toHaveLength(3)
    expect(screen.getByRole('heading', { name: 'Fixture live project' })).toBeInTheDocument()
    expect(screen.getByText('Summary for the live fixture.')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Fixture no dashboard' })).toBeInTheDocument()
  })

  it('renders the real projects.json with four cards', () => {
    render(<Projects state={ready(realProjects)} onRetry={() => {}} />)
    expect(screen.getAllByRole('article')).toHaveLength(4)
    for (const p of realProjects) {
      expect(screen.getByRole('heading', { name: p.name })).toBeInTheDocument()
    }
  })

  it('shows a live link only for the AWS and DevSecOps dashboards in the real data', () => {
    render(<Projects state={ready(realProjects)} onRetry={() => {}} />)
    const live = screen.getAllByRole('link', { name: /Live dashboard/ })
    expect(live).toHaveLength(2)
    expect(live.map((a) => a.getAttribute('href'))).toEqual([
      'https://aws-infra-dashboard.vercel.app',
      'https://devsecops-dashboard.vercel.app',
    ])
    expect(screen.getAllByText('Dashboard: Not deployed yet')).toHaveLength(1)
  })

  it('does not present the SRE hosted page as live', () => {
    render(<Projects state={ready(realProjects)} onRetry={() => {}} />)
    const card = screen.getByRole('article', { name: 'SRE Observability Platform' })
    expect(within(card).queryByRole('link', { name: /Live dashboard/ })).not.toBeInTheDocument()
    expect(within(card).getByText('Hosted page: NOT CONNECTED')).toBeInTheDocument()
  })

  it('links each card to its project page anchor and repository', () => {
    render(<Projects state={ready(fixture)} onRetry={() => {}} />)
    const card = screen.getByRole('article', { name: 'Fixture live project' })
    expect(within(card).getByRole('link', { name: /Project details/ })).toHaveAttribute('href', '#project-live')
    expect(within(card).getByRole('link', { name: /Repository/ })).toHaveAttribute('href', 'https://example.com/live')
  })
})

describe('Status labels', () => {
  it('renders each status label on its card', () => {
    render(<Projects state={ready(fixture)} onRetry={() => {}} />)
    const list = screen.getByRole('list', { name: 'Fixture live project status' })
    expect(within(list).getByText('Implemented')).toBeInTheDocument()
    expect(within(list).getByText('Live')).toBeInTheDocument()
  })

  it('uses the status label colour class for Live', () => {
    render(<Projects state={ready(fixture)} onRetry={() => {}} />)
    const list = screen.getByRole('list', { name: 'Fixture live project status' })
    expect(within(list).getByText('Live').className).toContain('text-emerald-300')
  })

  it('does not call a dashboard live when its check returned a non-200 status', () => {
    render(<Projects state={ready(fixture)} onRetry={() => {}} />)
    const card = screen.getByRole('article', { name: 'Fixture down project' })
    expect(within(card).queryByRole('link', { name: /Live dashboard/ })).not.toBeInTheDocument()
    expect(within(card).getByText('Dashboard returned HTTP 503 on 2026-12-13')).toBeInTheDocument()
  })

  it('shows Not deployed yet and no live link when there is no dashboard', () => {
    render(<Projects state={ready(fixture)} onRetry={() => {}} />)
    const card = screen.getByRole('article', { name: 'Fixture no dashboard' })
    expect(within(card).getByText('Dashboard: Not deployed yet')).toBeInTheDocument()
    expect(within(card).queryByRole('link', { name: /Live dashboard/ })).not.toBeInTheDocument()
  })
})

describe('Loading, error and empty states', () => {
  it('shows skeleton placeholders while loading', () => {
    render(<Projects state={{ status: 'loading' }} onRetry={() => {}} />)
    expect(screen.getByLabelText('Loading projects')).toHaveAttribute('aria-busy', 'true')
    expect(screen.getAllByTestId('skeleton')).toHaveLength(4)
    expect(screen.queryByRole('article')).not.toBeInTheDocument()
  })

  it('shows the error message and calls onRetry when Retry is clicked', async () => {
    const onRetry = vi.fn()
    render(<Projects state={{ status: 'error', message: 'HTTP 500' }} onRetry={onRetry} />)
    const alert = screen.getByRole('alert')
    expect(within(alert).getByText('Could not load the project list.')).toBeInTheDocument()
    expect(within(alert).getByText('HTTP 500')).toBeInTheDocument()
    await userEvent.click(within(alert).getByRole('button', { name: 'Retry' }))
    expect(onRetry).toHaveBeenCalledTimes(1)
  })

  it('shows the empty message when the list has no projects', () => {
    render(<Projects state={ready([])} onRetry={() => {}} />)
    expect(screen.getByText('No projects are listed yet.')).toBeInTheDocument()
    expect(screen.queryByRole('article')).not.toBeInTheDocument()
  })
})

describe('Project pages', () => {
  it('renders one page section per project with a stable anchor id', () => {
    render(<ProjectPages state={ready(realProjects)} onRetry={() => {}} />)
    for (const p of realProjects) {
      expect(document.getElementById(`project-${p.id}`)).not.toBeNull()
    }
    expect(document.querySelectorAll('article[id^="project-"]')).toHaveLength(4)
  })

  it('shows the honest dashboard state on each page', () => {
    render(<ProjectPages state={ready(realProjects)} onRetry={() => {}} />)
    expect(screen.getAllByText('Dashboard: Not deployed yet')).toHaveLength(1)
    expect(screen.getAllByRole('link', { name: /Live dashboard/ })).toHaveLength(2)
    expect(screen.getByText('Hosted page: NOT CONNECTED')).toBeInTheDocument()
  })

  it('gives each project its own details and limits', () => {
    render(<ProjectPages state={ready(realProjects)} onRetry={() => {}} />)
    for (const p of realProjects) {
      const page = document.getElementById(`project-${p.id}`)!
      expect(within(page).getByText(p.limits[0])).toBeInTheDocument()
      expect(within(page).getByText(p.details[0])).toBeInTheDocument()
    }
  })

  it('shows a screenshot only for projects that have one', () => {
    render(<ProjectPages state={ready(realProjects)} onRetry={() => {}} />)
    expect(document.querySelectorAll('article img')).toHaveLength(3)
  })

  it('shows loading and error states', () => {
    const { unmount } = render(<ProjectPages state={{ status: 'loading' }} onRetry={() => {}} />)
    expect(screen.getByLabelText('Loading project pages')).toBeInTheDocument()
    unmount()
    render(<ProjectPages state={{ status: 'error', message: 'Network down' }} onRetry={() => {}} />)
    expect(screen.getByRole('alert')).toHaveTextContent('Network down')
  })
})
