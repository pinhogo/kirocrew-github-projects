import React, { useState, useRef, useEffect, useLayoutEffect, useMemo, useCallback } from 'react'
import { createPortal } from 'react-dom'
import { Ghost } from 'lucide-react'
import { useChatLauncher } from '@kirocrew/app-sdk'
import { GitHubTask } from '../types'
import { useI18n } from '../i18n'
import {
  AgentAction,
  buildColumnAgentActions,
  buildTaskAgentActions,
} from '../utils/agentPrompts'

interface PopoverPosition {
  top: number
  left: number
}

interface AgentPopoverProps {
  headerTitle: string
  headerSubtitle?: string
  triggerTooltip: string
  actions: AgentAction[]
  className?: string
  size?: number
  disabled?: boolean
}

const MENU_WIDTH = 272
const VIEWPORT_PADDING = 8
const TRIGGER_GAP = 6

function computePosition(
  triggerRect: DOMRect,
  menuWidth: number,
  menuHeight: number
): PopoverPosition {
  const vw = window.innerWidth
  const vh = window.innerHeight

  let left = triggerRect.right - menuWidth
  if (left < VIEWPORT_PADDING) {
    left = Math.min(triggerRect.left, vw - menuWidth - VIEWPORT_PADDING)
  }
  left = Math.max(VIEWPORT_PADDING, Math.min(left, vw - menuWidth - VIEWPORT_PADDING))

  const spaceBelow = vh - triggerRect.bottom - VIEWPORT_PADDING
  const spaceAbove = triggerRect.top - VIEWPORT_PADDING

  let top: number
  if (spaceBelow >= menuHeight + TRIGGER_GAP || spaceBelow >= spaceAbove) {
    top = triggerRect.bottom + TRIGGER_GAP
  } else {
    top = triggerRect.top - menuHeight - TRIGGER_GAP
  }

  top = Math.max(VIEWPORT_PADDING, Math.min(top, vh - menuHeight - VIEWPORT_PADDING))

  return { top, left }
}

function AgentPopover({
  headerTitle,
  headerSubtitle,
  triggerTooltip,
  actions,
  className,
  size,
  disabled = false,
}: AgentPopoverProps) {
  const { openChat } = useChatLauncher()
  const [open, setOpen] = useState(false)
  const [position, setPosition] = useState<PopoverPosition>({ top: 0, left: 0 })
  const triggerRef = useRef<HTMLButtonElement | null>(null)
  const menuRef = useRef<HTMLDivElement | null>(null)

  const updatePosition = useCallback(() => {
    const triggerEl = triggerRef.current
    if (!triggerEl) return
    const rect = triggerEl.getBoundingClientRect()
    const menuEl = menuRef.current
    const width = menuEl?.offsetWidth || MENU_WIDTH
    const height = menuEl?.offsetHeight || 260
    setPosition(computePosition(rect, width, height))
  }, [])

  useLayoutEffect(() => {
    if (!open) return
    updatePosition()
  }, [open, updatePosition, actions.length])

  useEffect(() => {
    if (!open) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation()
        setOpen(false)
      }
    }

    const handleMouseDown = (e: MouseEvent) => {
      const target = e.target as Node | null
      if (!target) return
      if (triggerRef.current?.contains(target)) return
      if (menuRef.current?.contains(target)) return
      setOpen(false)
    }

    const handleScroll = (e: Event) => {
      const target = e.target as Node | null
      if (target && menuRef.current?.contains(target)) return
      setOpen(false)
    }

    const handleResize = () => {
      setOpen(false)
    }

    window.addEventListener('keydown', handleKeyDown)
    document.addEventListener('mousedown', handleMouseDown)
    window.addEventListener('scroll', handleScroll, true)
    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('mousedown', handleMouseDown)
      window.removeEventListener('scroll', handleScroll, true)
      window.removeEventListener('resize', handleResize)
    }
  }, [open])

  const handleToggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation()
    e.preventDefault()
    if (disabled) return
    if (!open && triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect()
      setPosition(computePosition(rect, MENU_WIDTH, 260))
    }
    setOpen((prev) => !prev)
  }

  const handleSelectAction = (
    e: React.MouseEvent<HTMLButtonElement>,
    action: AgentAction
  ) => {
    e.stopPropagation()
    e.preventDefault()
    setOpen(false)
    openChat({
      agent: action.agent,
      message: action.message,
      autoSend: action.autoSend,
    })
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        disabled={disabled}
        onClick={handleToggle}
        onMouseDown={(e) => e.stopPropagation()}
        title={triggerTooltip}
        aria-label={triggerTooltip}
        aria-expanded={open}
        aria-haspopup="menu"
        className={
          className ||
          'p-1 rounded hover:bg-border text-muted hover:text-accent transition-all disabled:opacity-30 disabled:cursor-not-allowed'
        }
      >
        <Ghost size={size ?? 12} />
      </button>

      {open &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={menuRef}
            role="menu"
            onClick={(e) => e.stopPropagation()}
            onMouseDown={(e) => e.stopPropagation()}
            style={{
              position: 'fixed',
              top: `${position.top}px`,
              left: `${position.left}px`,
              width: `${MENU_WIDTH}px`,
              zIndex: 9999,
              backgroundColor: 'var(--bg-elevated, var(--card, var(--bg, #1e1e2e)))',
              borderColor: 'var(--border)',
              boxShadow: '0 14px 36px rgba(0, 0, 0, 0.55)',
            }}
            className="border border-border rounded-xl overflow-hidden text-xs select-none"
          >
            <div
              style={{ backgroundColor: 'var(--bg, #16161c)' }}
              className="flex items-center justify-between gap-2 px-3 py-2 border-b border-border/60"
            >
              <div className="flex items-center gap-1.5 min-w-0">
                <Ghost size={13} className="text-accent shrink-0" />
                <span className="font-semibold text-[11px] text-text truncate">
                  {headerTitle}
                </span>
              </div>
              {headerSubtitle && (
                <span className="text-[10px] font-medium text-muted shrink-0 px-1.5 py-0.5 rounded bg-border/60">
                  {headerSubtitle}
                </span>
              )}
            </div>

            <div className="max-h-80 overflow-y-auto py-1">
              {actions.map((action) => (
                <button
                  key={action.id}
                  type="button"
                  role="menuitem"
                  onClick={(e) => handleSelectAction(e, action)}
                  className="w-full text-left px-3 py-2 hover:bg-border/70 transition-colors flex flex-col gap-0.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-medium text-xs text-text leading-tight">
                      {action.label}
                    </span>
                    {action.agent && (
                      <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-accent/15 text-accent shrink-0">
                        {action.agent}
                      </span>
                    )}
                  </div>
                  <span className="text-[10px] text-muted leading-snug">
                    {action.description}
                  </span>
                </button>
              ))}
            </div>
          </div>,
          document.body
        )}
    </>
  )
}

export interface TaskAgentMenuProps {
  task: GitHubTask
  projectTitle?: string
  projectNumber?: number
  owner?: string
  className?: string
  size?: number
}

export function TaskAgentMenu({
  task,
  projectTitle,
  projectNumber,
  owner,
  className,
  size,
}: TaskAgentMenuProps) {
  const { locale, t } = useI18n()

  const actions = useMemo(
    () =>
      buildTaskAgentActions(
        task,
        { projectTitle, projectNumber, owner },
        locale
      ),
    [task, projectTitle, projectNumber, owner, locale]
  )

  return (
    <AgentPopover
      headerTitle={t('agentMenu.taskHeader')}
      headerSubtitle={task.number ? `#${task.number}` : t('taskCard.draft')}
      triggerTooltip={t('agentMenu.taskTriggerTooltip')}
      actions={actions}
      className={className}
      size={size}
    />
  )
}

export interface ColumnAgentMenuProps {
  columnName: string
  tasks: GitHubTask[]
  projectTitle?: string
  projectNumber?: number
  owner?: string
  className?: string
  size?: number
}

export function ColumnAgentMenu({
  columnName,
  tasks,
  projectTitle,
  projectNumber,
  owner,
  className,
  size,
}: ColumnAgentMenuProps) {
  const { locale, t } = useI18n()

  const actions = useMemo(
    () =>
      buildColumnAgentActions(
        columnName,
        tasks,
        { projectTitle, projectNumber, owner },
        locale
      ),
    [columnName, tasks, projectTitle, projectNumber, owner, locale]
  )

  if (tasks.length === 0) {
    return null
  }

  const countLabel =
    tasks.length === 1
      ? t('agentMenu.columnTaskCountSingular')
      : t('agentMenu.columnTaskCount', { count: tasks.length })

  return (
    <AgentPopover
      headerTitle={t('agentMenu.columnHeader', { column: columnName })}
      headerSubtitle={countLabel}
      triggerTooltip={t('agentMenu.columnTriggerTooltip', { column: columnName })}
      actions={actions}
      className={className}
      size={size}
    />
  )
}
