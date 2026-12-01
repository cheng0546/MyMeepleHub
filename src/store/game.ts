import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Game } from '../lib/types'
import { uid } from '../lib/scoring'

interface State {
  game: Game | null
  start: (game: Game) => void
  addEvent: (playerId: string, delta: number) => void
  undoEvent: () => void
  nextRound: () => void
  addRound: (values: Record<string, number>) => void
  updateRound: (index: number, values: Record<string, number>) => void
  removeRound: (index: number) => void
  renamePlayer: (playerId: string, name: string) => void
  setFinished: (finished: boolean) => void
  reset: () => void
}

export const useGame = create<State>()(
  persist(
    (set) => ({
      game: null,
      start: (game) => set({ game }),
      addEvent: (playerId, delta) =>
        set(({ game }) =>
          game
            ? {
                game: {
                  ...game,
                  events: [
                    ...game.events,
                    { id: uid(), playerId, delta, round: game.currentRound },
                  ],
                },
              }
            : {},
        ),
      undoEvent: () =>
        set(({ game }) =>
          game ? { game: { ...game, events: game.events.slice(0, -1) } } : {},
        ),
      nextRound: () =>
        set(({ game }) =>
          game ? { game: { ...game, currentRound: game.currentRound + 1 } } : {},
        ),
      addRound: (values) =>
        set(({ game }) => (game ? { game: { ...game, rounds: [...game.rounds, values] } } : {})),
      updateRound: (index, values) =>
        set(({ game }) =>
          game
            ? { game: { ...game, rounds: game.rounds.map((r, i) => (i === index ? values : r)) } }
            : {},
        ),
      removeRound: (index) =>
        set(({ game }) =>
          game ? { game: { ...game, rounds: game.rounds.filter((_, i) => i !== index) } } : {},
        ),
      renamePlayer: (playerId, name) =>
        set(({ game }) =>
          game
            ? {
                game: {
                  ...game,
                  players: game.players.map((p) => (p.id === playerId ? { ...p, name } : p)),
                },
              }
            : {},
        ),
      setFinished: (finished) => set(({ game }) => (game ? { game: { ...game, finished } } : {})),
      reset: () => set({ game: null }),
    }),
    { name: 'meeple-hub-game' },
  ),
)
