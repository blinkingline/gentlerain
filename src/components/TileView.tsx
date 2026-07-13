import { COLOR_HEX } from '../data/tiles'
import type { Tile } from '../types'

const SIZE = 88
const FLOWER = 22

export function TileView({ tile }: { tile: Tile }) {
  return (
    <div
      className="absolute rounded-2xl shadow-inner"
      style={{
        width: SIZE - 6,
        height: SIZE - 6,
        left: 3,
        top: 3,
        background: 'linear-gradient(160deg, #4fb2e0, #2f8fc0)',
      }}
    >
      <Flower color={tile.top} style={{ top: -FLOWER / 2, left: '50%', marginLeft: -FLOWER / 2 }} />
      <Flower
        color={tile.bottom}
        style={{ bottom: -FLOWER / 2, left: '50%', marginLeft: -FLOWER / 2 }}
      />
      <Flower
        color={tile.left}
        style={{ left: -FLOWER / 2, top: '50%', marginTop: -FLOWER / 2 }}
      />
      <Flower
        color={tile.right}
        style={{ right: -FLOWER / 2, top: '50%', marginTop: -FLOWER / 2 }}
      />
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
        ...style,
      }}
    />
  )
}

export { SIZE as TILE_SIZE }
