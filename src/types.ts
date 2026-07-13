export type Color =
  | 'navy'
  | 'yellow'
  | 'green'
  | 'magenta'
  | 'orange'
  | 'crimson'
  | 'white'
  | 'black'

export const COLORS: Color[] = [
  'navy',
  'yellow',
  'green',
  'magenta',
  'orange',
  'crimson',
  'white',
  'black',
]

export interface Tile {
  id: number
  top: Color
  right: Color
  bottom: Color
  left: Color
}

export interface Coord {
  x: number
  y: number
}

export interface PlacedTile extends Tile {
  x: number
  y: number
}

export type Board = Map<string, PlacedTile>

export function coordKey(x: number, y: number): string {
  return `${x},${y}`
}

export interface PendingBlossomChoice {
  x: number
  y: number
  candidates: Color[]
}

export type Phase = 'start' | 'playing' | 'won' | 'lost'

export interface Blossom {
  x: number
  y: number
  color: Color
}

export interface GameState {
  phase: Phase
  deck: Tile[]
  board: Board
  drawnTile: Tile | null
  /** Number of clockwise 90° turns (0-3) applied to drawnTile before placement. */
  drawnRotation: number
  validPlacements: Coord[]
  blossomsPlayed: Partial<Record<Color, Blossom>>
  pendingBlossomChoice: PendingBlossomChoice | null
  /** Top-left coords of newly-completed 2x2 squares still awaiting blossom resolution. */
  squareQueue: Coord[]
  discarded: number
  score: number
}

export type GameAction =
  | { type: 'START_GAME' }
  | { type: 'PLACE_TILE'; coord: Coord }
  | { type: 'ROTATE_TILE' }
  | { type: 'CHOOSE_BLOSSOM'; color: Color }
  | { type: 'RESTART' }

export interface Stats {
  bestScore: number
  gamesPlayed: number
}
