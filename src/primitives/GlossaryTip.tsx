import { useEffect, useId, useRef, useState, type ReactNode } from "react"
import { createPortal } from "react-dom"
import { cn } from "../cn"
import { useTipOpen } from "./useTipOpen"
import type { GlossaryEntry } from "../models/glossary"

export type GlossaryTone = "red" | "amber" | "green" | "muted"

const TONE_VAR: Record<GlossaryTone, string> = {
  red: "var(--danger)",
  amber: "var(--warn)",
  green: "var(--ok)",
  muted: "var(--muted)",
}

interface Props {
  hint?: GlossaryEntry
  /** Colors the trigger ring and the note block. Valence, not decoration —
      e.g. a stat's live diagnosis: red = genuinely below replacement, amber =
      injury/part-time/cold, green = healthy and productive. */
  tone?: GlossaryTone
  /** A one-line callout above the definition — the diagnosis itself, where
      the definition explains the stat in general. */
  note?: { label: string; detail?: string }
  /** Widen the bubble for content that needs more room (a rendered formula). */
  maxWidth?: number
  className?: string
  /** The trigger: a stat's own label, dotted-underlined, instead of the "i"
      button. A help on every row of a list then costs nothing — the "i" once
      per column was a box that knocked the first row out of line, and none
      on the others left them unexplained (football's waivers, 2026-10-08). */
  children?: ReactNode
}

/** Portal-positioned "i" tooltip for glossary concepts — survives scroll and
    overflow:hidden contexts that defeat ordinary CSS bubbles. */
export function GlossaryTip({ hint, tone, note, maxWidth = 300, className, children }: Props) {
  const { open, show, hide, click, mouse } = useTipOpen()
  const [position, setPosition] = useState<{ top: number; left: number; maxWidth: number } | null>(null)
  const id = useId()
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const rootRef = useRef<any>(null)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const triggerRef = useRef<any>(null)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const tooltipRef = useRef<any>(null)

  function updatePosition() {
    const trigger = triggerRef.current
    if (!trigger) return
    const rect = trigger.getBoundingClientRect()
    const width = Math.min(maxWidth, window.innerWidth - 16)
    const half = width / 2
    let left = rect.left + rect.width / 2
    left = Math.max(8 + half, Math.min(window.innerWidth - 8 - half, left))
    const tooltipHeight = tooltipRef.current?.offsetHeight || 120
    let top = rect.bottom + 8
    if (top + tooltipHeight > window.innerHeight - 8) top = rect.top - tooltipHeight - 8
    if (top < 8) top = 8
    setPosition({ top, left, maxWidth: width })
  }

  useEffect(() => {
    if (!open) return
    updatePosition()
    const rafId = window.requestAnimationFrame(updatePosition)
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const onPointerDown = (e: any) => {
      if (!rootRef.current?.contains(e.target) && !tooltipRef.current?.contains(e.target)) hide()
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const onKey = (e: any) => {
      if (e.key === "Escape") hide()
    }
    document.addEventListener("mousedown", onPointerDown)
    document.addEventListener("touchstart", onPointerDown)
    document.addEventListener("keydown", onKey)
    document.addEventListener("scroll", updatePosition, true)
    window.addEventListener("resize", updatePosition)
    return () => {
      window.cancelAnimationFrame(rafId)
      document.removeEventListener("mousedown", onPointerDown)
      document.removeEventListener("touchstart", onPointerDown)
      document.removeEventListener("keydown", onKey)
      document.removeEventListener("scroll", updatePosition, true)
      window.removeEventListener("resize", updatePosition)
    }
  }, [open])

  if (!hint) return <>{children}</>

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const keepOpen = (target: any) => Boolean(rootRef.current?.contains(target) || tooltipRef.current?.contains(target))

  const toneVar = tone ? TONE_VAR[tone] : undefined

  return (
    <span
      ref={rootRef}
      className={cn("ui-helptip", className)}
      onPointerEnter={mouse(show)}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse" && !keepOpen(e.relatedTarget)) hide()
      }}
      onFocus={() => show()}
      onBlur={(e) => {
        if (!rootRef.current?.contains(e.relatedTarget)) hide()
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-label={`Explain ${hint.label}`}
        aria-expanded={open}
        aria-describedby={open ? id : undefined}
        className={children != null ? "ui-tip-label" : "ui-tip-btn"}
        style={toneVar ? (children != null ? { textDecorationColor: toneVar } : { color: toneVar, borderColor: toneVar }) : undefined}
        onMouseDown={(e) => e.stopPropagation()}
        onClick={(e) => {
          e.stopPropagation()
          click()
        }}
      >
        {children ?? "i"}
      </button>

      {open &&
        createPortal(
          <span
            ref={tooltipRef}
            id={id}
            role="tooltip"
            className="ui-tip-bubble"
            onPointerEnter={mouse(show)}
            onPointerLeave={(e) => {
              if (e.pointerType === "mouse" && !keepOpen(e.relatedTarget)) hide()
            }}
            style={{
              top: position?.top ?? 8,
              left: position?.left ?? 8,
              width: position?.maxWidth ?? maxWidth,
            }}
          >
            {note && (
              <span
                className="ui-tip-note"
                style={
                  toneVar
                    ? {
                        color: toneVar,
                        borderColor: `color-mix(in srgb, ${toneVar} 35%, transparent)`,
                        background: `color-mix(in srgb, ${toneVar} 12%, transparent)`,
                      }
                    : undefined
                }
              >
                {note.label}
                {note.detail ? ` — ${note.detail}` : ""}
              </span>
            )}
            <span className="ui-tip-label">{hint.label}</span>
            <span className="ui-tip-def">{hint.definition}</span>
            {hint.formula && <span className="ui-tip-formula ui-mono">{hint.formula}</span>}
            {hint.interpretation && <span className="ui-tip-interp">{hint.interpretation}</span>}
          </span>,
          document.body,
        )}
    </span>
  )
}
