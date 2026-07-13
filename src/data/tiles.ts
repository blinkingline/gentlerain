import { COLORS, type Color, type Tile } from '../types'

export const COLOR_HEX: Record<Color, string> = {
  navy: '#2b3a67',
  yellow: '#f4c542',
  green: '#4a9d5c',
  magenta: '#c25b9e',
  orange: '#e08a3c',
  crimson: '#a52e3f',
  white: '#f5f2ea',
  black: '#232323',
}

const TILE_COUNT = 28
const EDGES_PER_TILE = 4
const TOTAL_EDGES = TILE_COUNT * EDGES_PER_TILE // 112
const SEED = 0xa17e12

// Deterministic PRNG so the 28-tile set is a fixed, replayable "physical deck" —
// only the draw order is reshuffled per game, matching the tabletop rules.
function mulberry32(seed: number) {
  let a = seed
  return function () {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function seededShuffle<T>(arr: T[], rng: () => number): T[] {
  const out = arr.slice()
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

function buildCanonicalDeck(): Tile[] {
  const rng = mulberry32(SEED)
  const edgesPerColor = TOTAL_EDGES / COLORS.length // 14
  const pool: Color[] = []
  for (const color of COLORS) {
    for (let i = 0; i < edgesPerColor; i++) pool.push(color)
  }
  const shuffled = seededShuffle(pool, rng)

  const tiles: Tile[] = []
  for (let i = 0; i < TILE_COUNT; i++) {
    const [top, right, bottom, left] = shuffled.slice(i * 4, i * 4 + 4)
    tiles.push({ id: i, top, right, bottom, left })
  }
  return tiles
}

export const CANONICAL_DECK: Tile[] = buildCanonicalDeck()

export function shuffledDrawOrder(): Tile[] {
  const out = CANONICAL_DECK.slice()
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}
