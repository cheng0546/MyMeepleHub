import type { Game, GameConfig, Player, Preset } from './types'

export const PLAYER_COLORS = [
  '#7c5cff',
  '#ff7ab6',
  '#2dd4bf',
  '#fbbf24',
  '#60a5fa',
  '#f87171',
  '#a3e635',
  '#fb923c',
  '#c084fc',
  '#34d399',
]

export const uid = () => Math.random().toString(36).slice(2, 10)

export function makePlayers(names: string[]): Player[] {
  return names.map((name, i) => ({
    id: uid(),
    name,
    color: PLAYER_COLORS[i % PLAYER_COLORS.length],
  }))
}

export function scoreOf(game: Game, playerId: string): number {
  let total = game.config.startScore
  for (const e of game.events) if (e.playerId === playerId) total += e.delta
  for (const r of game.rounds) total += r[playerId] ?? 0
  return total
}

export interface Ranked {
  player: Player
  seat: number
  score: number
  rank: number
}

/** 按胜负规则排序（名次靠前者在前），并列时保持座位顺序，并列者同名次 */
export function rankPlayers(game: Game): Ranked[] {
  const lowerWins = game.config.winRule === 'lowest'
  const list = game.players.map((player, seat) => ({
    player,
    seat,
    score: scoreOf(game, player.id),
    rank: 0,
  }))
  list.sort((a, b) => (lowerWins ? a.score - b.score : b.score - a.score) || a.seat - b.seat)
  list.forEach((item, i) => {
    item.rank = i > 0 && list[i - 1].score === item.score ? list[i - 1].rank : i + 1
  })
  return list
}

/** 当前已完成的局数 */
export function roundsPlayed(game: Game): number {
  return game.config.mode === 'rounds' ? game.rounds.length : game.currentRound - 1
}

export type EndReason = 'target' | 'rounds' | null

export function endReason(game: Game): EndReason {
  const { targetScore, direction, maxRounds } = game.config
  if (targetScore !== null) {
    const reached = game.players.some((p) => {
      const s = scoreOf(game, p.id)
      return direction === 'add' ? s >= targetScore : s <= targetScore
    })
    if (reached) return 'target'
  }
  if (maxRounds !== null && roundsPlayed(game) >= maxRounds) return 'rounds'
  return null
}

export const defaultConfig: GameConfig = {
  title: '自定义计分',
  mode: 'rounds',
  direction: 'add',
  winRule: 'highest',
  startScore: 0,
  targetScore: null,
  maxRounds: null,
}

export const PRESETS: Preset[] = [
  {
    id: 'live',
    name: '实时计分',
    emoji: '⚡',
    desc: '每个玩家回合结束立即加减分',
    players: 4,
    config: { ...defaultConfig, title: '实时计分', mode: 'live' },
  },
  {
    id: 'rounds',
    name: '回合制计分',
    emoji: '🧮',
    desc: '一轮结束后统一录入，累计总分',
    players: 4,
    config: { ...defaultConfig, title: '回合制计分', mode: 'rounds', maxRounds: 5 },
  },
  {
    id: 'qui-prend',
    name: '6 Qui Prend 狂牛症',
    emoji: '🐂',
    desc: '从 66 分开始倒扣，先扣到 0 的出局，剩余分最高者胜',
    players: 4,
    config: {
      title: '6 Qui Prend',
      mode: 'rounds',
      direction: 'subtract',
      winRule: 'highest',
      startScore: 66,
      targetScore: 0,
      maxRounds: null,
    },
  },
  {
    id: 'skyjo',
    name: 'Skyjo',
    emoji: '🃏',
    desc: '多轮累计，任一玩家达到 100 分结束，总分最低者胜',
    players: 4,
    config: {
      title: 'Skyjo',
      mode: 'rounds',
      direction: 'add',
      winRule: 'lowest',
      startScore: 0,
      targetScore: 100,
      maxRounds: null,
    },
  },
  {
    id: 'uno',
    name: 'Uno',
    emoji: '🎴',
    desc: '多轮累计，先达到 500 分者胜',
    players: 4,
    config: {
      title: 'Uno',
      mode: 'rounds',
      direction: 'add',
      winRule: 'highest',
      startScore: 0,
      targetScore: 500,
      maxRounds: null,
    },
  },
  {
    id: 'fixed-rounds',
    name: '固定局数比总分',
    emoji: '🏁',
    desc: '没有结束分数，打满局数后总分最高者胜',
    players: 4,
    config: {
      title: '固定局数',
      mode: 'rounds',
      direction: 'add',
      winRule: 'highest',
      startScore: 0,
      targetScore: null,
      maxRounds: 3,
    },
  },
]

export function newGame(config: GameConfig, names: string[]): Game {
  return {
    id: uid(),
    config,
    players: makePlayers(names),
    events: [],
    rounds: [],
    currentRound: 1,
    finished: false,
    createdAt: Date.now(),
  }
}

export const fmt = (n: number) => (n > 0 ? `+${n}` : `${n}`)
