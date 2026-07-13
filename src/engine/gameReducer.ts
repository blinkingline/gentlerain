import { shuffledDrawOrder } from '../data/tiles'
import {
  coordKey,
  type Board,
  type Color,
  type Coord,
  type GameAction,
  type GameState,
  type PlacedTile,
  type Tile,
} from '../types'

const TOTAL_BLOSSOMS = 8

export const initialState: GameState = {
  phase: 'start',
  deck: [],
  board: new Map(),
  drawnTile: null,
  validPlacements: [],
  blossomsPlayed: {},
  pendingBlossomChoice: null,
  squareQueue: [],
  discarded: 0,
  score: 0,
}

function edgeMatches(a: Tile, b: PlacedTile, dir: 'up' | 'down' | 'left' | 'right'): boolean {
  switch (dir) {
    case 'up':
      return a.top === b.bottom
    case 'down':
      return a.bottom === b.top
    case 'left':
      return a.left === b.right
    case 'right':
      return a.right === b.left
  }
}

export function getValidPlacements(board: Board, tile: Tile): Coord[] {
  if (board.size === 0) return [{ x: 0, y: 0 }]

  const candidates = new Map<string, Coord>()
  for (const placed of board.values()) {
    const neighbors: Coord[] = [
      { x: placed.x, y: placed.y - 1 },
      { x: placed.x, y: placed.y + 1 },
      { x: placed.x - 1, y: placed.y },
      { x: placed.x + 1, y: placed.y },
    ]
    for (const n of neighbors) {
      const key = coordKey(n.x, n.y)
      if (!board.has(key)) candidates.set(key, n)
    }
  }

  const valid: Coord[] = []
  for (const cell of candidates.values()) {
    const above = board.get(coordKey(cell.x, cell.y - 1))
    const below = board.get(coordKey(cell.x, cell.y + 1))
    const left = board.get(coordKey(cell.x - 1, cell.y))
    const right = board.get(coordKey(cell.x + 1, cell.y))

    let ok = true
    if (above && !edgeMatches(tile, above, 'up')) ok = false
    if (below && !edgeMatches(tile, below, 'down')) ok = false
    if (left && !edgeMatches(tile, left, 'left')) ok = false
    if (right && !edgeMatches(tile, right, 'right')) ok = false

    if (ok) valid.push(cell)
  }
  return valid
}

/** Candidate blossom colors touching the intersection of the 2x2 square whose top-left is (x,y). */
function squareCandidateColors(board: Board, x: number, y: number): Color[] | null {
  const a = board.get(coordKey(x, y)) // top-left
  const b = board.get(coordKey(x + 1, y)) // top-right
  const c = board.get(coordKey(x, y + 1)) // bottom-left
  const d = board.get(coordKey(x + 1, y + 1)) // bottom-right
  if (!a || !b || !c || !d) return null

  const colors = [a.right, a.bottom, b.bottom, c.right] // north, west, east, south
  return Array.from(new Set(colors))
}

function drawUntilPlaceable(state: GameState): GameState {
  let deck = state.deck.slice()
  let discarded = state.discarded

  while (true) {
    if (deck.length === 0) {
      return {
        ...state,
        deck,
        discarded,
        drawnTile: null,
        validPlacements: [],
        phase: 'lost',
        score: Object.keys(state.blossomsPlayed).length,
      }
    }
    const [tile, ...rest] = deck
    const vp = getValidPlacements(state.board, tile)
    if (vp.length === 0) {
      deck = rest
      discarded += 1
      continue
    }
    return {
      ...state,
      deck: rest,
      discarded,
      drawnTile: tile,
      validPlacements: vp,
    }
  }
}

/** Resolve the square queue: auto-open sole-candidate blossoms, stop at the first
 * square needing a player choice, or finish and advance to drawing the next tile. */
function advance(state: GameState): GameState {
  let working = state

  while (working.phase === 'playing' && working.squareQueue.length > 0) {
    const [{ x, y }, ...restQueue] = working.squareQueue
    const rawCandidates = squareCandidateColors(working.board, x, y)
    working = { ...working, squareQueue: restQueue }
    if (!rawCandidates) continue

    const available = rawCandidates.filter((c) => !working.blossomsPlayed[c])
    if (available.length === 0) continue

    if (available.length === 1) {
      const color = available[0]
      const blossomsPlayed = { ...working.blossomsPlayed, [color]: { x, y, color } }
      const count = Object.keys(blossomsPlayed).length
      if (count >= TOTAL_BLOSSOMS) {
        return {
          ...working,
          blossomsPlayed,
          phase: 'won',
          score: working.deck.length + TOTAL_BLOSSOMS,
          drawnTile: null,
          validPlacements: [],
        }
      }
      working = { ...working, blossomsPlayed }
      continue
    }

    return { ...working, pendingBlossomChoice: { x, y, candidates: available } }
  }

  if (working.phase !== 'playing') return working
  if (working.pendingBlossomChoice) return working
  return drawUntilPlaceable(working)
}

function startGame(): GameState {
  const deck = shuffledDrawOrder()
  const [start, ...rest] = deck
  const board: Board = new Map()
  board.set(coordKey(0, 0), { ...start, x: 0, y: 0 })

  const base: GameState = {
    ...initialState,
    phase: 'playing',
    deck: rest,
    board,
  }
  return drawUntilPlaceable(base)
}

export function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'START_GAME':
    case 'RESTART':
      return startGame()

    case 'PLACE_TILE': {
      if (!state.drawnTile) return state
      const { x, y } = action.coord
      const stillValid = state.validPlacements.some((c) => c.x === x && c.y === y)
      if (!stillValid) return state

      const board: Board = new Map(state.board)
      board.set(coordKey(x, y), { ...state.drawnTile, x, y })

      const squareQueue: Coord[] = [
        { x: x - 1, y: y - 1 },
        { x, y: y - 1 },
        { x: x - 1, y },
        { x, y },
      ]

      return advance({
        ...state,
        board,
        drawnTile: null,
        validPlacements: [],
        squareQueue,
      })
    }

    case 'CHOOSE_BLOSSOM': {
      if (!state.pendingBlossomChoice) return state
      const { x, y, candidates } = state.pendingBlossomChoice
      if (!candidates.includes(action.color)) return state

      const blossomsPlayed = {
        ...state.blossomsPlayed,
        [action.color]: { x, y, color: action.color },
      }
      const count = Object.keys(blossomsPlayed).length
      if (count >= TOTAL_BLOSSOMS) {
        return {
          ...state,
          blossomsPlayed,
          pendingBlossomChoice: null,
          phase: 'won',
          score: state.deck.length + TOTAL_BLOSSOMS,
          drawnTile: null,
          validPlacements: [],
        }
      }

      return advance({ ...state, blossomsPlayed, pendingBlossomChoice: null })
    }

    default:
      return state
  }
}
