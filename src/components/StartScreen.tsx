import type { Stats } from '../types'

export function StartScreen({ stats, onStart }: { stats: Stats; onStart: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center gap-6 text-center px-6 py-20">
      <h1 className="text-4xl font-light tracking-wide text-sky-100">A Gentle Rain</h1>
      <p className="max-w-md text-sky-200/80 leading-relaxed">
        Warm rain falls, soft music in the lake where lilies dance. Place tiles to grow the lake
        and coax all eight lilies into bloom before the rain ends.
      </p>
      <button
        onClick={onStart}
        className="rounded-full bg-sky-500/80 hover:bg-sky-400 px-8 py-3 text-lg text-white shadow-lg transition-colors"
      >
        Begin
      </button>
      {stats.gamesPlayed > 0 && (
        <p className="text-sm text-sky-300/60">
          Best score: {stats.bestScore} &middot; Visits to the lake: {stats.gamesPlayed}
        </p>
      )}
      <p className="text-xs text-sky-300/40 max-w-sm">
        A solo tile game by Kevin Wilson, adapted for the web. It's the journey that matters, not
        the destination — don't worry too much about scores.
      </p>
    </div>
  )
}
