import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useGame } from '../store/game'

const entries = [
  {
    to: '/score',
    emoji: '🎯',
    title: '计分工具',
    desc: '实时计分 / 回合制，自动排名',
    grad: 'from-brand to-pink',
  },
  {
    to: '/rules',
    emoji: '📖',
    title: '游戏规则',
    desc: '中文规则速查，图文并茂',
    grad: 'from-teal-400 to-sky-500',
  },
]

export default function Home() {
  const game = useGame((s) => s.game)
  return (
    <div className="h-full overflow-y-auto">
      <div className="mx-auto flex min-h-full max-w-3xl flex-col justify-center px-5 py-10 safe-top safe-bottom">
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 text-center"
        >
          <img src="/icon.svg" alt="" className="mx-auto mb-4 h-20 w-20 rounded-3xl shadow-lg" />
          <h1 className="text-3xl font-extrabold tracking-wide">我的桌游助手</h1>
          <p className="mt-2 text-muted">和朋友一起玩，计分查规则</p>
        </motion.div>

        {game && !game.finished && (
          <Link
            to="/score/play"
            className="mb-4 flex items-center justify-between rounded-2xl border border-brand/50 bg-brand/10 px-4 py-3"
          >
            <span>
              <span className="text-sm text-muted">继续上次的对局</span>
              <span className="block font-bold">{game.config.title}</span>
            </span>
            <span className="text-brand">继续 ›</span>
          </Link>
        )}

        <div className="grid gap-4 sm:grid-cols-2">
          {entries.map((e, i) => (
            <motion.div
              key={e.to}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 * (i + 1) }}
            >
              <Link
                to={e.to}
                className={`block rounded-3xl bg-gradient-to-br ${e.grad} p-6 text-white shadow-lg active:scale-95 transition-transform`}
              >
                <div className="text-5xl">{e.emoji}</div>
                <div className="mt-4 text-2xl font-extrabold">{e.title}</div>
                <div className="mt-1 text-sm text-white/85">{e.desc}</div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
