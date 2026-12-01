import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import NumInput from './NumInput'
import type { Game } from '../lib/types'

interface Props {
  game: Game
  /** 编辑已有轮次时传入，值为带符号的变化量 */
  initial?: Record<string, number>
  title: string
  onClose: () => void
  onSave: (values: Record<string, number>) => void
  onDelete?: () => void
}

/** 输入框中的数值 = 本方向上的得分（扣分模式下即扣掉的分数），可输入负数反向修正 */
export default function RoundSheet({ game, initial, title, onClose, onSave, onDelete }: Props) {
  const sign = game.config.direction === 'subtract' ? -1 : 1
  const [vals, setVals] = useState<Record<string, number | null>>(() =>
    Object.fromEntries(
      game.players.map((p) => [p.id, initial ? (initial[p.id] ?? 0) * sign || 0 : null]),
    ),
  )

  const save = () =>
    onSave(Object.fromEntries(game.players.map((p) => [p.id, (vals[p.id] ?? 0) * sign])))

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-40 flex items-end justify-center bg-black/60 sm:items-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          onClick={(e) => e.stopPropagation()}
          className="flex max-h-[90%] w-full max-w-md flex-col rounded-t-3xl bg-surface p-5 sm:rounded-3xl"
        >
          <div className="mb-1 flex items-center justify-between">
            <h2 className="text-lg font-extrabold">{title}</h2>
            <button onClick={onClose} className="h-9 w-9 rounded-full bg-surface2 text-muted">
              ✕
            </button>
          </div>
          <p className="mb-3 text-xs text-muted">
            {sign === 1 ? '输入本轮得分' : '输入本轮扣掉的分数'}（负数表示反向，留空视为 0）
          </p>
          <div className="space-y-2 overflow-y-auto pb-2">
            {game.players.map((p, i) => (
              <div key={p.id} className="flex items-center gap-3">
                <span className="h-3 w-3 shrink-0 rounded-full" style={{ background: p.color }} />
                <span className="min-w-0 flex-1 truncate font-semibold">{p.name}</span>
                <NumInput
                  value={vals[p.id]}
                  autoFocus={i === 0}
                  placeholder="0"
                  onChange={(v) => setVals((s) => ({ ...s, [p.id]: v }))}
                  className="w-28"
                />
              </div>
            ))}
          </div>
          <div className="mt-3 flex gap-2">
            {onDelete && (
              <button
                onClick={onDelete}
                className="rounded-xl bg-red-500/15 px-4 py-3 font-bold text-red-400"
              >
                删除
              </button>
            )}
            <button
              onClick={save}
              className="flex-1 rounded-xl bg-gradient-to-r from-brand to-pink py-3 font-extrabold text-white"
            >
              保存
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
