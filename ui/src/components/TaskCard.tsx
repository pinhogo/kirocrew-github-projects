import React, { useState, useRef } from 'react'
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
  const isDone = isDoneStatus(task.status)
  const doneTarget = findDoneStatusName(statusOptions)
  const decodedTitle = decodeUnicodeEscapes(task.title)

  const handleToggleStatusMenu = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation()
    setShowStatusMenu((prev) => !prev)
  }

  const handleDragStart = (e: React.DragEvent<HTMLDivElement>) => {
    setIsDragging(true)
    setShowStatusMenu(false)
    e.dataTransfer.setData(
      'text/plain',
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
                className="text-muted hover:text-text opacity-0 group-hover:opacity-100 transition-opacity p-0.5 shrink-0"
                title={t('taskCard.openOnGitHub')}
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
              className="p-1 rounded hover:bg-border text-muted hover:text-text opacity-0 group-hover:opacity-100 transition-all"
              title={t('taskCard.moveToAnotherStatus')}
            >
              <ArrowRight size={13} />
            </button>
            <PortalPopover
              isOpen={showStatusMenu}
              anchorRef={moveBtnRef}
              onClose={() => setShowStatusMenu(false)}
              align="right"
              preferredPlacement="top"
              offset={4}
              minWidth={MENU_WIDTH}
              className="py-1"
            >
              <div
                style={{ backgroundColor: 'var(--bg, #16161c)' }}
                className="px-2.5 py-1.5 text-[10px] font-semibold text-muted uppercase tracking-wider border-b border-border/60"
              >
                {t('taskCard.moveTaskTo')}
              </div>
              <div className="max-h-48 overflow-y-auto py-0.5">
                {statusOptions.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      setShowStatusMenu(false)
                      if (opt.name !== task.status) {
                        onMoveStatus(task.id, opt.name)
                      }
                    }}
                    className={`w-full text-left px-2.5 py-1.5 hover:bg-border transition-colors truncate ${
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
              className="opacity-0 group-hover:opacity-100 hover:text-emerald-400 text-muted transition-all p-1"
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
            className="opacity-0 group-hover:opacity-100 hover:text-red-400 text-muted transition-all p-1"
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
