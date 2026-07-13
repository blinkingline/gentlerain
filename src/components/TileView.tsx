import { COLOR_HEX } from '../data/tiles'
import type { Tile } from '../types'

const SIZE = 88
const FLOWER = Math.round(SIZE * 0.5)

export function TileView({ tile }: { tile: Tile }) {
  return (
    <div className="absolute" style={{ width: SIZE, height: SIZE, left: 0, top: 0 }}>
      <div
        className="absolute rounded-2xl shadow-inner"
        style={{
          width: SIZE - 6,
          height: SIZE - 6,
          left: 3,
          top: 3,
          background: 'linear-gradient(160deg, #4fb2e0, #2f8fc0)',
        }}
      />
      {/* Flowers are positioned on the tile's true edge midpoints (0/SIZE), not the
          inset visual square, so two adjacent tiles' half-flowers land on the exact
          same point and fully overlap into one circle. */}
      <Flower color={tile.top} style={{ left: SIZE / 2, top: 0 }} />
      <Flower color={tile.bottom} style={{ left: SIZE / 2, top: SIZE }} />
      <Flower color={tile.left} style={{ left: 0, top: SIZE / 2 }} />
      <Flower color={tile.right} style={{ left: SIZE, top: SIZE / 2 }} />
    </div>
  )
}

function Flower({ color, style }: { color: Tile['top']; style: React.CSSProperties }) {
  return (
    <div
      className="absolute rounded-full border-2 border-black/30"
      style={{
        width: FLOWER,
        height: FLOWER,
        background: COLOR_HEX[color],
        transform: 'translate(-50%, -50%)',
        ...style,
      }}
    />
  )
}

export { SIZE as TILE_SIZE }
