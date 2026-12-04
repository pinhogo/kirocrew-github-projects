import React, { useState, useRef, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { CheckCircle2, ExternalLink, Trash2, ArrowRight } from 'lucide-react'
import { GitHubTask, StatusOption } from '../types'
import { findDoneStatusName, isDoneStatus } from '../utils/status'
import { decodeUnicodeEscapes } from '../utils/unicode'

export interface TaskCardProps {
  task: GitHubTask
  statusOptions: StatusOption[]
  onMoveStatus: (taskId: string, newStatus: string) => void
  onDelete: (taskId: string) => void
  onSelectTask?: (task: GitHubTask) => void
  extraActions?: React.ReactNode
}

interface MenuPosition {
  left: number
  top?: number
  bottom?: number
}

const MENU_WIDTH = 180
const VIEWPORT_PADDING = 8

export function TaskCard({
  task,
  statusOptions,
  onMoveStatus,
  onDelete,
  onSelectTask,
  extraActions,
}: TaskCardProps) {
  const [showStatusMenu, setShowStatusMenu] = useState(false)
  const [menuPos, setMenuPos] = useState<MenuPosition | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const moveBtnRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const isDone = isDoneStatus(task.status)
  const doneTarget = findDoneStatusName(statusOptions)

  const computeMenuPosition = (): MenuPosition | null => {
    const btn = moveBtnRef.current
    if (!btn) return null
    const rect = btn.getBoundingClientRect()
    const estimatedHeight = Math.min(statusOptions.length * 30 + 36, 240)
    const spaceAbove = rect.top - VIEWPORT_PADDING
    const spaceBelow = window.innerHeight - rect.bottom - VIEWPORT_PADDING

    const left = Math.max(
      VIEWPORT_PADDING,
      Math.min(rect.right - MENU_WIDTH, window.innerWidth - MENU_WIDTH - VIEWPORT_PADDING)
    )

    if (spaceAbove >= estimatedHeight || spaceAbove >= spaceBelow) {
      return { left, bottom: window.innerHeight - rect.top + 4 }
    }
    return { left, top: rect.bottom + 4 }
  }

  const handleToggleStatusMenu = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation()
    if (showStatusMenu) {
      setShowStatusMenu(false)
      return
    }
    const pos = computeMenuPosition()
    if (pos) {
      setMenuPos(pos)
      setShowStatusMenu(true)
    }
  }

  useEffect(() => {
    if (!showStatusMenu) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowStatusMenu(false)
    }
    const handleResize = () => setShowStatusMenu(false)
    const handleScroll = (e: Event) => {
      if (menuRef.current && e.target instanceof Node && menuRef.current.contains(e.target)) {
        return
      }
      setShowStatusMenu(false)
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('resize', handleResize)
    window.addEventListener('scroll', handleScroll, true)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('scroll', handleScroll, true)
    }
  }, [showStatusMenu])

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
      onClick={() => onSelectTask?.(task)}
      className={`group relative flex flex-col gap-1.5 p-2.5 rounded-lg bg-bg border border-border hover:border-border-strong hover:shadow-md transition-all ${
        onSelectTask ? 'cursor-pointer' : ''
      } ${isDragging ? 'opacity-50' : ''}`}
    >
      {/* Title & External Link / Extra Actions */}
      <div className="flex items-start justify-between gap-2">
        <span className="text-xs font-semibold leading-snug line-clamp-2 text-text">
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
                title="Abrir no GitHub"
              >
                <ExternalLink size={12} />
              </a>
            )}
          </div>
        )}
      </div>

      {/* Meta Information: #number, Repo, Type */}
      <div className="flex items-center justify-between text-[11px] text-muted pt-0.5">
        <div className="flex items-center gap-1.5 flex-wrap">
          {task.number ? (
            <span className="font-mono text-muted/80">#{task.number}</span>
          ) : (
            <span className="text-[10px] bg-border px-1.5 py-0.2 rounded font-mono font-medium">
              DRAFT
            </span>
          )}
          {task.repository && (
            <span className="text-muted/60 text-[10px] truncate max-w-[130px]">
              {task.repository}
            </span>
          )}
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
          {/* Quick Status Mover Dropdown */}
          <div className="relative">
            <button
              ref={moveBtnRef}
              type="button"
              onClick={handleToggleStatusMenu}
              className="p-1 rounded hover:bg-border text-muted hover:text-text opacity-0 group-hover:opacity-100 transition-all"
              title="Mover para outro status"
            >
              <ArrowRight size={13} />
            </button>
            {showStatusMenu &&
              menuPos &&
              createPortal(
                <>
                  <div
                    className="fixed inset-0 z-[9999]"
                    onClick={(e) => {
                      e.stopPropagation()
                      setShowStatusMenu(false)
                    }}
                  />
                  <div
                    ref={menuRef}
                    style={{
                      left: `${menuPos.left}px`,
                      ...(menuPos.top !== undefined ? { top: `${menuPos.top}px` } : {}),
                      ...(menuPos.bottom !== undefined ? { bottom: `${menuPos.bottom}px` } : {}),
                    }}
                    onClick={(e) => e.stopPropagation()}
                    className="fixed z-[9999] min-w-[180px] bg-surface border border-border rounded-lg shadow-xl py-1 text-xs animate-in fade-in zoom-in-95"
                  >
                    <div className="px-2.5 py-1 text-[10px] font-semibold text-muted uppercase tracking-wider border-b border-border/50">
                      Mover tarefa para:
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
                  </div>
                </>,
                document.body
              )}
          </div>

          {/* Mark as Done */}
          {!isDone && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                onMoveStatus(task.id, doneTarget)
              }}
              title="Concluir tarefa (Done)"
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
              if (
                window.confirm(
                  `Deseja realmente excluir a tarefa "${decodeUnicodeEscapes(task.title)}"?`
                )
              ) {
                onDelete(task.id)
              }
            }}
            title="Excluir do projeto"
            className="opacity-0 group-hover:opacity-100 hover:text-red-400 text-muted transition-all p-1"
          >
            <Trash2 size={13} />
          </button>
        </div>
      </div>
    </div>
  )
}
