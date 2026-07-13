import type { GameState } from '../types'
import { TileView, TILE_SIZE } from './TileView'
import { BlossomToken } from './BlossomToken'

export function GameBoard({
  state,
  onPlace,
}: {
  state: GameState
  onPlace: (x: number, y: number) => void
}) {
  const placedCoords = Array.from(state.board.values())
  const allX = [...placedCoords.map((t) => t.x), ...state.validPlacements.map((c) => c.x)]
  const allY = [...placedCoords.map((t) => t.y), ...state.validPlacements.map((c) => c.y)]
  const minX = Math.min(...allX)
  const maxX = Math.max(...allX)
  const minY = Math.min(...allY)
  const maxY = Math.max(...allY)

  const width = (maxX - minX + 1) * TILE_SIZE
  const height = (maxY - minY + 1) * TILE_SIZE

  return (
    <div className="overflow-auto rounded-xl bg-slate-800/40 p-6" style={{ maxHeight: '65vh' }}>
      <div className="relative" style={{ width, height }}>
        {placedCoords.map((tile) => (
          <div
            key={`${tile.x},${tile.y}`}
            className="absolute"
            style={{
              left: (tile.x - minX) * TILE_SIZE,
              top: (tile.y - minY) * TILE_SIZE,
              width: TILE_SIZE,
              height: TILE_SIZE,
            }}
          >
            <TileView tile={tile} />
          </div>
        ))}

        {state.validPlacements.map((c) => (
          <button
            key={`${c.x},${c.y}`}
            aria-label={`Place tile at ${c.x}, ${c.y}`}
            onClick={() => onPlace(c.x, c.y)}
            className="absolute rounded-2xl border-2 border-dashed border-amber-300/70 bg-amber-200/10 hover:bg-amber-200/25 transition-colors"
            style={{
              left: (c.x - minX) * TILE_SIZE + 3,
              top: (c.y - minY) * TILE_SIZE + 3,
              width: TILE_SIZE - 6,
              height: TILE_SIZE - 6,
            }}
          />
        ))}

        {Object.values(state.blossomsPlayed).map((b) => (
          <div
            key={b.color}
            className="absolute pointer-events-none"
            style={{
              left: (b.x + 1 - minX) * TILE_SIZE,
              top: (b.y + 1 - minY) * TILE_SIZE,
            }}
          >
            <BlossomToken color={b.color} />
          </div>
        ))}
      </div>
    </div>
  )
}
