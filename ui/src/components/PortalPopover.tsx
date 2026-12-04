import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

export interface PortalPopoverProps {
  isOpen: boolean
  anchorRef: React.RefObject<HTMLElement | null>
  onClose: () => void
  children: React.ReactNode
  className?: string
  align?: 'left' | 'right'
  preferredPlacement?: 'bottom' | 'top'
  offset?: number
  minWidth?: number
  width?: number
  role?: string
}

const VIEWPORT_PADDING = 8

export function PortalPopover({
  isOpen,
  anchorRef,
  onClose,
  children,
  className = '',
  align = 'right',
  preferredPlacement = 'bottom',
  offset = 6,
  minWidth = 180,
  width,
  role,
}: PortalPopoverProps) {
  const popoverRef = useRef<HTMLDivElement | null>(null)
  const [coords, setCoords] = useState<{ top: number; left: number } | null>(null)

  useLayoutEffect(() => {
    if (!isOpen) {
      setCoords(null)
      return
    }

    const updatePosition = () => {
      const anchor = anchorRef.current
      const popover = popoverRef.current
      if (!anchor) return

      const anchorRect = anchor.getBoundingClientRect()
      const popoverRect = popover?.getBoundingClientRect()
      const popWidth = width ?? Math.max(popoverRect?.width || 0, minWidth)
      const popHeight = popoverRect?.height || 0

      const spaceBelow = window.innerHeight - anchorRect.bottom - offset - VIEWPORT_PADDING
      const spaceAbove = anchorRect.top - offset - VIEWPORT_PADDING

      let placeTop = preferredPlacement === 'top'
      if (preferredPlacement === 'bottom' && popHeight > 0 && spaceBelow < popHeight && spaceAbove > spaceBelow) {
        placeTop = true
      } else if (preferredPlacement === 'top' && popHeight > 0 && spaceAbove < popHeight && spaceBelow > spaceAbove) {
        placeTop = false
      }

      let top = placeTop ? anchorRect.top - popHeight - offset : anchorRect.bottom + offset
      if (popHeight > 0) {
        const maxTop = Math.max(VIEWPORT_PADDING, window.innerHeight - popHeight - VIEWPORT_PADDING)
        top = Math.min(Math.max(VIEWPORT_PADDING, top), maxTop)
      }

      let left = align === 'right' ? anchorRect.right - popWidth : anchorRect.left
      const maxLeft = Math.max(VIEWPORT_PADDING, window.innerWidth - popWidth - VIEWPORT_PADDING)
      left = Math.min(Math.max(VIEWPORT_PADDING, left), maxLeft)

      setCoords({ top, left })
    }

    updatePosition()
    const rafId = window.requestAnimationFrame(updatePosition)
    return () => window.cancelAnimationFrame(rafId)
  }, [isOpen, anchorRef, align, preferredPlacement, offset, minWidth, width])

  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation()
        onClose()
      }
    }

    const handleMouseDown = (e: MouseEvent) => {
      const target = e.target as Node | null
      if (!target) return
      if (popoverRef.current?.contains(target)) return
      if (anchorRef.current?.contains(target)) return
      onClose()
    }

    const handleResize = () => {
      onClose()
    }

    const handleScroll = (e: Event) => {
      const target = e.target as Node | null
      if (target && popoverRef.current?.contains(target)) {
        return
      }
      onClose()
    }

    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('mousedown', handleMouseDown)
    window.addEventListener('resize', handleResize)
    window.addEventListener('scroll', handleScroll, true)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('mousedown', handleMouseDown)
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('scroll', handleScroll, true)
    }
  }, [isOpen, anchorRef, onClose])

  if (!isOpen || typeof document === 'undefined') {
    return null
  }

  return createPortal(
    <div
      ref={popoverRef}
      role={role}
      onClick={(e) => e.stopPropagation()}
      onMouseDown={(e) => e.stopPropagation()}
      style={{
        position: 'fixed',
        top: coords ? `${coords.top}px` : '-9999px',
        left: coords ? `${coords.left}px` : '-9999px',
        zIndex: 9999,
        ...(width !== undefined ? { width: `${width}px` } : { minWidth: `${minWidth}px` }),
        backgroundColor: 'var(--bg-elevated, var(--card, var(--bg, #1e1e2e)))',
        borderColor: 'var(--border)',
        boxShadow: '0 14px 36px rgba(0, 0, 0, 0.55)',
        visibility: coords ? 'visible' : 'hidden',
      }}
      className={`border border-border rounded-lg overflow-hidden text-xs ${className}`}
    >
      {children}
    </div>,
    document.body
  )
}
