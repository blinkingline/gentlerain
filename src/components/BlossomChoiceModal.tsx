import { COLOR_HEX } from '../data/tiles'
import type { Color } from '../types'

export function BlossomChoiceModal({
  candidates,
  onChoose,
}: {
  candidates: Color[]
  onChoose: (color: Color) => void
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
      <div className="rounded-2xl bg-slate-800 border border-sky-700/50 p-6 max-w-sm text-center shadow-2xl">
        <h3 className="text-lg text-sky-100 mb-2">A blossom is ready to open</h3>
        <p className="text-sm text-sky-200/70 mb-5">Choose which lily blooms.</p>
        <div className="flex justify-center gap-4">
          {candidates.map((color) => (
            <button
              key={color}
              onClick={() => onChoose(color)}
              aria-label={`Bloom ${color}`}
              className="rounded-full w-14 h-14 border-2 border-white/60 shadow-lg hover:scale-110 transition-transform"
              style={{ background: COLOR_HEX[color] }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
