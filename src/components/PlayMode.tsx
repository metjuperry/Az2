import type { QuestionStore } from '../storage/QuestionStore'
import { answerInitials } from '../game/hint'
import { PLAYERS } from '../game/players'
import { useGame } from '../hooks/useGame'
import { Pyramid } from './Pyramid'
import { QuestionPanel } from './QuestionPanel'
import { Scoreboard } from './Scoreboard'

interface PlayModeProps {
  store: QuestionStore
}

export function PlayMode({ store }: PlayModeProps) {
  const { game, state, pickTile, submitResult, reset } = useGame()

  const questionOpen = state.phase === 'answering' || state.phase === 'stealing'
  const activeEntry = state.activeTileId !== null ? store.get(state.activeTileId) : undefined

  return (
    <div className="play">
      <div className="play__board">
        <Pyramid
          board={game.board}
          state={state}
          hint={activeEntry ? answerInitials(activeEntry.answer) : null}
          answeringPlayer={game.answeringPlayer()}
          onPick={pickTile}
        />
        <p className="play__rule">Spoj všechny tři strany pyramidy svou barvou a vyhraj.</p>
      </div>

      <aside className="play__side">
        <Scoreboard state={state} onReset={reset} />

        {questionOpen && state.activeTileId !== null ? (
          <QuestionPanel
            tileId={state.activeTileId}
            entry={activeEntry}
            stealing={state.phase === 'stealing'}
            answeringPlayer={game.answeringPlayer()}
            onResult={submitResult}
          />
        ) : (
          state.phase === 'idle' && (
            <p className="play__prompt">
              <strong>{PLAYERS[state.current].name}</strong>, vyber pole na pyramidě a odpověz na
              otázku.
            </p>
          )
        )}
      </aside>
    </div>
  )
}
