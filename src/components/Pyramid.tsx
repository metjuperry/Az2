import type { Board } from '../game/Board'
import type { GameSnapshot } from '../game/Game'
import type { Player } from '../game/types'
import { HintHex } from './HintHex'
import { Tile } from './Tile'

interface PyramidProps {
  board: Board
  state: GameSnapshot
  /** Initials for the open tile's hint hexagon (`null` if it has no question). */
  hint: string[] | null
  answeringPlayer: Player
  onPick: (id: number) => void
}

export function Pyramid({ board, state, hint, answeringPlayer, onPick }: PyramidProps) {
  const questionOpen = state.phase === 'answering' || state.phase === 'stealing'

  return (
    <div className={`board ${questionOpen ? 'board--open' : ''}`}>
      <div className="pyramid" role="group" aria-label="AZ kvíz pyramida">
        {board.rows().map((row, rowIndex) => (
          <div className="pyramid__row" key={rowIndex}>
            {row.map((tile) => {
              const owner = state.owners.get(tile.id) ?? null
              // While a question is open, nothing is clickable. Otherwise only
              // free tiles can be picked (claimed and black tiles are blocked).
              const disabled = questionOpen || state.phase === 'gameover' || owner !== null
              return (
                <Tile
                  key={tile.id}
                  tile={tile}
                  owner={owner}
                  active={state.activeTileId === tile.id}
                  disabled={disabled}
                  onPick={onPick}
                />
              )
            })}
          </div>
        ))}
      </div>

      {questionOpen && state.activeTileId !== null && (
        <HintHex tileId={state.activeTileId} initials={hint} answeringPlayer={answeringPlayer} />
      )}
    </div>
  )
}
