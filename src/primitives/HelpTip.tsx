import { type ReactNode } from "react"
import { useTipOpen } from "./useTipOpen"

interface Props {
  /** The help content. Keep it one or two short sentences. */
  children: ReactNode
}

/** A small "?" that reveals help text on hover or keyboard focus. */
export function HelpTip({ children }: Props) {
  const { open, show, hide, click, mouse, root } = useTipOpen()
  return (
    <span ref={root} className="ui-helptip">
      <button
        type="button"
        aria-label="Help"
        className="ui-helptip-btn"
        onPointerEnter={mouse(show)}
        onPointerLeave={mouse(hide)}
        onFocus={() => show()}
        onBlur={() => hide()}
        onClick={() => click()}
      >
        ?
      </button>
      {(open || undefined) && <span className="ui-helptip-bubble">{children}</span>}
    </span>
  )
}
