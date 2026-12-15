import { useEffect, useReducer, useRef, useState } from 'react'
import { gameReducer, initialState } from './engine/gameReducer'
import { loadStats, recordGame } from './data/stats'
import type { Stats } from './types'
import { StartScreen } from './components/StartScreen'
import { EndScreen } from './components/EndScreen'
import { GameBoard } from './components/GameBoard'
import { Hud } from './components/Hud'
import { reportSolo } from './vendor/geebkit/client'
import { BlossomChoiceModal } from './components/BlossomChoiceModal'

const HUB = location.hostname.endsWith('geeb.us') ? 'https://games.geeb.us' : ''

export default function App() {
  const [state, dispatch] = useReducer(gameReducer, initialState)
  const [stats, setStats] = useState<Stats>(() => loadStats())
  const recordedRef = useRef(false)
  const [soloId, setSoloId] = useState('') // the hub's id for the finished run, for the BGG button

  useEffect(() => {
    if (state.phase === 'start' || state.phase === 'playing') {
      setSoloId('')
      recordedRef.current = false
      return
    }
    if (recordedRef.current) return
    recordedRef.current = true
    setStats(recordGame(state.score))
    setSoloId(reportSolo(HUB, { game: 'gentlerain', outcome: state.phase === 'won' ? 'won' : 'lost', score: state.score, detail: state.phase === 'won' ? 'All eight lilies bloomed.' : 'The rain ended before every lily bloomed.' }))
  }, [state.phase, state.score])

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-sky-50">
      <div
        className={`mx-auto px-4 py-8 ${state.phase === 'playing' ? 'max-w-6xl' : 'max-w-3xl'}`}
      >
        {state.phase === 'start' && (
          <StartScreen stats={stats} onStart={() => dispatch({ type: 'START_GAME' })} />
        )}

        {state.phase === 'playing' && (
          <>
            <Hud state={state} onRotate={() => dispatch({ type: 'ROTATE_TILE' })} />
            <GameBoard state={state} onPlace={(x, y) => dispatch({ type: 'PLACE_TILE', coord: { x, y } })} />
            {state.pendingBlossomChoice && (
              <BlossomChoiceModal
                candidates={state.pendingBlossomChoice.candidates}
                onChoose={(color) => dispatch({ type: 'CHOOSE_BLOSSOM', color })}
              />
            )}
          </>
        )}

        {(state.phase === 'won' || state.phase === 'lost') && (
          <EndScreen state={state} stats={stats} soloId={soloId} onRestart={() => dispatch({ type: 'RESTART' })} />
        )}
      </div>
    </div>
  )
}
