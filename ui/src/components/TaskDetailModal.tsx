import React, { useState, useEffect, useCallback } from 'react'
import { createPortal } from 'react-dom'
import {
  X,
  ExternalLink,
  CheckCircle2,
  CircleDot,
  RotateCcw,
  Trash2,
  FolderMinus,
  MessageSquare,
  Send,
  Loader2,
  AlertTriangle,
  RefreshCw,
} from 'lucide-react'
import { useAppApi, fmtDateTime } from '@kirocrew/app-sdk'
import { MarkdownRenderer } from '@kirocrew/app-sdk/ui'
import { GitHubTask, StatusOption } from '../types'
import { findDoneStatusName, isDoneStatus } from '../utils/status'
import { decodeUnicodeEscapes } from '../utils/unicode'
import { useI18n } from '../i18n'
import { ConfirmDialog } from './ConfirmDialog'

export interface TaskDetailModalProps {
  task: GitHubTask | null
  statusOptions: StatusOption[]
  onClose: () => void
  onMoveStatus: (taskId: string, newStatus: string) => void
  onRemoveFromProject: (taskId: string) => void
  onIssueDeleted?: (taskId: string) => void
  headerActions?: React.ReactNode
}

interface IssueComment {
  id: string
  author: string
  body: string
  createdAt: string
}

interface IssueLabel {
  name: string
  color?: string
}

interface IssueDetailsResponse {
  ok?: boolean
  state?: string
  title?: string
  body?: string
  url?: string
  comments?: IssueComment[]
  labels?: IssueLabel[]
  assignees?: string[]
  error?: string
}

function formatTimestamp(iso?: string): string {
  if (!iso) return ''
  try {
    return fmtDateTime(iso) || iso
  } catch {
    return iso
  }
}

export function TaskDetailModal({
  task,
  statusOptions,
  onClose,
  onMoveStatus,
  onRemoveFromProject,
  onIssueDeleted,
  headerActions,
}: TaskDetailModalProps) {
  const api = useAppApi()
  const { t } = useI18n()

  const [detailsLoading, setDetailsLoading] = useState(false)
  const [detailsError, setDetailsError] = useState<string | null>(null)
  const [issueState, setIssueState] = useState<string | null>(null)
  const [issueBody, setIssueBody] = useState<string | null>(null)
  const [comments, setComments] = useState<IssueComment[]>([])
  const [labels, setLabels] = useState<IssueLabel[]>([])
  const [assignees, setAssignees] = useState<string[]>([])

  const [commentText, setCommentText] = useState('')
  const [submittingComment, setSubmittingComment] = useState(false)
  const [togglingState, setTogglingState] = useState(false)
  const [confirmingDeleteIssue, setConfirmingDeleteIssue] = useState(false)
  const [confirmingRemove, setConfirmingRemove] = useState(false)
  const [deletingIssue, setDeletingIssue] = useState(false)
  const [actionError, setActionError] = useState<string | null>(null)

  const isGitHubIssue = Boolean(task?.repository && task?.number)

  // Close on Escape key
  useEffect(() => {
    if (!task) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [task, onClose])

  // Reset transient state when switching tasks
  useEffect(() => {
    setIssueState(null)
    setIssueBody(null)
    setComments([])
    setLabels([])
    setAssignees([])
    setDetailsError(null)
    setActionError(null)
    setCommentText('')
    setConfirmingDeleteIssue(false)
  }, [task?.id])

  const fetchIssueDetails = useCallback(
    async (repository: string, number: number, isCancelled?: () => boolean) => {
      setDetailsLoading(true)
      setDetailsError(null)
      try {
        const res = await api.post<IssueDetailsResponse>(
          '/apps/github-projects/api/issue/details',
          { repository, number }
        )
        if (isCancelled?.()) return
        if (res && res.ok) {
          setIssueState((res.state || 'OPEN').toUpperCase())
          if (typeof res.body === 'string') {
            setIssueBody(res.body)
          }
          setComments(Array.isArray(res.comments) ? res.comments : [])
          setLabels(Array.isArray(res.labels) ? res.labels : [])
          setAssignees(Array.isArray(res.assignees) ? res.assignees : [])
        } else {
          setDetailsError(res?.error || 'Failed to load issue details.')
        }
      } catch (err: any) {
        if (isCancelled?.()) return
        setDetailsError(err?.message || 'Failed to load issue details.')
      } finally {
        if (!isCancelled?.()) {
          setDetailsLoading(false)
        }
      }
    },
    [api]
  )

  useEffect(() => {
    if (!task || !task.repository || !task.number) return
    let cancelled = false
    fetchIssueDetails(task.repository, task.number, () => cancelled)
    return () => {
      cancelled = true
    }
  }, [task?.id, task?.repository, task?.number, fetchIssueDetails])

  if (!task) return null

  const decodedTitle = decodeUnicodeEscapes(task.title)
  const rawBody = issueBody !== null ? issueBody : task.body || ''
  const decodedBody = decodeUnicodeEscapes(rawBody).trim()
  const isDone = isDoneStatus(task.status)
  const doneTarget = findDoneStatusName(statusOptions)
  const isClosed = issueState === 'CLOSED'

  // Ensure current status is selectable even if not present in statusOptions
  const selectOptions = statusOptions.some((opt) => opt.name === task.status)
    ? statusOptions
    : task.status
      ? [{ id: task.status, name: task.status }, ...statusOptions]
      : statusOptions

  const handleAddComment = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!task.repository || !task.number || !commentText.trim()) return

    setSubmittingComment(true)
    setActionError(null)
    try {
      const res = await api.post<{ ok?: boolean; error?: string }>(
        '/apps/github-projects/api/issue/comment',
        {
          repository: task.repository,
          number: task.number,
          body: commentText.trim(),
        }
      )
      if (res && res.ok) {
        setCommentText('')
        await fetchIssueDetails(task.repository, task.number)
      } else {
        setActionError(res?.error || t('taskDetail.commentError'))
      }
    } catch (err: any) {
      setActionError(err?.message || t('taskDetail.commentError'))
    } finally {
      setSubmittingComment(false)
    }
  }

  const handleToggleIssueState = async () => {
    if (!task.repository || !task.number) return
    const action = isClosed ? 'reopen' : 'close'
    setTogglingState(true)
    setActionError(null)
    try {
      const res = await api.post<{ ok?: boolean; state?: string; error?: string }>(
        '/apps/github-projects/api/issue/state',
        {
          repository: task.repository,
          number: task.number,
          action,
        }
      )
      if (res && res.ok) {
        setIssueState((res.state || (action === 'close' ? 'CLOSED' : 'OPEN')).toUpperCase())
      } else {
        setActionError(res?.error || t('taskDetail.stateError'))
      }
    } catch (err: any) {
      setActionError(err?.message || t('taskDetail.stateError'))
    } finally {
      setTogglingState(false)
    }
  }

  const handleRemoveFromProject = () => {
    setConfirmingRemove(true)
  }

  const handleDeleteIssueOnGitHub = async () => {
    if (!task.repository || !task.number) return
    setDeletingIssue(true)
    setActionError(null)
    try {
      const res = await api.post<{ ok?: boolean; error?: string }>(
        '/apps/github-projects/api/issue/delete',
        {
          repository: task.repository,
          number: task.number,
        }
      )
      if (res && res.ok) {
        onIssueDeleted?.(task.id)
        onClose()
      } else {
        setActionError(res?.error || t('taskDetail.deleteError'))
      }
    } catch (err: any) {
      setActionError(err?.message || t('taskDetail.deleteError'))
    } finally {
      setDeletingIssue(false)
    }
  }

  const modalContent = (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9990,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
        backgroundColor: 'rgba(0, 0, 0, 0.68)',
        backdropFilter: 'blur(4px)',
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
      role="dialog"
      aria-modal="true"
      aria-label={decodedTitle}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '680px',
          maxHeight: '84vh',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          backgroundColor: 'var(--bg-elevated, var(--card, var(--bg, #1e1e2e)))',
          borderColor: 'var(--border)',
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.65)',
        }}
        className="border border-border rounded-xl"
      >
        {/* Header */}
        <div
          style={{ flexShrink: 0, backgroundColor: 'var(--bg, #16161c)' }}
          className="flex items-start justify-between gap-3 px-4 py-3 border-b border-border"
        >
          <div className="min-w-0 flex-1 flex flex-col gap-1">
            <div className="flex items-center gap-2 flex-wrap">
              {task.number ? (
                <span className="text-[11px] font-mono font-semibold text-muted bg-border/60 px-1.5 py-0.5 rounded">
                  #{task.number}
                </span>
              ) : (
                <span className="text-[10px] font-mono font-semibold text-muted bg-border px-1.5 py-0.5 rounded uppercase">
                  {t('taskDetail.badgeDraft')}
                </span>
              )}

              {task.repository && (
                <span className="text-[11px] font-mono text-muted truncate max-w-[260px]">
                  {task.repository}
                </span>
              )}

              {isGitHubIssue && issueState && (
                <span
                  className={`inline-flex items-center gap-1 text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full border ${
                    isClosed
                      ? 'bg-purple-500/10 text-purple-400 border-purple-500/30'
                      : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                  }`}
                >
                  {isClosed ? <CheckCircle2 size={11} /> : <CircleDot size={11} />}
                  {issueState === 'MERGED'
                    ? t('taskDetail.badgeMerged')
                    : isClosed
                      ? t('taskDetail.badgeClosed')
                      : t('taskDetail.badgeOpen')}
                </span>
              )}
            </div>

            <h2
              style={{ fontSize: '14px', lineHeight: 1.35 }}
              className="font-semibold text-text break-words"
            >
              {decodedTitle}
            </h2>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {headerActions}
            {task.url && (
              <a
                href={task.url}
                target="_blank"
                rel="noreferrer"
                title={t('taskDetail.openOnGitHub')}
                className="p-1.5 rounded-lg border border-border text-muted hover:text-text hover:bg-bg transition-colors"
              >
                <ExternalLink size={14} />
              </a>
            )}
            <button
              type="button"
              onClick={onClose}
              title={t('taskDetail.close')}
              className="p-1.5 rounded-lg text-muted hover:text-text hover:bg-bg transition-colors"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Status & Quick Actions Bar */}
        <div
          style={{ flexShrink: 0 }}
          className="flex items-center justify-between gap-3 flex-wrap px-4 py-2 border-b border-border/70 text-xs"
        >
          <div className="flex items-center gap-2">
            <label htmlFor="task-detail-status" className="text-muted font-medium">
              {t('taskDetail.status')}
            </label>
            <select
              id="task-detail-status"
              value={task.status}
              onChange={(e) => onMoveStatus(task.id, e.target.value)}
              className="bg-bg border border-border rounded-lg px-2.5 py-1 text-xs text-text focus:outline-none focus:border-accent cursor-pointer"
            >
              {selectOptions.map((opt) => (
                <option key={opt.id} value={opt.name}>
                  {opt.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {!isDone && (
              <button
                type="button"
                onClick={() => onMoveStatus(task.id, doneTarget)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 font-medium transition-colors"
              >
                <CheckCircle2 size={13} />
                <span>{t('table.complete')}</span>
              </button>
            )}

            {isGitHubIssue && (
              <button
                type="button"
                onClick={handleToggleIssueState}
                disabled={togglingState || detailsLoading}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border font-medium transition-colors disabled:opacity-50 ${
                  isClosed
                    ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20'
                    : 'border-purple-500/30 bg-purple-500/10 text-purple-400 hover:bg-purple-500/20'
                }`}
              >
                {togglingState ? (
                  <Loader2 size={13} className="animate-spin" />
                ) : isClosed ? (
                  <RotateCcw size={13} />
                ) : (
                  <CheckCircle2 size={13} />
                )}
                <span>
                  {togglingState
                    ? isClosed
                      ? t('taskDetail.reopeningIssue')
                      : t('taskDetail.closingIssue')
                    : isClosed
                      ? t('taskDetail.reopenIssue')
                      : t('taskDetail.closeIssue')}
                </span>
              </button>
            )}
          </div>
        </div>

        {/* Scrollable Content */}
        <div
          style={{
            flex: 1,
            minHeight: 0,
            overflowY: 'auto',
            overflowX: 'hidden',
            fontSize: '12px',
          }}
          className="px-4 py-3 flex flex-col gap-4 text-xs"
        >
          {actionError && (
            <div className="p-2.5 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 flex items-center gap-2">
              <AlertTriangle size={14} className="shrink-0" />
              <span>{actionError}</span>
            </div>
          )}

          {/* Labels & Assignees (when loaded) */}
          {isGitHubIssue && (labels.length > 0 || assignees.length > 0) && (
            <div className="flex items-center gap-3 flex-wrap text-[11px]">
              {labels.length > 0 && (
                <div className="flex items-center gap-1.5 flex-wrap">
                  {labels.map((lbl) => (
                    <span
                      key={lbl.name}
                      className="px-2 py-0.5 rounded-full border border-border bg-bg text-text font-medium"
                      style={
                        lbl.color
                          ? {
                              borderColor: `#${lbl.color}55`,
                              backgroundColor: `#${lbl.color}18`,
                            }
                          : undefined
                      }
                    >
                      {lbl.name}
                    </span>
                  ))}
                </div>
              )}
              {assignees.length > 0 && (
                <div className="flex items-center gap-1.5 text-muted">
                  <span className="font-medium">{t('taskDetail.assignees')}:</span>
                  <span className="text-text font-mono">
                    {assignees.map((a) => `@${a}`).join(', ')}
                  </span>
                </div>
              )}
            </div>
          )}

          {/* Description */}
          <section className="flex flex-col gap-1.5">
            <h3 className="text-[11px] font-semibold uppercase tracking-wider text-muted">
              {t('taskDetail.description')}
            </h3>
            <div
              style={{
                backgroundColor: 'var(--bg, #16161c)',
                fontSize: '12px',
                lineHeight: 1.5,
                overflowX: 'auto',
              }}
              className="p-3 rounded-lg border border-border text-text"
            >
              {decodedBody ? (
                <MarkdownRenderer content={decodedBody} />
              ) : (
                <p className="text-muted italic">{t('taskDetail.noDescription')}</p>
              )}
            </div>
          </section>

          {/* Comments Section (GitHub Issues only) */}
          {isGitHubIssue && (
            <section className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <h3 className="text-[11px] font-semibold uppercase tracking-wider text-muted flex items-center gap-1.5">
                  <MessageSquare size={13} />
                  <span>
                    {t('taskDetail.comments')} ({comments.length})
                  </span>
                </h3>
                <button
                  type="button"
                  onClick={() =>
                    task.repository &&
                    task.number &&
                    fetchIssueDetails(task.repository, task.number)
                  }
                  disabled={detailsLoading}
                  className="inline-flex items-center gap-1 text-[11px] text-muted hover:text-text transition-colors disabled:opacity-50"
                >
                  <RefreshCw size={11} className={detailsLoading ? 'animate-spin' : ''} />
                  <span>{t('app.refreshTasks')}</span>
                </button>
              </div>

              {detailsError && (
                <div className="p-2.5 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400">
                  {detailsError}
                </div>
              )}

              {detailsLoading && comments.length === 0 ? (
                <div className="flex items-center gap-2 text-muted py-3">
                  <Loader2 size={14} className="animate-spin" />
                  <span>{t('taskDetail.loading')}</span>
                </div>
              ) : comments.length === 0 ? (
                <p className="text-muted italic py-1">{t('taskDetail.noComments')}</p>
              ) : (
                <div className="flex flex-col gap-2.5">
                  {comments.map((comment, idx) => (
                    <div
                      key={comment.id || `${comment.author}-${comment.createdAt}-${idx}`}
                      className="rounded-lg border border-border bg-bg overflow-hidden"
                    >
                      <div className="flex items-center justify-between gap-2 px-3 py-1.5 bg-surface/60 border-b border-border/60 text-[11px]">
                        <span className="font-semibold text-text">@{comment.author}</span>
                        {comment.createdAt && (
                          <span className="text-muted">{formatTimestamp(comment.createdAt)}</span>
                        )}
                      </div>
                      <div className="p-3 text-text leading-relaxed">
                        <MarkdownRenderer content={decodeUnicodeEscapes(comment.body)} />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Add Comment Form */}
              <form onSubmit={handleAddComment} className="flex flex-col gap-2 pt-1">
                <textarea
                  rows={3}
                  placeholder={t('taskDetail.addCommentPlaceholder')}
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  disabled={submittingComment}
                  className="bg-bg border border-border rounded-lg p-2.5 text-xs text-text focus:outline-none focus:border-accent resize-y transition-colors disabled:opacity-60"
                />
                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={submittingComment || !commentText.trim()}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-accent text-accent-text hover:opacity-90 font-medium transition-all disabled:opacity-50"
                  >
                    {submittingComment ? (
                      <Loader2 size={13} className="animate-spin" />
                    ) : (
                      <Send size={13} />
                    )}
                    <span>{submittingComment ? t('taskDetail.posting') : t('taskDetail.comment')}</span>
                  </button>
                </div>
              </form>
            </section>
          )}
        </div>

        {/* Footer: Remove from Project vs Delete Issue on GitHub */}
        <div
          style={{ flexShrink: 0, backgroundColor: 'var(--bg, #16161c)' }}
          className="px-4 py-2.5 border-t border-border flex flex-col gap-2 text-xs"
        >
          {isGitHubIssue && confirmingDeleteIssue && (
            <div className="p-2.5 rounded-lg bg-red-500/10 border border-red-500/30 flex items-center justify-between gap-3 flex-wrap">
              <div className="flex items-center gap-2 text-red-400">
                <AlertTriangle size={14} className="shrink-0" />
                <span>
                  {t('taskDetail.deleteIssueConfirm', {
                    number: task.number ?? '',
                    title: decodedTitle,
                  })}
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setConfirmingDeleteIssue(false)}
                  disabled={deletingIssue}
                  className="px-2.5 py-1 rounded-md border border-border text-muted hover:text-text bg-surface transition-colors"
                >
                  {t('createModal.cancel')}
                </button>
                <button
                  type="button"
                  onClick={handleDeleteIssueOnGitHub}
                  disabled={deletingIssue}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-red-600 text-white hover:bg-red-500 font-medium transition-colors disabled:opacity-50"
                >
                  {deletingIssue && <Loader2 size={12} className="animate-spin" />}
                  <span>{t('taskDetail.deleteIssueOnGitHub')}</span>
                </button>
              </div>
            </div>
          )}

          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={handleRemoveFromProject}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-border text-muted hover:text-text hover:bg-surface font-medium transition-colors"
              >
                <FolderMinus size={13} />
                <span>{t('taskDetail.removeFromProject')}</span>
              </button>

              {isGitHubIssue && !confirmingDeleteIssue && (
                <button
                  type="button"
                  onClick={() => setConfirmingDeleteIssue(true)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-red-500/30 text-red-400 hover:bg-red-500/10 font-medium transition-colors"
                >
                  <Trash2 size={13} />
                  <span>{t('taskDetail.deleteIssueOnGitHub')}</span>
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="px-3 py-1.5 rounded-lg border border-border text-muted hover:text-text hover:bg-surface font-medium transition-colors"
            >
              {t('taskDetail.close')}
            </button>
          </div>
        </div>
      </div>

      <ConfirmDialog
        isOpen={confirmingRemove}
        title={t('taskDetail.removeFromProject')}
        description={t('taskCard.deleteConfirm', { title: decodedTitle })}
        destructive
        onCancel={() => setConfirmingRemove(false)}
        onConfirm={() => {
          setConfirmingRemove(false)
          onRemoveFromProject(task.id)
          onClose()
        }}
      />
    </div>
  )

  if (typeof document !== 'undefined') {
    return createPortal(modalContent, document.body)
  }
  return modalContent
}
