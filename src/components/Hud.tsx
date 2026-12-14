import { COLOR_HEX } from '../data/tiles'
import { rotateTile } from '../engine/gameReducer'
import { COLORS, type GameState } from '../types'
import { TileView, TILE_SIZE } from './TileView'

export function Hud({ state, onRotate }: { state: GameState; onRotate: () => void }) {
  const rotatedDrawnTile =
    state.drawnTile && rotateTile(state.drawnTile, state.drawnRotation)

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 mb-4 px-1">
      <div className="flex items-center gap-3">
        <span className="text-sky-300/70 text-sm">Draw:</span>
        <div className="relative" style={{ width: TILE_SIZE, height: TILE_SIZE, margin: TILE_SIZE * 0.25 }}>
          {rotatedDrawnTile && <TileView tile={rotatedDrawnTile} />}
        </div>
        {state.drawnTile && (
          <button
            onClick={onRotate}
            aria-label="Rotate tile"
            title="Rotate tile"
            className="btn alt text-lg" style={{ width: 36, height: 36, padding: 0, borderRadius: 99 }}
          >
            ⟳
          </button>
        )}
      </div>

      <div className="flex items-center gap-1.5">
        {COLORS.map((color) => (
          <div
            key={color}
            className="w-5 h-5 rounded-full border border-white/40"
            style={{
              background: state.blossomsPlayed[color] ? COLOR_HEX[color] : 'transparent',
              opacity: state.blossomsPlayed[color] ? 1 : 0.25,
            }}
            title={color}
          />
        ))}
      </div>

      <div className="text-sm text-sky-300/70">
        Tiles remaining: {state.deck.length + (state.drawnTile ? 1 : 0)}
        <span className="mx-2 text-sky-300/30">&middot;</span>
        Discarded: {state.discarded}
      </div>
    </div>
  )
}
