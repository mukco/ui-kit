import { useState } from "react"
import { useSportsIdentity } from "./config"

interface Props {
  /** Absent or null → the fallback renders. A row whose team could not be
      resolved is a normal state, not a caller error. */
  teamId?: string | number | null
  /** Rendered size in px. */
  size?: number
  /** Used for the initials fallback when there is no crest to show. */
  name?: string | null
  /**
   * Colour for the fallback badge — a team's own colour rather than the
   * neutral grey. Two apps kept a local component solely for this: a crest
   * that fails to load is still a team, and a row of identical grey circles
   * loses which team is which.
   */
  tint?: string | null
}

/** A team's crest from the app-configured logoUrl, with an initials fallback. */
export function TeamIcon({ teamId, size = 20, name, tint }: Props) {
  const identity = useSportsIdentity()
  // logoUrl is a template, not a lookup — it produces a URL for any teamId
  // whether or not that crest exists on the CDN. This used to hide the <img>
  // on error, which left a hole the size of an icon in a row of clean ones.
  const [broken, setBroken] = useState(false)
  const showImage = teamId != null && !broken

  if (!showImage) {
    return (
      <span
        className="ui-team-icon ui-team-icon--fallback"
        style={{
          width: size,
          height: size,
          fontSize: Math.round(size * 0.4),
          // color-mix keeps the initials readable on any team colour rather
          // than making the caller pick a matching foreground too.
          ...(tint ? { background: `color-mix(in srgb, ${tint} 22%, transparent)`, color: tint } : null),
        }}
        aria-hidden="true"
      >
        {/* Initials only where they can actually be read. Below 16px the font
            works out to 5-6px, which is not a label — and inside a chip that
            already prints the abbreviation beside the crest it renders as
            "LALAR". The badge still holds its space either way. */}
        {size >= 16 ? (name ?? "").slice(0, 2).toUpperCase() : null}
      </span>
    )
  }

  return (
    <img
      className="ui-team-icon"
      src={identity.logoUrl(teamId)}
      alt=""
      width={size}
      height={size}
      loading="lazy"
      onError={() => setBroken(true)}
    />
  )
}
