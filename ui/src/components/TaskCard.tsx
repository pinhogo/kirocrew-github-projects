import React, { useState, useRef, useEffect } from 'react'
import { CheckCircle2, ExternalLink, Trash2, ArrowRight } from 'lucide-react'
import { GitHubTask, StatusOption } from '../types'
import { findDoneStatusName, isDoneStatus } from '../utils/status'
import { decodeUnicodeEscapes } from '../utils/unicode'
import { useI18n } from '../i18n'
import { PortalPopover } from './PortalPopover'
import { ConfirmDialog } from './ConfirmDialog'

export interface TaskCardProps {
  task: GitHubTask
  statusOptions: StatusOption[]
  onMoveStatus: (taskId: string, newStatus: string) => void
  onDelete: (taskId: string) => void
  onSelectTask?: (task: GitHubTask) => void
  extraActions?: React.ReactNode
  dropPosition?: 'before' | 'after' | null
  onCardDragOver?: (e: React.DragEvent<HTMLDivElement>, task: GitHubTask) => void
  onCardDrop?: (e: React.DragEvent<HTMLDivElement>, task: GitHubTask) => void
}

const MENU_WIDTH = 180
const KAN_TASK_MIME = 'application/x-kan-task'

export function TaskCard({
  task,
  statusOptions,
  onMoveStatus,
  onDelete,
  onSelectTask,
  extraActions,
  dropPosition,
  onCardDragOver,
  onCardDrop,
}: TaskCardProps) {
  const { t } = useI18n()
  const [showStatusMenu, setShowStatusMenu] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const moveBtnRef = useRef<HTMLButtonElement>(null)
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([])
  const isDone = isDoneStatus(task.status)
  const doneTarget = findDoneStatusName(statusOptions)
  const decodedTitle = decodeUnicodeEscapes(task.title)

  useEffect(() => {
    if (!showStatusMenu || statusOptions.length === 0) return
    const activeIdx = statusOptions.findIndex((opt) => opt.name === task.status)
    const targetIdx = activeIdx >= 0 ? activeIdx : 0
    const rafId = window.requestAnimationFrame(() => {
      optionRefs.current[targetIdx]?.focus()
    })
    return () => window.cancelAnimationFrame(rafId)
  }, [showStatusMenu, statusOptions, task.status])

  const closeStatusMenu = (restoreFocus = false) => {
    setShowStatusMenu(false)
    if (restoreFocus) {
      window.requestAnimationFrame(() => {
        moveBtnRef.current?.focus()
      })
    }
  }

  const handleToggleStatusMenu = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation()
    setShowStatusMenu((prev) => !prev)
  }

  const handleSelectStatus = (statusName: string) => {
    closeStatusMenu(true)
    if (statusName !== task.status) {
      onMoveStatus(task.id, statusName)
    }
  }

  const handleStatusMenuKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number,
    statusName: string
  ) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      e.stopPropagation()
      const next = (idx + 1) % statusOptions.length
      optionRefs.current[next]?.focus()
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      e.stopPropagation()
      const prev = (idx - 1 + statusOptions.length) % statusOptions.length
      optionRefs.current[prev]?.focus()
    } else if (e.key === 'Home') {
      e.preventDefault()
      e.stopPropagation()
      optionRefs.current[0]?.focus()
    } else if (e.key === 'End') {
      e.preventDefault()
      e.stopPropagation()
      optionRefs.current[statusOptions.length - 1]?.focus()
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      e.stopPropagation()
      handleSelectStatus(statusName)
    } else if (e.key === 'Escape') {
      e.preventDefault()
      e.stopPropagation()
      closeStatusMenu(true)
    }
  }

  const handleDragStart = (e: React.DragEvent<HTMLDivElement>) => {
    setIsDragging(true)
    setShowStatusMenu(false)
    e.dataTransfer.setData(
      KAN_TASK_MIME,
      JSON.stringify({ taskId: task.id, currentStatus: task.status })
    )
    e.dataTransfer.effectAllowed = 'move'
  }

  const handleDragEnd = () => {
    setIsDragging(false)
  }

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragOver={(e) => onCardDragOver?.(e, task)}
      onDrop={(e) => onCardDrop?.(e, task)}
      onClick={() => onSelectTask?.(task)}
      style={{
        boxShadow:
          dropPosition === 'before'
            ? 'inset 0 2px 0 0 var(--accent)'
            : dropPosition === 'after'
              ? 'inset 0 -2px 0 0 var(--accent)'
              : undefined,
      }}
      className={`group relative flex flex-col gap-1.5 p-2.5 rounded-lg bg-bg border border-border hover:border-border-strong hover:shadow-md transition-all overflow-hidden ${
        onSelectTask ? 'cursor-pointer' : ''
      } ${isDragging ? 'opacity-50' : ''}`}
    >
      {/* Title & External Link / Extra Actions */}
      <div className="flex items-start justify-between gap-2 min-w-0">
        <span className="text-xs font-semibold leading-snug line-clamp-2 text-text min-w-0 flex-1 break-words">
          {decodeUnicodeEscapes(task.title)}
        </span>
        {(extraActions || task.url) && (
          <div
            className="flex items-center gap-0.5 shrink-0"
            onClick={(e) => e.stopPropagation()}
          >
            {extraActions}
            {task.url && (
              <a
                href={task.url}
                target="_blank"
                rel="noreferrer"
                draggable={false}
                onClick={(e) => e.stopPropagation()}
                className="text-muted hover:text-text opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 focus:opacity-100 focus-visible:opacity-100 transition-opacity p-0.5 shrink-0"
                title={t('taskCard.openOnGitHub')}
                aria-label={t('taskCard.openOnGitHub')}
              >
                <ExternalLink size={12} />
              </a>
            )}
          </div>
        )}
      </div>

      {/* Meta Information: #number, Repo, Type */}
      <div className="flex items-center justify-between gap-2 text-[11px] text-muted pt-0.5 min-w-0">
        <div className="flex items-center gap-1.5 min-w-0 flex-1 overflow-hidden">
          {task.number ? (
            <span className="font-mono text-muted/80 shrink-0">#{task.number}</span>
          ) : (
            <span className="text-[10px] bg-border px-1.5 py-0.2 rounded font-mono font-medium shrink-0">
              {t('taskCard.draft')}
            </span>
          )}
          {task.repository && (
            <span className="text-muted/60 text-[10px] truncate min-w-0">
              {task.repository}
            </span>
          )}
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-0.5 shrink-0" onClick={(e) => e.stopPropagation()}>
          {/* Quick Status Mover Dropdown */}
          <div className="relative">
            <button
              ref={moveBtnRef}
              type="button"
              onClick={handleToggleStatusMenu}
              className={`p-1 rounded hover:bg-border text-muted hover:text-text transition-all ${
                showStatusMenu
                  ? 'opacity-100'
                  : 'opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 focus:opacity-100 focus-visible:opacity-100'
              }`}
              title={t('taskCard.moveToAnotherStatus')}
              aria-label={t('taskCard.moveToAnotherStatus')}
              aria-haspopup="menu"
              aria-expanded={showStatusMenu}
            >
              <ArrowRight size={13} />
            </button>
            <PortalPopover
              isOpen={showStatusMenu}
              anchorRef={moveBtnRef}
              onClose={() => closeStatusMenu(false)}
              align="right"
              preferredPlacement="top"
              offset={4}
              minWidth={MENU_WIDTH}
              role="menu"
              className="py-1"
            >
              <div
                style={{ backgroundColor: 'var(--bg, #16161c)' }}
                className="px-2.5 py-1.5 text-[10px] font-semibold text-muted uppercase tracking-wider border-b border-border/60"
              >
                {t('taskCard.moveTaskTo')}
              </div>
              <div className="max-h-48 overflow-y-auto py-0.5">
                {statusOptions.map((opt, idx) => (
                  <button
                    key={opt.id}
                    ref={(el) => {
                      optionRefs.current[idx] = el
                    }}
                    type="button"
                    role="menuitemradio"
                    aria-checked={opt.name === task.status}
                    onClick={(e) => {
                      e.stopPropagation()
                      handleSelectStatus(opt.name)
                    }}
                    onKeyDown={(e) => handleStatusMenuKeyDown(e, idx, opt.name)}
                    className={`w-full text-left px-2.5 py-1.5 hover:bg-border focus:bg-border focus:outline-none transition-colors truncate ${
                      opt.name === task.status ? 'text-accent font-semibold' : 'text-text'
                    }`}
                  >
                    {opt.name}
                  </button>
                ))}
              </div>
            </PortalPopover>
          </div>

          {/* Mark as Done */}
          {!isDone && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                onMoveStatus(task.id, doneTarget)
              }}
              title={t('taskCard.completeTask')}
              aria-label={t('taskCard.completeTask')}
              className="opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 focus:opacity-100 focus-visible:opacity-100 hover:text-emerald-400 text-muted transition-all p-1"
            >
              <CheckCircle2 size={13} />
            </button>
          )}

          {/* Delete Action */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              setShowDeleteConfirm(true)
            }}
            title={t('taskCard.removeFromProject')}
            aria-label={t('taskCard.removeFromProject')}
            className="opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 focus:opacity-100 focus-visible:opacity-100 hover:text-red-400 text-muted transition-all p-1"
          >
            <Trash2 size={13} />
          </button>
        </div>
      </div>

      <ConfirmDialog
        isOpen={showDeleteConfirm}
        title={t('taskCard.removeFromProject')}
        description={t('taskCard.deleteConfirm', { title: decodedTitle })}
        destructive
        onCancel={() => setShowDeleteConfirm(false)}
        onConfirm={() => {
          setShowDeleteConfirm(false)
          onDelete(task.id)
        }}
      />
    </div>
  )
}
