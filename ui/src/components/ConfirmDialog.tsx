import React, { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { AlertTriangle, X } from 'lucide-react'

export interface ConfirmDialogProps {
  isOpen: boolean
  title: string
  description?: string
  confirmLabel?: string
  cancelLabel?: string
  destructive?: boolean
  onConfirm: () => void
  onCancel: () => void
}

export function ConfirmDialog({
  isOpen,
  title,
  description,
  confirmLabel = 'Confirmar',
  cancelLabel = 'Cancelar',
  destructive = false,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation()
        onCancel()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onCancel])

  if (!isOpen || typeof document === 'undefined') {
    return null
  }

  return createPortal(
    <div
      style={{ zIndex: 9995 }}
      className="fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4"
      onClick={(e) => {
        e.stopPropagation()
        onCancel()
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-dialog-title"
    >
      <div
        style={{
          backgroundColor: 'var(--bg-elevated, var(--card, var(--bg, #1e1e2e)))',
          boxShadow: '0 14px 36px rgba(0, 0, 0, 0.55)',
        }}
        className="w-full max-w-sm rounded-xl border border-border overflow-hidden text-text"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-4 py-3 border-b border-border">
          <div className="flex items-center gap-2">
            {destructive && <AlertTriangle size={15} className="text-red-400 shrink-0" />}
            <h3 id="confirm-dialog-title" className="text-sm font-semibold text-text">
              {title}
            </h3>
          </div>
          <button
            type="button"
            onClick={(e) => {
        e.stopPropagation()
        onCancel()
      }}
            className="text-muted hover:text-text p-1 rounded-md hover:bg-border transition-colors"
            aria-label="Fechar"
          >
            <X size={14} />
          </button>
        </div>

        {description && (
          <div className="px-4 py-3 text-xs text-muted leading-relaxed break-words">
            {description}
          </div>
        )}

        <div className="flex items-center justify-end gap-2 px-4 py-3 border-t border-border/60">
          <button
            type="button"
            onClick={(e) => {
        e.stopPropagation()
        onCancel()
      }}
            className="px-3 py-1.5 rounded-lg border border-border text-xs font-medium text-muted hover:text-text hover:bg-border/50 transition-colors"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              destructive
                ? 'bg-red-600 hover:bg-red-500 text-white'
                : 'bg-accent text-accent-text hover:opacity-90'
            }`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>,
    document.body
  )
}
