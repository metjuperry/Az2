import { useLayoutEffect, useRef } from 'react'
import type { Player } from '../game/types'
import { prefersReducedMotion } from '../lib/motion'

interface HintHexProps {
  tileId: number
  /** Initials of the answer; `null` when the tile has no question. */
  initials: string[] | null
  answeringPlayer: Player
}

/**
 * The big TV-style hexagon with the answer's initials, laid over the pyramid
 * while a question is open. It grows out of the tile that was picked.
 */
export function HintHex({ tileId, initials, answeringPlayer }: HintHexProps) {
  const hexRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const hex = hexRef.current
    const tile = hex?.closest('.board')?.querySelector(`[data-tile-id="${tileId}"]`)
    if (!hex || !tile || prefersReducedMotion()) return

    // Measure without the transform so the start frame lines up with the tile.
    const to = hex.getBoundingClientRect()
    const from = tile.getBoundingClientRect()
    const dx = from.left + from.width / 2 - (to.left + to.width / 2)
    const dy = from.top + from.height / 2 - (to.top + to.height / 2)
    const scale = from.width / to.width

    const animation = hex.animate(
      [
        { transform: `translate(${dx}px, ${dy}px) scale(${scale})` },
        { transform: 'translate(0, 0) scale(1)' },
      ],
      { duration: 480, easing: 'cubic-bezier(0.3, 1.35, 0.5, 1)' },
    )
    return () => animation.cancel()
  }, [tileId])

  const letters = initials && initials.length > 0 ? initials : ['?']
  const label = initials && initials.length > 0 ? `Nápověda: ${initials.join(' ')}` : 'Pole nemá otázku'

  return (
    <div className="hinthex" aria-live="polite">
      <div
        ref={hexRef}
        className={`hinthex__hex hinthex__hex--${answeringPlayer}`}
        style={{ '--count': Math.max(letters.length, 1) } as React.CSSProperties}
        role="img"
        aria-label={label}
      >
        <span className="hinthex__face" aria-hidden="true">
          {letters.map((letter, i) => (
            <span key={i}>{letter}</span>
          ))}
        </span>
      </div>
    </div>
  )
}
