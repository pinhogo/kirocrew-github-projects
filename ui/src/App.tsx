import React, { useState, useEffect, useMemo, useCallback } from 'react'
import {
  FolderGit2,
  RefreshCw,
  Search,
  Columns,
  Plus,
  AlertCircle,
  AlertTriangle,
  ExternalLink,
  Layers,
} from 'lucide-react'
import { useAppApi, useNotify } from '@kirocrew/app-sdk'
import { GitHubTask, StatusOption, AvailableProject } from './types'
import { KanbanBoard } from './components/KanbanBoard'
import { TableView } from './components/TableView'
import { CreateTaskModal } from './components/CreateTaskModal'
import { TaskDetailModal } from './components/TaskDetailModal'
import { TaskAgentMenu, ColumnAgentMenu } from './components/AgentActionMenu'
import { SkeletonLoader } from './components/SkeletonLoader'
import { useI18n } from './i18n'

const DEFAULT_OWNER = ''
const DEFAULT_PROJECT_NUMBER = 0

// Fallback status order
const KNOWN_STATUS_ORDER = [
  'backlog',
  'to do',
  'todo',
  '1. execução de tasks',
  'in progress',
  '2. correção e revisão de código',
  'review',
  '3. testes, playground e documentação',
  'done',
  'completed',
  'freeze',
]

export default function App() {
  const api = useAppApi()
  const notify = useNotify()
  const { t } = useI18n()

  // Configuration & Navigation with LocalStorage Persistence
  const [owner, setOwner] = useState(() => {
    try {
      return localStorage.getItem('kiro_gh_owner') || DEFAULT_OWNER
    } catch {
      return DEFAULT_OWNER
    }
  })

  const [projectNumber, setProjectNumber] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('kiro_gh_project_num')
      const num = saved ? parseInt(saved, 10) : DEFAULT_PROJECT_NUMBER
      return Number.isFinite(num) && num > 0 ? num : DEFAULT_PROJECT_NUMBER
    } catch {
      return DEFAULT_PROJECT_NUMBER
    }
  })

  const [subView, setSubView] = useState<'board' | 'table'>(() => {
    try {
      return (localStorage.getItem('kiro_gh_subview') as 'board' | 'table') || 'board'
    } catch {
      return 'board'
    }
  })

  const [columnCount, setColumnCount] = useState<string>(() => {
    try {
      return localStorage.getItem('kiro_gh_col_count') || 'all'
    } catch {
      return 'all'
    }
  })

  const [activeColIndex, setActiveColIndex] = useState<number>(0)
  const [availableProjects, setAvailableProjects] = useState<AvailableProject[]>([])
  const [searchQuery, setSearchQuery] = useState('')

  // Data states
  const [tasks, setTasks] = useState<GitHubTask[]>([])
  const [statusOptions, setStatusOptions] = useState<StatusOption[]>([])
  const [projectTitle, setProjectTitle] = useState('GitHub Projects')
  const [projectUrl, setProjectUrl] = useState('')
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)
  const [isTruncated, setIsTruncated] = useState<boolean>(false)
  const [totalCount, setTotalCount] = useState<number>(0)

  // Create Modal & Detail Modal
  const [isCreateOpen, setIsCreateOpen] = useState(false)
  const [createInitialStatus, setCreateInitialStatus] = useState<string | undefined>()
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null)
  const [hiddenColumns, setHiddenColumns] = useState<string[]>([])

  useEffect(() => {
    if (!owner || projectNumber <= 0) {
      setHiddenColumns([])
      return
    }
    try {
      const raw = localStorage.getItem(`kiro_gh_hidden_${owner}_${projectNumber}`)
      setHiddenColumns(raw ? (JSON.parse(raw) as string[]) : [])
    } catch {
      setHiddenColumns([])
    }
  }, [owner, projectNumber])

  const persistHiddenColumns = (next: string[]) => {
    setHiddenColumns(next)
    if (!owner || projectNumber <= 0) return
    try {
      localStorage.setItem(`kiro_gh_hidden_${owner}_${projectNumber}`, JSON.stringify(next))
    } catch {}
  }

  const handleToggleHideColumn = (colName: string) => {
    const exists = hiddenColumns.includes(colName)
    persistHiddenColumns(
      exists ? hiddenColumns.filter((c) => c !== colName) : [...hiddenColumns, colName]
    )
  }

  const handleShowAllColumns = () => {
    persistHiddenColumns([])
  }

  const selectedTask = useMemo(
    () => (selectedTaskId ? tasks.find((item) => item.id === selectedTaskId) ?? null : null),
    [selectedTaskId, tasks]
  )

  // Persistence helpers
  const handleSelectProject = (num: number) => {
    setProjectNumber(num)
    try {
      localStorage.setItem('kiro_gh_project_num', String(num))
    } catch {}
    const proj = availableProjects.find((p) => p.number === num)
    if (proj) setProjectTitle(proj.title)
  }

  const handleSelectSubView = (view: 'board' | 'table') => {
    setSubView(view)
    try {
      localStorage.setItem('kiro_gh_subview', view)
    } catch {}
  }

  const handleSelectColumnCount = (count: string) => {
    setColumnCount(count)
    try {
      localStorage.setItem('kiro_gh_col_count', count)
    } catch {}
  }

  const [debouncedOwner, setDebouncedOwner] = useState(owner)
  useEffect(() => {
    const trimmed = owner.trim()
    if (!trimmed) {
      setDebouncedOwner('')
      return
    }
    const timer = setTimeout(() => {
      setDebouncedOwner(trimmed)
      try {
        localStorage.setItem('kiro_gh_owner', trimmed)
      } catch {}
    }, 350)
    return () => clearTimeout(timer)
  }, [owner])

  // Load available projects
  const fetchProjects = useCallback(async () => {
    try {
      const res: any = await api.get(`/apps/github-projects/api/projects?owner=${encodeURIComponent(debouncedOwner)}`)
      if (res && res.ok && Array.isArray(res.projects)) {
        setAvailableProjects(res.projects)
        if (!debouncedOwner && res?.owner) {
          setOwner(res.owner)
          setDebouncedOwner(res.owner)
          try {
            localStorage.setItem('kiro_gh_owner', res.owner)
          } catch {}
        }
        const current = res.projects.find((p: any) => p.number === projectNumber)
        if (current) {
          setProjectTitle(current.title)
          if (current.url) setProjectUrl(current.url)
        } else {
          const preferred = res.projects[0]
          if (preferred) {
            setProjectNumber(preferred.number)
            setProjectTitle(preferred.title)
            if (preferred.url) setProjectUrl(preferred.url)
          } else {
            setProjectUrl('')
            setProjectTitle(t('app.noProjectsFound'))
          }
        }
      }
    } catch (err) {
      console.warn('Error listing available projects:', err)
    }
  }, [api, debouncedOwner, projectNumber, t])

  // Apply saved per-project card order from localStorage
  const applySavedOrder = useCallback(
    (items: GitHubTask[], resolvedOwner: string, resolvedProjNum: number): GitHubTask[] => {
      if (!resolvedOwner || resolvedProjNum <= 0) return items
      try {
        const raw = localStorage.getItem(`kiro_gh_order_${resolvedOwner}_${resolvedProjNum}`)
        if (!raw) return items
        const savedIds = JSON.parse(raw) as string[]
        if (!Array.isArray(savedIds) || savedIds.length === 0) return items
        const indexMap = new Map(savedIds.map((id, idx) => [id, idx]))
        return [...items].sort((a, b) => {
          const ai = indexMap.has(a.id) ? indexMap.get(a.id)! : Number.MAX_SAFE_INTEGER
          const bi = indexMap.has(b.id) ? indexMap.get(b.id)! : Number.MAX_SAFE_INTEGER
          return ai - bi
        })
      } catch {
        return items
      }
    },
    []
  )

  const saveTaskOrder = useCallback(
    (items: GitHubTask[]) => {
      if (!owner || projectNumber <= 0) return
      try {
        localStorage.setItem(
          `kiro_gh_order_${owner}_${projectNumber}`,
          JSON.stringify(items.map((item) => item.id))
        )
      } catch {}
    },
    [owner, projectNumber]
  )

  // Load project tasks
  const fetchTasks = useCallback(async (opts?: { silent?: boolean }) => {
    const silent = Boolean(opts?.silent)
    if (!silent) {
      setLoading(true)
      setError(null)
    }
    try {
      const res: any = await api.post('/apps/github-projects/api/tasks', {
        owner: debouncedOwner,
        project_number: projectNumber,
        limit: 300,
      })

      if (res && res.ok && Array.isArray(res.tasks)) {
        if (!debouncedOwner && res?.owner) {
          setOwner(res.owner)
          setDebouncedOwner(res.owner)
          try {
            localStorage.setItem('kiro_gh_owner', res.owner)
          } catch {}
        }
        const effectiveOwner = res?.owner || debouncedOwner
        const effectiveProjNum =
          projectNumber > 0 ? projectNumber : (res.project?.number ?? projectNumber)
        setTasks(applySavedOrder(res.tasks, effectiveOwner, effectiveProjNum))
        setIsTruncated(Boolean(res.truncated))
        setTotalCount(typeof res.total_count === 'number' ? res.total_count : res.tasks.length)
        if (silent) {
          setError(null)
        }
        if (res.project) {
          if (res.project.title) setProjectTitle(res.project.title)
          if (res.project.url) setProjectUrl(res.project.url)
          if (projectNumber <= 0 && res.project.number) {
            setProjectNumber(res.project.number)
          }
          // Prefer exact "Status" field first, then fall back to any single-select field with options
          const statusFields = Array.isArray(res.project.status_fields) ? res.project.status_fields : []
          const sf =
            statusFields.find((f: any) => f.name?.toLowerCase() === 'status' && f.options?.length > 0) ||
            statusFields.find((f: any) => f.name?.toLowerCase() === 'status') ||
            statusFields.find((f: any) => f.options?.length > 0)
          if (sf && Array.isArray(sf.options) && sf.options.length > 0) {
            setStatusOptions(sf.options)
          }
        } else {
          setStatusOptions([])
        }
      } else if (!silent) {
        setError(res?.error || t('app.noTasksFound'))
      }
    } catch (err: any) {
      if (!silent) {
        setError(err?.message || t('app.backendError'))
      }
    } finally {
      if (!silent) {
        setLoading(false)
      }
    }
  }, [api, debouncedOwner, projectNumber, t, applySavedOrder])

  useEffect(() => {
    fetchProjects()
  }, [fetchProjects])

  useEffect(() => {
    fetchTasks()
  }, [fetchTasks])

  // Automatic background refresh every 60s when tab is visible and no modal is open
  useEffect(() => {
    const id = setInterval(() => {
      if (
        typeof document !== 'undefined' &&
        document.visibilityState === 'visible' &&
        !isCreateOpen &&
        !selectedTaskId
      ) {
        fetchTasks({ silent: true })
      }
    }, 60_000)
    return () => clearInterval(id)
  }, [fetchTasks, isCreateOpen, selectedTaskId])

  // Ensure status options fallback if empty
  const resolvedStatusOptions = useMemo(() => {
    if (statusOptions.length > 0) return statusOptions

    // Derive from loaded tasks
    const set = new Set<string>()
    tasks.forEach((t) => {
      if (t.status) set.add(t.status)
    })
    const list = Array.from(set).map((name) => ({ id: name, name }))
    list.sort((a, b) => {
      const aLower = a.name.toLowerCase()
      const bLower = b.name.toLowerCase()
      const aIdx = KNOWN_STATUS_ORDER.findIndex((k) => aLower.includes(k))
      const bIdx = KNOWN_STATUS_ORDER.findIndex((k) => bLower.includes(k))
      if (aIdx !== -1 && bIdx !== -1) return aIdx - bIdx
      if (aIdx !== -1) return -1
      if (bIdx !== -1) return 1
      return a.name.localeCompare(b.name)
    })
    return list.length > 0
      ? list
      : [
          { id: 'todo', name: 'Todo' },
          { id: 'in_progress', name: 'In Progress' },
          { id: 'done', name: 'Done' },
        ]
  }, [statusOptions, tasks])

  // Filter tasks
  const filteredTasks = useMemo(() => {
    if (!searchQuery.trim()) return tasks
    const q = searchQuery.toLowerCase()
    return tasks.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        (t.number && String(t.number).includes(q)) ||
        (t.repository && t.repository.toLowerCase().includes(q)) ||
        (t.status && t.status.toLowerCase().includes(q))
    )
  }, [tasks, searchQuery])

  // Move task status
  const handleMoveStatus = async (taskId: string, newStatus: string) => {
    const previousStatus = tasks.find((t) => t.id === taskId)?.status
    // Optimistic
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, status: newStatus } : t))
    )

    try {
      await api.post('/apps/github-projects/api/task/update-status', {
        owner,
        project_number: projectNumber,
        item_id: taskId,
        status: newStatus,
      })
    } catch (err: any) {
      notify(t('app.moveTaskError', { error: err?.message || String(err) }), { type: 'error' })
      if (previousStatus !== undefined) {
        setTasks((prev) =>
          prev.map((t) => (t.id === taskId ? { ...t, status: previousStatus } : t))
        )
      }
    }
  }

  // Reorder card within same column or move + place in target column
  const handleReorderTask = async (
    taskId: string,
    targetStatus: string,
    targetTaskId?: string,
    position: 'before' | 'after' = 'after'
  ) => {
    const dragged = tasks.find((item) => item.id === taskId)
    if (!dragged) return
    const previousStatus = dragged.status
    const statusChanged = previousStatus !== targetStatus

    const withoutDragged = tasks.filter((item) => item.id !== taskId)
    const updatedDragged: GitHubTask = statusChanged
      ? { ...dragged, status: targetStatus }
      : dragged

    let nextTasks: GitHubTask[]
    if (targetTaskId) {
      const targetIdx = withoutDragged.findIndex((item) => item.id === targetTaskId)
      if (targetIdx !== -1) {
        const insertIdx = position === 'before' ? targetIdx : targetIdx + 1
        nextTasks = [
          ...withoutDragged.slice(0, insertIdx),
          updatedDragged,
          ...withoutDragged.slice(insertIdx),
        ]
      } else {
        nextTasks = [...withoutDragged, updatedDragged]
      }
    } else {
      nextTasks = [...withoutDragged, updatedDragged]
    }

    setTasks(nextTasks)
    saveTaskOrder(nextTasks)

    if (statusChanged) {
      try {
        await api.post('/apps/github-projects/api/task/update-status', {
          owner,
          project_number: projectNumber,
          item_id: taskId,
          status: targetStatus,
        })
      } catch (err: any) {
        notify(t('app.moveTaskError', { error: err?.message || String(err) }), { type: 'error' })
        setTasks((prev) =>
          prev.map((t) => (t.id === taskId ? { ...t, status: previousStatus } : t))
        )
      }
    }
  }

  // Delete task (remove from project)
  const handleDeleteTask = async (taskId: string) => {
    const previousTasks = [...tasks]
    setTasks((prev) => prev.filter((t) => t.id !== taskId))
    if (selectedTaskId === taskId) {
      setSelectedTaskId(null)
    }

    try {
      await api.post('/apps/github-projects/api/task/delete', {
        owner,
        project_number: projectNumber,
        item_id: taskId,
      })
    } catch (err: any) {
      notify(t('app.deleteTaskError', { error: err?.message || String(err) }), { type: 'error' })
      setTasks(previousTasks) // Revert
    }
  }

  // Handle permanent issue deletion from GitHub
  const handleIssueDeleted = (taskId: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== taskId))
    if (selectedTaskId === taskId) {
      setSelectedTaskId(null)
    }
  }

  // Create task
  const handleCreateTask = async (title: string, body: string, status: string) => {
    await api.post('/apps/github-projects/api/task/create', {
      owner,
      project_number: projectNumber,
      title,
      body,
      status,
    })
    await fetchTasks({ silent: true })
  }

  // Create Status column
  const handleCreateColumn = async (name: string, color: string) => {
    try {
      const res: any = await api.post('/apps/github-projects/api/column/create', {
        owner,
        project_number: projectNumber,
        name,
        color,
      })
      if (res && res.ok && Array.isArray(res.options)) {
        setStatusOptions(res.options)
      } else {
        throw new Error(res?.error || 'Unknown error')
      }
    } catch (err: any) {
      notify(t('kanban.columnCreateError', { error: err?.message || String(err) }), { type: 'error' })
      throw err
    }
  }

  // Rename Status column
  const handleRenameColumn = async (optionId: string, oldName: string, newName: string) => {
    const prevOptions = [...statusOptions]
    const prevTasks = [...tasks]
    setStatusOptions((prev) =>
      prev.map((opt) => (opt.id === optionId ? { ...opt, name: newName } : opt))
    )
    setTasks((prev) =>
      prev.map((item) => (item.status === oldName ? { ...item, status: newName } : item))
    )

    try {
      const res: any = await api.post('/apps/github-projects/api/column/rename', {
        owner,
        project_number: projectNumber,
        option_id: optionId,
        old_name: oldName,
        new_name: newName,
      })
      if (res && res.ok && Array.isArray(res.options)) {
        setStatusOptions(res.options)
      } else {
        throw new Error(res?.error || 'Unknown error')
      }
    } catch (err: any) {
      notify(t('kanban.columnRenameError', { error: err?.message || String(err) }), { type: 'error' })
      setStatusOptions(prevOptions)
      setTasks(prevTasks)
      throw err
    }
  }

  // Change Status column color
  const handleChangeColumnColor = async (optionId: string, oldName: string, color: string) => {
    const prevOptions = [...statusOptions]
    setStatusOptions((prev) =>
      prev.map((opt) => (opt.id === optionId ? { ...opt, color } : opt))
    )
    try {
      const res: any = await api.post('/apps/github-projects/api/column/color', {
        owner,
        project_number: projectNumber,
        option_id: optionId,
        old_name: oldName,
        color,
      })
      if (res && res.ok && Array.isArray(res.options)) {
        setStatusOptions(res.options)
      } else {
        throw new Error(res?.error || 'Unknown error')
      }
    } catch (err: any) {
      notify(t('kanban.columnColorError', { error: err?.message || String(err) }), {
        type: 'error',
      })
      setStatusOptions(prevOptions)
    }
  }

  // Reorder Status columns
  const handleReorderColumns = async (orderedOptionIds: string[]) => {
    const prevOptions = [...statusOptions]
    const byId = new Map(statusOptions.map((o) => [o.id, o]))
    const nextOptions = orderedOptionIds
      .map((id) => byId.get(id))
      .filter((o): o is StatusOption => Boolean(o))
    if (nextOptions.length > 0) {
      setStatusOptions(nextOptions)
    }
    try {
      const res: any = await api.post('/apps/github-projects/api/column/reorder', {
        owner,
        project_number: projectNumber,
        ordered_option_ids: orderedOptionIds,
      })
      if (res && res.ok && Array.isArray(res.options)) {
        setStatusOptions(res.options)
      } else {
        throw new Error(res?.error || 'Unknown error')
      }
    } catch (err: any) {
      notify(t('kanban.columnReorderError', { error: err?.message || String(err) }), {
        type: 'error',
      })
      setStatusOptions(prevOptions)
    }
  }

  // Delete Status column
  const handleDeleteColumn = async (optionId: string, name: string) => {
    const prevOptions = [...statusOptions]
    setStatusOptions((prev) => prev.filter((opt) => opt.id !== optionId))
    try {
      const res: any = await api.post('/apps/github-projects/api/column/delete', {
        owner,
        project_number: projectNumber,
        option_id: optionId,
        name,
      })
      if (res && res.ok && Array.isArray(res.options)) {
        setStatusOptions(res.options)
        await fetchTasks({ silent: true })
      } else {
        throw new Error(res?.error || 'Unknown error')
      }
    } catch (err: any) {
      notify(t('kanban.columnDeleteError', { error: err?.message || String(err) }), {
        type: 'error',
      })
      setStatusOptions(prevOptions)
    }
  }

  return (
    <div className="flex flex-col h-full w-full bg-surface text-text select-none overflow-hidden">
      {/* Top Header */}
      <header className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-bg/70 px-4 py-2.5 text-xs min-h-[52px]">
        {/* Left: App Logo, Project Selector & Counter */}
        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-accent/10 text-accent">
              <FolderGit2 size={16} />
            </div>
            <span className="font-bold text-sm tracking-tight text-text">GitHub Projects</span>
          </div>

          <div className="h-4 w-[1px] bg-border hidden sm:block" />

          {/* Project dropdown */}
          <div className="flex items-center gap-1.5 bg-surface border border-border rounded-lg px-2.5 py-1 text-xs shadow-2xs">
            {availableProjects.length > 0 ? (
              <select
                id="project-selector"
                value={projectNumber}
                onChange={(e) => handleSelectProject(parseInt(e.target.value, 10))}
                className="bg-transparent border-none text-text font-semibold focus:outline-none cursor-pointer pr-1"
              >
                {availableProjects.map((p) => (
                  <option key={p.id || p.number} value={p.number}>
                    {p.owner} / {p.title} #{p.number}
                  </option>
                ))}
              </select>
            ) : (
              <>
                <input
                  type="text"
                  value={owner}
                  onChange={(e) => setOwner(e.target.value)}
                  className="bg-transparent border-none w-16 text-text font-semibold focus:outline-none"
                  title={t('app.ownerTooltip')}
                />
                <span className="text-muted">/</span>
                <span className="font-semibold text-text truncate max-w-[140px]">
                  {projectTitle}
                </span>
                <span className="text-muted">#</span>
                <input
                  type="number"
                  value={projectNumber}
                  onChange={(e) => handleSelectProject(parseInt(e.target.value, 10) || 1)}
                  className="bg-transparent border-none w-8 text-muted focus:outline-none"
                  title={t('app.projectNumberTooltip')}
                />
              </>
            )}

            {/* Total Task Count Badge */}
            <span className="px-2 py-0.5 rounded-md bg-border text-[11px] font-bold text-muted ml-1" title={t('app.totalTasksTooltip')}>
              {tasks.length}
            </span>

            {(projectUrl || (owner && projectNumber > 0)) && (
              <a
                href={projectUrl || `https://github.com/users/${owner}/projects/${projectNumber}`}
                target="_blank"
                rel="noreferrer"
                className="text-muted hover:text-text p-0.5 ml-0.5"
                title={t('app.openProjectOnGitHub')}
              >
                <ExternalLink size={12} />
              </a>
            )}
          </div>

          {/* View switcher: Board vs Issues Table */}
          <div className="flex items-center border border-border rounded-lg overflow-hidden bg-bg/50 shadow-2xs">
            <button
              onClick={() => handleSelectSubView('board')}
              className={`px-3 py-1 font-semibold transition-all ${
                subView === 'board'
                  ? 'bg-border text-text shadow-xs'
                  : 'text-muted hover:text-text'
              }`}
            >
              {t('app.tabBoard')}
            </button>
            <button
              onClick={() => handleSelectSubView('table')}
              className={`px-3 py-1 font-semibold transition-all ${
                subView === 'table'
                  ? 'bg-border text-text shadow-xs'
                  : 'text-muted hover:text-text'
              }`}
            >
              {t('app.tabTable')}
            </button>
          </div>
        </div>

        {/* Right: Search, Columns, New Task, Refresh */}
        <div className="flex items-center gap-2 flex-wrap">
          {/* Search */}
          <div className="relative flex items-center">
            <Search size={13} className="absolute left-2.5 text-muted pointer-events-none" />
            <input
              type="text"
              placeholder={t('app.searchPlaceholder')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-bg border border-border rounded-lg pl-7 pr-2.5 py-1 text-xs text-text placeholder:text-muted/60 focus:outline-none focus:border-accent w-36 sm:w-48 transition-all"
            />
          </div>

          {/* Column Count Selector (for Board view) */}
          {subView === 'board' && (
            <div className="flex items-center gap-1 bg-bg border border-border rounded-lg px-2 py-0.5 shadow-2xs">
              <Columns size={12} className="text-muted" />
              <select
                id="column-count-selector"
                value={columnCount}
                onChange={(e) => handleSelectColumnCount(e.target.value)}
                className="bg-transparent text-xs text-text border-none focus:outline-none cursor-pointer pr-1"
                title={t('app.visibleColumnsTooltip')}
              >
                <option value="1">{t('app.columns1')}</option>
                <option value="2">{t('app.columns2')}</option>
                <option value="3">{t('app.columns3')}</option>
                <option value="4">{t('app.columns4')}</option>
                <option value="all">{t('app.columnsAll')}</option>
              </select>
            </div>
          )}

          {/* New Task Button */}
          <button
            onClick={() => {
              setCreateInitialStatus(undefined)
              setIsCreateOpen(true)
            }}
            className="flex items-center gap-1.5 bg-accent text-accent-text hover:opacity-90 px-3 py-1 rounded-lg text-xs font-semibold transition-all shadow-xs"
          >
            <Plus size={13} />
            <span>{t('app.newTask')}</span>
          </button>

          {/* Refresh Button */}
          <button
            onClick={() => fetchTasks()}
            disabled={loading}
            className="p-1.5 rounded-lg border border-border hover:bg-surface text-muted hover:text-text transition-all"
            title={t('app.refreshTasks')}
          >
            <RefreshCw size={13} className={loading ? 'animate-spin text-accent' : ''} />
          </button>
        </div>
      </header>

      {/* Main Board / Table Area */}
      <main className="flex-1 overflow-x-auto overflow-y-auto p-4 bg-bg/40 min-h-0">
        {error && (
          <div className="flex items-center gap-2 p-3 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl text-xs mb-4">
            <AlertCircle size={15} />
            <span>{error}</span>
          </div>
        )}

        {isTruncated && (
          <div className="flex items-center gap-2 px-3 py-2 bg-amber-500/10 border border-amber-500/25 text-amber-400 rounded-xl text-xs mb-3">
            <AlertTriangle size={14} className="shrink-0" />
            <span>
              {t('app.truncatedWarning', {
                shown: tasks.length,
                total: totalCount || tasks.length,
              })}
            </span>
          </div>
        )}

        {loading && tasks.length === 0 ? (
          <SkeletonLoader count={columnCount === '1' ? 1 : 4} />
        ) : subView === 'table' ? (
          <TableView
            tasks={filteredTasks}
            statusOptions={resolvedStatusOptions}
            onMoveStatus={handleMoveStatus}
            onDelete={handleDeleteTask}
            onSelectTask={(task) => setSelectedTaskId(task.id)}
            extraRowActions={(task) => (
              <TaskAgentMenu
                task={task}
                projectTitle={projectTitle}
                projectNumber={projectNumber}
                owner={owner}
                size={13}
              />
            )}
          />
        ) : (
          <KanbanBoard
            tasks={filteredTasks}
            statusOptions={resolvedStatusOptions}
            columnCount={columnCount}
            activeColIndex={activeColIndex}
            onColIndexChange={setActiveColIndex}
            onMoveStatus={handleMoveStatus}
            onReorderTask={handleReorderTask}
            onDelete={handleDeleteTask}
            onOpenCreate={(colName) => {
              setCreateInitialStatus(colName)
              setIsCreateOpen(true)
            }}
            onCreateColumn={handleCreateColumn}
            onRenameColumn={handleRenameColumn}
            onChangeColumnColor={handleChangeColumnColor}
            onReorderColumns={handleReorderColumns}
            onDeleteColumn={handleDeleteColumn}
            hiddenColumns={hiddenColumns}
            onToggleHideColumn={handleToggleHideColumn}
            onShowAllColumns={handleShowAllColumns}
            onSelectTask={(task) => setSelectedTaskId(task.id)}
            extraCardActions={(task) => (
              <TaskAgentMenu
                task={task}
                projectTitle={projectTitle}
                projectNumber={projectNumber}
                owner={owner}
                size={12}
                className="opacity-0 group-hover:opacity-100"
              />
            )}
            renderColumnHeaderActions={(colName, items) => (
              <ColumnAgentMenu
                columnName={colName}
                tasks={items}
                projectTitle={projectTitle}
                projectNumber={projectNumber}
                owner={owner}
                size={13}
              />
            )}
          />
        )}
      </main>

      {/* Create Modal */}
      <CreateTaskModal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        statusOptions={resolvedStatusOptions}
        initialStatus={createInitialStatus}
        onSubmit={handleCreateTask}
      />

      {/* Task Detail Modal */}
      <TaskDetailModal
        task={selectedTask}
        statusOptions={resolvedStatusOptions}
        onClose={() => setSelectedTaskId(null)}
        onMoveStatus={handleMoveStatus}
        onRemoveFromProject={handleDeleteTask}
        onIssueDeleted={handleIssueDeleted}
        headerActions={
          selectedTask ? (
            <TaskAgentMenu
              task={selectedTask}
              projectTitle={projectTitle}
              projectNumber={projectNumber}
              owner={owner}
              size={14}
            />
          ) : null
        }
      />
    </div>
  )
}
