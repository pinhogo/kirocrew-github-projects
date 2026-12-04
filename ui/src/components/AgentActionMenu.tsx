import React, { useState, useRef, useMemo } from 'react'
import { Ghost } from 'lucide-react'
import { useChatLauncher } from '@kirocrew/app-sdk'
import { GitHubTask } from '../types'
import { useI18n } from '../i18n'
import { PortalPopover } from './PortalPopover'
import {
  AgentAction,
  buildColumnAgentActions,
  buildTaskAgentActions,
} from '../utils/agentPrompts'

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
const TRIGGER_GAP = 6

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
  const triggerRef = useRef<HTMLButtonElement | null>(null)

  const handleToggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation()
    e.preventDefault()
    if (disabled) return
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

      <PortalPopover
        isOpen={open}
        anchorRef={triggerRef}
        onClose={() => setOpen(false)}
        align="right"
        preferredPlacement="bottom"
        offset={TRIGGER_GAP}
        width={MENU_WIDTH}
        role="menu"
        className="rounded-xl select-none"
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
      </PortalPopover>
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
