import { COLOR_HEX } from '../data/tiles'
import type { Color } from '../types'

const SIZE = 30

export function BlossomToken({ color }: { color: Color }) {
  return (
    <div
      className="absolute rounded-full border-2 border-white shadow-lg flex items-center justify-center animate-[bloom_0.4s_ease-out]"
      style={{
        width: SIZE,
        height: SIZE,
        left: -SIZE / 2,
        top: -SIZE / 2,
        background: COLOR_HEX[color],
        zIndex: 10,
      }}
      title={`${color} blossom`}
    >
      <span style={{ fontSize: 14 }}>❀</span>
    </div>
  )
}
