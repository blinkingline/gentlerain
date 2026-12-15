import type { GameState, Stats } from '../types'
import { SoloBgg } from './SoloBgg'

export function EndScreen({
  state,
  stats,
  soloId,
  onRestart,
}: {
  state: GameState
  stats: Stats
  soloId: string
  onRestart: () => void
}) {
  const won = state.phase === 'won'
  const blossomCount = Object.keys(state.blossomsPlayed).length

  return (
    <div className="flex flex-col items-center justify-center gap-4 text-center px-6 py-16">
      <h2 className="text-3xl font-light text-sky-100">
        {won ? 'All eight lilies bloomed' : 'The rain has ended'}
      </h2>
      <p className="text-sky-200/80 max-w-md leading-relaxed">
        {won
          ? `You stand at the edge of the lake, admiring the view. ${state.deck.length} tile${state.deck.length === 1 ? '' : 's'} remained in the pile.`
          : `${blossomCount} of 8 blossoms opened before the tiles ran out.`}
      </p>
      <p className="text-2xl text-amber-200">Score: {state.score}</p>
      <p className="text-sm text-sky-300/60">
        Best score: {stats.bestScore} &middot; Visits to the lake: {stats.gamesPlayed}
      </p>
      <SoloBgg game="gentlerain" id={soloId} objectId={334011} summary={`A Gentle Rain, played solo. ${won ? 'All eight lilies bloomed.' : 'The rain ended first.'} Score ${state.score}.`} />
      <button
        onClick={onRestart}
        className="btn mt-2 text-lg" style={{ padding: "10px 28px" }}
      >
        Return to the lake
      </button>
      <a href="https://games.geeb.us" className="text-sm text-sky-300/70 hover:text-sky-200 underline">
        ← Back to Games Hub
      </a>
    </div>
  )
}
