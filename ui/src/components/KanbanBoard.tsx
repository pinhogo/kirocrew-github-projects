import React, { useMemo, useRef, useState } from 'react'
import {
  Plus,
  ChevronLeft,
  ChevronRight,
  Pencil,
  Check,
  X,
  Loader2,
  MoreHorizontal,
  Eye,
  EyeOff,
  Trash2,
} from 'lucide-react'
import { useNotify } from '@kirocrew/app-sdk'
import { GitHubTask, StatusOption } from '../types'
import { TaskCard } from './TaskCard'
import { PortalPopover } from './PortalPopover'
import { ConfirmDialog } from './ConfirmDialog'
import { useI18n } from '../i18n'

const GITHUB_COLUMN_COLORS: {
  id: string
  hex: string
  border: string
  bg: string
}[] = [
  { id: 'GRAY', hex: '#71717a', border: 'rgba(113,113,122,0.32)', bg: 'rgba(113,113,122,0.10)' },
  { id: 'BLUE', hex: '#3b82f6', border: 'rgba(59,130,246,0.32)', bg: 'rgba(59,130,246,0.10)' },
  { id: 'GREEN', hex: '#10b981', border: 'rgba(16,185,129,0.32)', bg: 'rgba(16,185,129,0.10)' },
  { id: 'YELLOW', hex: '#eab308', border: 'rgba(234,179,8,0.32)', bg: 'rgba(234,179,8,0.10)' },
  { id: 'ORANGE', hex: '#f97316', border: 'rgba(249,115,22,0.32)', bg: 'rgba(249,115,22,0.10)' },
  { id: 'RED', hex: '#ef4444', border: 'rgba(239,68,68,0.32)', bg: 'rgba(239,68,68,0.10)' },
  { id: 'PINK', hex: '#ec4899', border: 'rgba(236,72,153,0.32)', bg: 'rgba(236,72,153,0.10)' },
  { id: 'PURPLE', hex: '#a855f7', border: 'rgba(168,85,247,0.32)', bg: 'rgba(168,85,247,0.10)' },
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
  onChangeColumnColor?: (optionId: string, oldName: string, color: string) => Promise<void>
  onReorderColumns?: (orderedOptionIds: string[]) => Promise<void>
  onDeleteColumn?: (optionId: string, name: string) => Promise<void>
  hiddenColumns?: string[]
  onToggleHideColumn?: (colName: string) => void
  onShowAllColumns?: () => void
  onSelectTask?: (task: GitHubTask) => void
  extraCardActions?: (task: GitHubTask) => React.ReactNode
  renderColumnHeaderActions?: (columnName: string, items: GitHubTask[]) => React.ReactNode
}

const STATUS_FALLBACK_HEX: Record<string, string> = {
  backlog: '#71717a',
  'to do': '#eab308',
  todo: '#eab308',
  'in progress': '#3b82f6',
  execucao: '#3b82f6',
  ejecucion: '#3b82f6',
  revisao: '#a855f7',
  revision: '#a855f7',
  review: '#a855f7',
  testes: '#06b6d4',
  pruebas: '#06b6d4',
  testing: '#06b6d4',
  done: '#10b981',
  completed: '#10b981',
  hecho: '#10b981',
  completado: '#10b981',
  freeze: '#64748b',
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
  onChangeColumnColor,
  onReorderColumns,
  onDeleteColumn,
  hiddenColumns = [],
  onToggleHideColumn,
  onShowAllColumns,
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

  // Column drag-and-drop state
  const [draggingColId, setDraggingColId] = useState<string | null>(null)
  const [dragOverColDrop, setDragOverColDrop] = useState<{
    optionId: string
    side: 'left' | 'right'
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

  // Color picker popover (clicking dot) & "..." column menu popover
  const [colorPickerCol, setColorPickerCol] = useState<{ optionId: string; name: string } | null>(null)
  const colorPickerAnchorRef = useRef<HTMLElement | null>(null)
  const [menuCol, setMenuCol] = useState<{ optionId?: string; name: string; color?: string } | null>(null)
  const menuAnchorRef = useRef<HTMLElement | null>(null)
  const [pendingDeleteCol, setPendingDeleteCol] = useState<{ optionId: string; name: string } | null>(null)

  const KAN_TASK_MIME = 'application/x-kan-task'
  const KAN_COLUMN_MIME = 'application/x-kan-column'

  const handleColumnDragStart = (
    e: React.DragEvent<HTMLDivElement>,
    optionId: string,
    colName: string
  ) => {
    setDraggingColId(optionId)
    setColorPickerCol(null)
    setMenuCol(null)
    e.dataTransfer.setData(
      KAN_COLUMN_MIME,
      JSON.stringify({ optionId, colName })
    )
    e.dataTransfer.effectAllowed = 'move'
  }

  const handleColumnDragEnd = () => {
    setDraggingColId(null)
    setDragOverColDrop(null)
  }

  const handleDragOver = (
    e: React.DragEvent<HTMLDivElement>,
    colName: string,
    colOptionId?: string
  ) => {
    const isTaskDrag = e.dataTransfer.types.includes(KAN_TASK_MIME)
    const isColumnDrag = e.dataTransfer.types.includes(KAN_COLUMN_MIME)
    if (!isTaskDrag && !isColumnDrag) return

    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
    if (isColumnDrag && draggingColId && colOptionId && draggingColId !== colOptionId) {
      const rect = e.currentTarget.getBoundingClientRect()
      const side: 'left' | 'right' = e.clientX < rect.left + rect.width / 2 ? 'left' : 'right'
      setDragOverColDrop((prev) =>
        prev?.optionId === colOptionId && prev.side === side
          ? prev
          : { optionId: colOptionId, side }
      )
      return
    }
    if (isTaskDrag && !draggingColId && dragOverColumn !== colName) {
      setDragOverColumn(colName)
    }
  }

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>, colName: string) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
      setDragOverColumn((prev) => (prev === colName ? null : prev))
      setDragOverCard(null)
      setDragOverColDrop(null)
    }
  }

  const handleCardDragOver = (
    e: React.DragEvent<HTMLDivElement>,
    targetTask: GitHubTask,
    colName: string
  ) => {
    if (draggingColId) return
    if (!e.dataTransfer.types.includes(KAN_TASK_MIME)) return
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
    if (draggingColId) return
    if (!e.dataTransfer.types.includes(KAN_TASK_MIME)) return
    e.preventDefault()
    e.stopPropagation()
    const rect = e.currentTarget.getBoundingClientRect()
    const position: 'before' | 'after' =
      e.clientY < rect.top + rect.height / 2 ? 'before' : 'after'
    setDragOverColumn(null)
    setDragOverCard(null)
    const raw = e.dataTransfer.getData(KAN_TASK_MIME)
    if (!raw) return
    try {
      const parsed = JSON.parse(raw) as {
        taskId?: string
        currentStatus?: string
      }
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

  const handleDrop = (
    e: React.DragEvent<HTMLDivElement>,
    targetColName: string,
    targetOptionId?: string
  ) => {
    const isTaskDrag = e.dataTransfer.types.includes(KAN_TASK_MIME)
    const isColumnDrag = e.dataTransfer.types.includes(KAN_COLUMN_MIME)
    if (!isTaskDrag && !isColumnDrag) return

    e.preventDefault()
    const currentSide = dragOverColDrop?.side ?? 'right'
    setDragOverColumn(null)
    setDragOverCard(null)
    setDragOverColDrop(null)
    setDraggingColId(null)

    if (isColumnDrag) {
      const raw = e.dataTransfer.getData(KAN_COLUMN_MIME)
      if (!raw) return
      try {
        const parsed = JSON.parse(raw) as {
          optionId?: string
          colName?: string
        }
        if (!parsed.optionId || !targetOptionId || parsed.optionId === targetOptionId) return
        if (!onReorderColumns) return
        const ids = statusOptions.map((o) => o.id).filter(Boolean)
        const without = ids.filter((id) => id !== parsed.optionId)
        const targetIdx = without.indexOf(targetOptionId)
        if (targetIdx === -1) return
        const insertIdx = currentSide === 'left' ? targetIdx : targetIdx + 1
        const nextIds = [
          ...without.slice(0, insertIdx),
          parsed.optionId,
          ...without.slice(insertIdx),
        ]
        onReorderColumns(nextIds)
      } catch {
        // Ignore invalid drag payload
      }
      return
    }

    if (isTaskDrag) {
      const raw = e.dataTransfer.getData(KAN_TASK_MIME)
      if (!raw) return
      try {
        const parsed = JSON.parse(raw) as {
          taskId?: string
          currentStatus?: string
        }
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
  }
  // Group tasks by status option order, filtering out locally hidden columns
  const allColumns = useMemo(() => {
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

  const hiddenSet = useMemo(() => new Set(hiddenColumns), [hiddenColumns])
  const columns = useMemo(
    () => allColumns.filter((c) => !hiddenSet.has(c.name)),
    [allColumns, hiddenSet]
  )
  const hiddenColumnList = useMemo(
    () => allColumns.filter((c) => hiddenSet.has(c.name)),
    [allColumns, hiddenSet]
  )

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
      if (byGh) return { hex: byGh.hex, border: byGh.border }
    }
    const lower = name.toLowerCase()
    for (const [key, hex] of Object.entries(STATUS_FALLBACK_HEX)) {
      if (lower.includes(key)) return { hex, border: 'var(--border)' }
    }
    return { hex: '#71717a', border: 'var(--border)' }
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
      {/* Hidden Columns Restore Bar */}
      {hiddenColumnList.length > 0 && onToggleHideColumn && (
        <div className="flex items-center gap-1.5 flex-wrap px-1 text-[11px] text-muted select-none">
          <EyeOff size={12} className="shrink-0" />
          <span className="font-medium">
            {t('kanban.hiddenColumns', { count: hiddenColumnList.length })}
          </span>
          {hiddenColumnList.map((hc) => (
            <button
              key={hc.name}
              type="button"
              onClick={() => onToggleHideColumn(hc.name)}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full border border-border bg-bg hover:border-accent text-text transition-colors"
            >
              <Eye size={10} />
              <span>{hc.name}</span>
              <span className="text-muted">({hc.count})</span>
            </button>
          ))}
          {onShowAllColumns && hiddenColumnList.length > 1 && (
            <button
              type="button"
              onClick={onShowAllColumns}
              className="text-accent hover:underline font-medium ml-1"
            >
              {t('kanban.showAllColumns')}
            </button>
          )}
        </div>
      )}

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
          const canChangeColor = Boolean(col.optionId && onChangeColumnColor)
          const canDragCol = Boolean(col.optionId && onReorderColumns && !isEditingThis)
          const colDropSide =
            col.optionId && dragOverColDrop?.optionId === col.optionId
              ? dragOverColDrop.side
              : null

          return (
            <div
              key={col.optionId || col.name}
              onDragOver={(e) => handleDragOver(e, col.name, col.optionId)}
              onDragLeave={(e) => handleDragLeave(e, col.name)}
              onDrop={(e) => handleDrop(e, col.name, col.optionId)}
              style={{
                borderColor: isDragOver ? 'var(--accent)' : colorConfig.border,
                boxShadow:
                  colDropSide === 'left'
                    ? '-3px 0 0 0 var(--accent)'
                    : colDropSide === 'right'
                      ? '3px 0 0 0 var(--accent)'
                      : undefined,
                opacity: col.optionId && draggingColId === col.optionId ? 0.5 : 1,
              }}
              className={`flex flex-col rounded-xl border overflow-hidden shadow-xs flex-shrink-0 transition-all ${
                isDragOver ? 'bg-accent/10 ring-1 ring-accent/40' : 'bg-surface/90'
              } ${isSingleCol ? 'w-full min-w-0' : 'w-[250px] sm:w-[272px]'}`}
            >
              {/* Column Header (draggable to reorder columns) */}
              <div
                draggable={canDragCol}
                onDragStart={(e) =>
                  canDragCol && col.optionId && handleColumnDragStart(e, col.optionId, col.name)
                }
                onDragEnd={handleColumnDragEnd}
                className={`group/col flex items-center justify-between gap-1.5 px-3 py-2 border-b border-border bg-bg/50 select-none ${
                  canDragCol ? 'cursor-grab active:cursor-grabbing' : ''
                }`}
              >
                <div className="flex items-center gap-2 min-w-0 flex-1">
                  <button
                    type="button"
                    disabled={!canChangeColor}
                    onClick={(e) => {
                      e.stopPropagation()
                      if (!canChangeColor || !col.optionId) return
                      colorPickerAnchorRef.current = e.currentTarget
                      setColorPickerCol((prev) =>
                        prev?.optionId === col.optionId
                          ? null
                          : { optionId: col.optionId!, name: col.name }
                      )
                    }}
                    title={canChangeColor ? t('kanban.changeColor') : undefined}
                    style={{
                      width: '10px',
                      height: '10px',
                      borderRadius: '9999px',
                      backgroundColor: colorConfig.hex,
                      flexShrink: 0,
                      cursor: canChangeColor ? 'pointer' : 'default',
                    }}
                    className={canChangeColor ? 'hover:scale-125 transition-transform' : ''}
                  />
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
                    <span
                      onDoubleClick={() =>
                        canRename && col.optionId && handleStartRename(col.optionId, col.name)
                      }
                      title={canRename ? `${col.name} (${t('kanban.renameColumn')})` : col.name}
                      className="font-semibold text-xs tracking-tight uppercase truncate"
                    >
                      {col.name}
                    </span>
                  )}
                </div>
                {!isEditingThis && (
                  <div className="flex items-center gap-0.5 shrink-0">
                    <span className="px-1.5 py-0.5 rounded-full bg-border/80 text-[11px] font-bold text-muted">
                      {col.count}
                    </span>
                    {renderColumnHeaderActions?.(col.name, col.items)}
                    <button
                      type="button"
                      onClick={() => onOpenCreate(col.name)}
                      className="p-1 rounded text-muted hover:text-text hover:bg-border transition-colors"
                      title={t('kanban.addTaskInColumn', { column: col.name })}
                    >
                      <Plus size={13} />
                    </button>
                    {(canRename || onToggleHideColumn || (col.optionId && onDeleteColumn)) && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation()
                          menuAnchorRef.current = e.currentTarget
                          setMenuCol((prev) =>
                            prev?.name === col.name
                              ? null
                              : { optionId: col.optionId, name: col.name, color: col.color }
                          )
                        }}
                        className="p-1 rounded text-muted hover:text-text hover:bg-border transition-colors"
                        title={t('kanban.columnOptions')}
                      >
                        <MoreHorizontal size={13} />
                      </button>
                    )}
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
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {GITHUB_COLUMN_COLORS.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => setNewColColor(c.id)}
                        title={c.id}
                        style={{
                          width: '16px',
                          height: '16px',
                          borderRadius: '9999px',
                          backgroundColor: c.hex,
                          outline: newColColor === c.id ? '2px solid var(--accent)' : 'none',
                          outlineOffset: '2px',
                          opacity: newColColor === c.id ? 1 : 0.72,
                        }}
                        className="transition-transform hover:scale-110"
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

      {/* Mini Color Picker Popover (click on column dot) */}
      <PortalPopover
        isOpen={Boolean(colorPickerCol)}
        anchorRef={colorPickerAnchorRef}
        onClose={() => setColorPickerCol(null)}
        align="left"
        preferredPlacement="bottom"
        minWidth={172}
        className="rounded-xl p-2.5 text-xs"
      >
        {colorPickerCol && (
          <div className="flex flex-col gap-2">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-muted">
              {t('kanban.changeColor')}
            </span>
            <div className="flex items-center gap-2 flex-wrap">
              {GITHUB_COLUMN_COLORS.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  title={c.id}
                  onClick={() => {
                    const target = colorPickerCol
                    setColorPickerCol(null)
                    onChangeColumnColor?.(target.optionId, target.name, c.id)
                  }}
                  style={{
                    width: '18px',
                    height: '18px',
                    borderRadius: '9999px',
                    backgroundColor: c.hex,
                  }}
                  className="hover:scale-115 transition-transform"
                />
              ))}
            </div>
          </div>
        )}
      </PortalPopover>

      {/* Column "..." Actions Menu Popover */}
      <PortalPopover
        isOpen={Boolean(menuCol)}
        anchorRef={menuAnchorRef}
        onClose={() => setMenuCol(null)}
        align="right"
        preferredPlacement="bottom"
        minWidth={196}
        className="rounded-xl py-1 text-xs"
      >
        {menuCol && (
          <div className="flex flex-col">
            {menuCol.optionId && onRenameColumn && (
              <button
                type="button"
                onClick={() => {
                  const target = menuCol
                  setMenuCol(null)
                  handleStartRename(target.optionId!, target.name)
                }}
                className="flex items-center gap-2 px-3 py-1.5 text-left text-text hover:bg-border transition-colors"
              >
                <Pencil size={12} className="text-muted" />
                <span>{t('kanban.renameColumn')}</span>
              </button>
            )}

            {menuCol.optionId && onChangeColumnColor && (
              <div className="px-3 py-1.5 border-y border-border/50 my-0.5 flex flex-col gap-1.5">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-muted">
                  {t('kanban.changeColor')}
                </span>
                <div className="flex items-center gap-1.5 flex-wrap">
                  {GITHUB_COLUMN_COLORS.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      title={c.id}
                      onClick={() => {
                        const target = menuCol
                        setMenuCol(null)
                        onChangeColumnColor(target.optionId!, target.name, c.id)
                      }}
                      style={{
                        width: '15px',
                        height: '15px',
                        borderRadius: '9999px',
                        backgroundColor: c.hex,
                        outline:
                          menuCol.color?.toUpperCase() === c.id ? '2px solid var(--accent)' : 'none',
                        outlineOffset: '1px',
                      }}
                      className="hover:scale-115 transition-transform"
                    />
                  ))}
                </div>
              </div>
            )}

            {onToggleHideColumn && (
              <button
                type="button"
                onClick={() => {
                  const name = menuCol.name
                  setMenuCol(null)
                  onToggleHideColumn(name)
                }}
                className="flex items-center gap-2 px-3 py-1.5 text-left text-text hover:bg-border transition-colors"
              >
                <EyeOff size={12} className="text-muted" />
                <span>{t('kanban.hideColumn')}</span>
              </button>
            )}

            {menuCol.optionId && onDeleteColumn && statusOptions.length > 1 && (
              <button
                type="button"
                onClick={() => {
                  const target = menuCol
                  setMenuCol(null)
                  setPendingDeleteCol({ optionId: target.optionId!, name: target.name })
                }}
                className="flex items-center gap-2 px-3 py-1.5 text-left text-red-400 hover:bg-red-500/10 transition-colors"
              >
                <Trash2 size={12} />
                <span>{t('kanban.deleteColumn')}</span>
              </button>
            )}
          </div>
        )}
      </PortalPopover>

      {/* Confirm Delete Column Dialog */}
      <ConfirmDialog
        isOpen={Boolean(pendingDeleteCol)}
        title={t('kanban.deleteColumn')}
        description={
          pendingDeleteCol
            ? t('kanban.deleteColumnConfirm', { column: pendingDeleteCol.name })
            : ''
        }
        confirmLabel={t('kanban.deleteColumn')}
        cancelLabel={t('createModal.cancel')}
        destructive
        onCancel={() => setPendingDeleteCol(null)}
        onConfirm={() => {
          if (pendingDeleteCol) {
            onDeleteColumn?.(pendingDeleteCol.optionId, pendingDeleteCol.name)
          }
          setPendingDeleteCol(null)
        }}
      />
    </div>
  )
}
