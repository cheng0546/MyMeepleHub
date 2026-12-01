export type Mode = 'live' | 'rounds'
/** add: 得分累加；subtract: 从起始分倒扣 */
export type Direction = 'add' | 'subtract'
/** highest: 分数高者胜；lowest: 分数低者胜 */
export type WinRule = 'highest' | 'lowest'

export interface Player {
  id: string
  name: string
  color: string
}

export interface GameConfig {
  title: string
  mode: Mode
  direction: Direction
  winRule: WinRule
  startScore: number
  /** 达到该分数即触发游戏结束；null 表示没有结束分数 */
  targetScore: number | null
  /** 总局数；null 表示不限 */
  maxRounds: number | null
}

export interface ScoreEvent {
  id: string
  playerId: string
  delta: number
  round: number
}

export interface Game {
  id: string
  config: GameConfig
  players: Player[]
  /** 实时计分：按时间顺序的加减分记录 */
  events: ScoreEvent[]
  /** 回合制：每一轮每个玩家的得分变化（已带符号） */
  rounds: Record<string, number>[]
  /** 实时计分的当前局数，从 1 开始 */
  currentRound: number
  finished: boolean
  createdAt: number
}

export interface Preset {
  id: string
  name: string
  emoji: string
  desc: string
  config: GameConfig
  players: number
}
