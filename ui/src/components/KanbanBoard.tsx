import React, { useMemo, useState } from 'react'
import { Plus, ChevronLeft, ChevronRight, Pencil, Check, X, Loader2 } from 'lucide-react'
import { useNotify } from '@kirocrew/app-sdk'
import { GitHubTask, StatusOption } from '../types'
import { TaskCard } from './TaskCard'
import { useI18n } from '../i18n'

const GITHUB_COLUMN_COLORS: { id: string; dot: string; border: string; bg: string }[] = [
  { id: 'GRAY', dot: 'bg-zinc-400', border: 'border-zinc-500/20', bg: 'bg-zinc-500/10' },
  { id: 'BLUE', dot: 'bg-blue-500', border: 'border-blue-500/20', bg: 'bg-blue-500/10' },
  { id: 'GREEN', dot: 'bg-emerald-500', border: 'border-emerald-500/20', bg: 'bg-emerald-500/10' },
  { id: 'YELLOW', dot: 'bg-amber-500', border: 'border-amber-500/20', bg: 'bg-amber-500/10' },
  { id: 'ORANGE', dot: 'bg-orange-500', border: 'border-orange-500/20', bg: 'bg-orange-500/10' },
  { id: 'RED', dot: 'bg-red-500', border: 'border-red-500/20', bg: 'bg-red-500/10' },
  { id: 'PINK', dot: 'bg-pink-500', border: 'border-pink-500/20', bg: 'bg-pink-500/10' },
  { id: 'PURPLE', dot: 'bg-purple-500', border: 'border-purple-500/20', bg: 'bg-purple-500/10' },
]

export interface KanbanBoardProps {
  tasks: GitHubTask[]
  statusOptions: StatusOption[]
  columnCount: string
  activeColIndex: number
  onColIndexChange: (idx: number) => void
  onMoveStatus: (taskId: string, newStatus: string) => void
  onReorderTask?: (
    taskId: string,
    targetStatus: string,
    targetTaskId?: string,
    position?: 'before' | 'after'
  ) => void
  onDelete: (taskId: string) => void
  onOpenCreate: (initialStatus?: string) => void
  onCreateColumn?: (name: string, color: string) => Promise<void>
  onRenameColumn?: (optionId: string, oldName: string, newName: string) => Promise<void>
  onSelectTask?: (task: GitHubTask) => void
  extraCardActions?: (task: GitHubTask) => React.ReactNode
  renderColumnHeaderActions?: (columnName: string, items: GitHubTask[]) => React.ReactNode
}

const STATUS_COLORS: Record<string, { bg: string; dot: string; border: string }> = {
  backlog: { bg: 'bg-zinc-500/10', dot: 'bg-zinc-400', border: 'border-zinc-500/20' },
  'to do': { bg: 'bg-amber-500/10', dot: 'bg-amber-500', border: 'border-amber-500/20' },
  todo: { bg: 'bg-amber-500/10', dot: 'bg-amber-500', border: 'border-amber-500/20' },
  'in progress': { bg: 'bg-blue-500/10', dot: 'bg-blue-500', border: 'border-blue-500/20' },
  execucao: { bg: 'bg-blue-500/10', dot: 'bg-blue-500', border: 'border-blue-500/20' },
  ejecucion: { bg: 'bg-blue-500/10', dot: 'bg-blue-500', border: 'border-blue-500/20' },
  revisao: { bg: 'bg-purple-500/10', dot: 'bg-purple-500', border: 'border-purple-500/20' },
  revision: { bg: 'bg-purple-500/10', dot: 'bg-purple-500', border: 'border-purple-500/20' },
  review: { bg: 'bg-purple-500/10', dot: 'bg-purple-500', border: 'border-purple-500/20' },
  testes: { bg: 'bg-cyan-500/10', dot: 'bg-cyan-500', border: 'border-cyan-500/20' },
  pruebas: { bg: 'bg-cyan-500/10', dot: 'bg-cyan-500', border: 'border-cyan-500/20' },
  testing: { bg: 'bg-cyan-500/10', dot: 'bg-cyan-500', border: 'border-cyan-500/20' },
  done: { bg: 'bg-emerald-500/10', dot: 'bg-emerald-500', border: 'border-emerald-500/20' },
  completed: { bg: 'bg-emerald-500/10', dot: 'bg-emerald-500', border: 'border-emerald-500/20' },
  hecho: { bg: 'bg-emerald-500/10', dot: 'bg-emerald-500', border: 'border-emerald-500/20' },
  completado: { bg: 'bg-emerald-500/10', dot: 'bg-emerald-500', border: 'border-emerald-500/20' },
  freeze: { bg: 'bg-slate-500/10', dot: 'bg-slate-400', border: 'border-slate-500/20' },
}

export function KanbanBoard({
  tasks,
  statusOptions,
  columnCount,
  activeColIndex,
  onColIndexChange,
  onMoveStatus,
  onReorderTask,
  onDelete,
  onOpenCreate,
  onCreateColumn,
  onRenameColumn,
  onSelectTask,
  extraCardActions,
  renderColumnHeaderActions,
}: KanbanBoardProps) {
  const { t } = useI18n()
  const notify = useNotify()
  const [dragOverColumn, setDragOverColumn] = useState<string | null>(null)
  const [dragOverCard, setDragOverCard] = useState<{
    taskId: string
    position: 'before' | 'after'
  } | null>(null)

  // Column creation state
  const [addingColumn, setAddingColumn] = useState(false)
  const [newColName, setNewColName] = useState('')
  const [newColColor, setNewColColor] = useState('BLUE')
  const [creatingColumn, setCreatingColumn] = useState(false)

  // Column inline rename state
  const [editingColId, setEditingColId] = useState<string | null>(null)
  const [editingColName, setEditingColName] = useState('')
  const [renamingColumn, setRenamingColumn] = useState(false)

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>, colName: string) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
    if (dragOverColumn !== colName) {
      setDragOverColumn(colName)
    }
  }

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>, colName: string) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
      setDragOverColumn((prev) => (prev === colName ? null : prev))
      setDragOverCard(null)
    }
  }

  const handleCardDragOver = (
    e: React.DragEvent<HTMLDivElement>,
    targetTask: GitHubTask,
    colName: string
  ) => {
    e.preventDefault()
    e.stopPropagation()
    e.dataTransfer.dropEffect = 'move'
    if (dragOverColumn !== colName) {
      setDragOverColumn(colName)
    }
    const rect = e.currentTarget.getBoundingClientRect()
    const position: 'before' | 'after' =
      e.clientY < rect.top + rect.height / 2 ? 'before' : 'after'
    setDragOverCard((prev) =>
      prev?.taskId === targetTask.id && prev.position === position
        ? prev
        : { taskId: targetTask.id, position }
    )
  }

  const handleCardDrop = (
    e: React.DragEvent<HTMLDivElement>,
    targetTask: GitHubTask,
    targetColName: string
  ) => {
    e.preventDefault()
    e.stopPropagation()
    const rect = e.currentTarget.getBoundingClientRect()
    const position: 'before' | 'after' =
      e.clientY < rect.top + rect.height / 2 ? 'before' : 'after'
    setDragOverColumn(null)
    setDragOverCard(null)
    const raw = e.dataTransfer.getData('text/plain')
    if (!raw) return
    try {
      const parsed = JSON.parse(raw) as { taskId?: string; currentStatus?: string }
      if (!parsed.taskId) return
      if (parsed.taskId === targetTask.id) return
      if (onReorderTask) {
        onReorderTask(parsed.taskId, targetColName, targetTask.id, position)
      } else if (parsed.currentStatus !== targetColName) {
        onMoveStatus(parsed.taskId, targetColName)
      }
    } catch {
      // Ignore invalid drag payload
    }
  }

  const handleDrop = (e: React.DragEvent<HTMLDivElement>, targetColName: string) => {
    e.preventDefault()
    setDragOverColumn(null)
    setDragOverCard(null)
    const raw = e.dataTransfer.getData('text/plain')
    if (!raw) return
    try {
      const parsed = JSON.parse(raw) as { taskId?: string; currentStatus?: string }
      if (!parsed.taskId) return
      if (onReorderTask) {
        onReorderTask(parsed.taskId, targetColName)
      } else if (parsed.currentStatus !== targetColName) {
        onMoveStatus(parsed.taskId, targetColName)
      }
    } catch {
      // Ignore invalid drag payload
    }
  }
  // Group tasks by status option order
  const columns = useMemo(() => {
    const colMap = new Map<string, { optionId?: string; color?: string; items: GitHubTask[] }>()
    statusOptions.forEach((opt) =>
      colMap.set(opt.name, { optionId: opt.id, color: opt.color, items: [] })
    )

    tasks.forEach((task) => {
      const status = task.status || t('kanban.noStatus')
      if (!colMap.has(status)) {
        colMap.set(status, { items: [] })
      }
      colMap.get(status)!.items.push(task)
    })

    return Array.from(colMap.entries()).map(([name, entry]) => ({
      name,
      optionId: entry.optionId,
      color: entry.color,
      items: entry.items,
      count: entry.items.length,
    }))
  }, [tasks, statusOptions, t])

  // Slice visible columns based on selection
  const visibleColumns = useMemo(() => {
    if (columns.length === 0) return []
    if (columnCount === 'all') return columns
    const num = Math.max(1, parseInt(columnCount, 10) || 1)
    const startIndex = Math.min(activeColIndex, Math.max(0, columns.length - num))
    return columns.slice(startIndex, startIndex + num)
  }, [columns, columnCount, activeColIndex])

  const canGoPrev = activeColIndex > 0
  const canGoNext =
    columnCount !== 'all' &&
    activeColIndex + (parseInt(columnCount, 10) || 1) < columns.length

  const getColColor = (name: string, ghColor?: string) => {
    if (ghColor) {
      const byGh = GITHUB_COLUMN_COLORS.find((c) => c.id === ghColor.toUpperCase())
      if (byGh) return { bg: byGh.bg, dot: byGh.dot, border: byGh.border }
    }
    const lower = name.toLowerCase()
    for (const [key, val] of Object.entries(STATUS_COLORS)) {
      if (lower.includes(key)) return val
    }
    return { bg: 'bg-muted/10', dot: 'bg-muted', border: 'border-border' }
  }

  const handleSubmitNewColumn = async (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = newColName.trim()
    if (!trimmed || !onCreateColumn) return
    if (statusOptions.some((o) => o.name.trim().toLowerCase() === trimmed.toLowerCase())) {
      notify(t('kanban.duplicateColumn'), { type: 'error' })
      return
    }
    setCreatingColumn(true)
    try {
      await onCreateColumn(trimmed, newColColor)
      setNewColName('')
      setAddingColumn(false)
    } finally {
      setCreatingColumn(false)
    }
  }

  const handleStartRename = (optionId: string, currentName: string) => {
    setEditingColId(optionId)
    setEditingColName(currentName)
  }

  const handleCancelRename = () => {
    setEditingColId(null)
    setEditingColName('')
  }

  const handleConfirmRename = async (optionId: string, oldName: string) => {
    const trimmed = editingColName.trim()
    if (!trimmed || trimmed === oldName || !onRenameColumn) {
      handleCancelRename()
      return
    }
    if (
      statusOptions.some(
        (o) => o.id !== optionId && o.name.trim().toLowerCase() === trimmed.toLowerCase()
      )
    ) {
      notify(t('kanban.duplicateColumn'), { type: 'error' })
      return
    }
    setRenamingColumn(true)
    try {
      await onRenameColumn(optionId, oldName, trimmed)
      handleCancelRename()
    } finally {
      setRenamingColumn(false)
    }
  }

  return (
    <div className="flex flex-col gap-3 h-full">
      {/* Column Navigator if in limited column view */}
      {columnCount !== 'all' && columns.length > 1 && (
        <div className="flex items-center justify-between px-1 select-none">
          <div className="flex items-center gap-1.5">
            <button
              disabled={!canGoPrev}
              onClick={() => onColIndexChange(Math.max(0, activeColIndex - 1))}
              className="p-1 rounded-md border border-border hover:bg-surface disabled:opacity-30 disabled:cursor-not-allowed text-muted hover:text-text transition-all"
              title={t('kanban.prevColumn')}
            >
              <ChevronLeft size={14} />
            </button>
            <span className="text-xs text-muted font-medium">
              {t('kanban.columnOf', { current: activeColIndex + 1, total: columns.length })}
            </span>
            <button
              disabled={!canGoNext}
              onClick={() => onColIndexChange(activeColIndex + 1)}
              className="p-1 rounded-md border border-border hover:bg-surface disabled:opacity-30 disabled:cursor-not-allowed text-muted hover:text-text transition-all"
              title={t('kanban.nextColumn')}
            >
              <ChevronRight size={14} />
            </button>
          </div>

          {/* Quick jump to column pills */}
          <div className="hidden sm:flex items-center gap-1 overflow-x-auto max-w-[60%] py-0.5">
            {columns.map((c, i) => (
              <button
                key={c.name}
                onClick={() => onColIndexChange(i)}
                className={`px-2 py-0.5 rounded text-[10px] font-semibold transition-all whitespace-nowrap ${
                  i === activeColIndex
                    ? 'bg-accent text-accent-text'
                    : 'bg-surface border border-border text-muted hover:text-text'
                }`}
              >
                {c.name} ({c.count})
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Kanban Board Columns Horizontal Container */}
      <div className="flex items-start gap-3 flex-1 overflow-x-auto pb-4">
        {visibleColumns.map((col) => {
          const colorConfig = getColColor(col.name, col.color)
          const isSingleCol = columnCount === '1'
          const isDragOver = dragOverColumn === col.name
          const isEditingThis = Boolean(col.optionId && editingColId === col.optionId)
          const canRename = Boolean(col.optionId && onRenameColumn)

          return (
            <div
              key={col.optionId || col.name}
              onDragOver={(e) => handleDragOver(e, col.name)}
              onDragLeave={(e) => handleDragLeave(e, col.name)}
              onDrop={(e) => handleDrop(e, col.name)}
              className={`flex flex-col rounded-xl border overflow-hidden shadow-xs flex-shrink-0 transition-all ${
                isDragOver
                  ? 'border-accent bg-accent/10 ring-1 ring-accent/40'
                  : `bg-surface/90 ${colorConfig.border}`
              } ${isSingleCol ? 'w-full min-w-0' : 'w-[250px] sm:w-[272px]'}`}
            >
              {/* Column Header */}
              <div className="group/col flex items-center justify-between gap-1.5 px-3 py-2 border-b border-border bg-bg/50 select-none">
                <div className="flex items-center gap-2 min-w-0 flex-1">
                  <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${colorConfig.dot}`} />
                  {isEditingThis && col.optionId ? (
                    <div className="flex items-center gap-1 min-w-0 flex-1">
                      <input
                        type="text"
                        autoFocus
                        value={editingColName}
                        disabled={renamingColumn}
                        onChange={(e) => setEditingColName(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault()
                            handleConfirmRename(col.optionId!, col.name)
                          } else if (e.key === 'Escape') {
                            handleCancelRename()
                          }
                        }}
                        className="w-full min-w-0 bg-bg border border-accent rounded px-1.5 py-0.5 text-xs font-semibold text-text focus:outline-none"
                      />
                      <button
                        type="button"
                        disabled={renamingColumn}
                        onClick={() => handleConfirmRename(col.optionId!, col.name)}
                        className="p-0.5 rounded text-emerald-400 hover:bg-border shrink-0"
                        title={t('kanban.saveColumn')}
                      >
                        {renamingColumn ? (
                          <Loader2 size={12} className="animate-spin" />
                        ) : (
                          <Check size={12} />
                        )}
                      </button>
                      <button
                        type="button"
                        disabled={renamingColumn}
                        onClick={handleCancelRename}
                        className="p-0.5 rounded text-muted hover:text-text hover:bg-border shrink-0"
                        title={t('createModal.cancel')}
                      >
                        <X size={12} />
                      </button>
                    </div>
                  ) : (
                    <>
                      <span
                        onDoubleClick={() =>
                          canRename && col.optionId && handleStartRename(col.optionId, col.name)
                        }
                        title={canRename ? `${col.name} (${t('kanban.renameColumn')})` : col.name}
                        className={`font-semibold text-xs tracking-tight uppercase truncate ${
                          canRename ? 'cursor-text' : ''
                        }`}
                      >
                        {col.name}
                      </span>
                      {canRename && col.optionId && (
                        <button
                          type="button"
                          onClick={() => handleStartRename(col.optionId!, col.name)}
                          title={t('kanban.renameColumn')}
                          className="p-0.5 rounded text-muted hover:text-text hover:bg-border opacity-0 group-hover/col:opacity-100 transition-opacity shrink-0"
                        >
                          <Pencil size={11} />
                        </button>
                      )}
                    </>
                  )}
                </div>
                {!isEditingThis && (
                  <div className="flex items-center gap-1 shrink-0">
                    <span className="px-2 py-0.5 rounded-full bg-border/80 text-[11px] font-bold text-muted">
                      {col.count}
                    </span>
                    {renderColumnHeaderActions?.(col.name, col.items)}
                    <button
                      onClick={() => onOpenCreate(col.name)}
                      className="p-1 rounded text-muted hover:text-text hover:bg-border transition-colors"
                      title={t('kanban.addTaskInColumn', { column: col.name })}
                    >
                      <Plus size={13} />
                    </button>
                  </div>
                )}
              </div>

              {/* Cards Container */}
              <div className="flex flex-col gap-1.5 p-2 max-h-[calc(100vh-240px)] min-h-[120px] overflow-y-auto">
                {col.items.length === 0 ? (
                  <div className="flex flex-col items-center justify-center p-6 text-muted text-xs border border-dashed border-border/80 rounded-lg text-center">
                    <span>{t('kanban.emptyColumn')}</span>
                    <button
                      onClick={() => onOpenCreate(col.name)}
                      className="mt-2 text-accent hover:underline text-[11px] font-medium"
                    >
                      {t('kanban.createTaskHere')}
                    </button>
                  </div>
                ) : (
                  col.items.map((task) => (
                    <TaskCard
                      key={task.id}
                      task={task}
                      statusOptions={statusOptions}
                      onMoveStatus={onMoveStatus}
                      onDelete={onDelete}
                      onSelectTask={onSelectTask}
                      extraActions={extraCardActions?.(task)}
                      dropPosition={
                        dragOverCard?.taskId === task.id ? dragOverCard.position : null
                      }
                      onCardDragOver={(e, target) => handleCardDragOver(e, target, col.name)}
                      onCardDrop={(e, target) => handleCardDrop(e, target, col.name)}
                    />
                  ))
                )}
              </div>
            </div>
          )
        })}

        {/* Add New Column Card */}
        {onCreateColumn && (
          <div className="flex-shrink-0 w-[230px]">
            {addingColumn ? (
              <form
                onSubmit={handleSubmitNewColumn}
                style={{
                  backgroundColor: 'var(--bg-elevated, var(--card, var(--bg, #1e1e2e)))',
                }}
                className="flex flex-col gap-2.5 p-3 rounded-xl border border-border shadow-xs text-xs"
              >
                <input
                  type="text"
                  autoFocus
                  required
                  disabled={creatingColumn}
                  placeholder={t('kanban.newColumnPlaceholder')}
                  value={newColName}
                  onChange={(e) => setNewColName(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Escape') {
                      setAddingColumn(false)
                      setNewColName('')
                    }
                  }}
                  className="bg-bg border border-border rounded-lg px-2.5 py-1.5 text-xs text-text focus:outline-none focus:border-accent"
                />
                <div className="flex items-center justify-between gap-1">
                  <span className="text-[11px] text-muted">{t('kanban.columnColor')}:</span>
                  <div className="flex items-center gap-1.5">
                    {GITHUB_COLUMN_COLORS.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => setNewColColor(c.id)}
                        title={c.id}
                        className={`w-3.5 h-3.5 rounded-full ${c.dot} transition-transform ${
                          newColColor === c.id ? 'ring-2 ring-accent scale-110' : 'opacity-65 hover:opacity-100'
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <div className="flex items-center justify-end gap-1.5 pt-1">
                  <button
                    type="button"
                    disabled={creatingColumn}
                    onClick={() => {
                      setAddingColumn(false)
                      setNewColName('')
                    }}
                    className="px-2.5 py-1 rounded-md border border-border text-muted hover:text-text transition-colors"
                  >
                    {t('createModal.cancel')}
                  </button>
                  <button
                    type="submit"
                    disabled={creatingColumn || !newColName.trim()}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-accent text-accent-text hover:opacity-90 font-medium disabled:opacity-50"
                  >
                    {creatingColumn && <Loader2 size={12} className="animate-spin" />}
                    <span>{t('kanban.saveColumn')}</span>
                  </button>
                </div>
              </form>
            ) : (
              <button
                type="button"
                onClick={() => setAddingColumn(true)}
                className="w-full flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-dashed border-border hover:border-accent text-muted hover:text-text bg-bg/30 hover:bg-bg/60 text-xs font-medium transition-all"
              >
                <Plus size={14} />
                <span>{t('kanban.addColumn')}</span>
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
