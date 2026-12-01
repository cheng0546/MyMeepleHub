import { Link, Navigate, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import Page from '../components/Page'
import { newGame, rankPlayers, roundsPlayed } from '../lib/scoring'
import type { Game } from '../lib/types'
import { useGame } from '../store/game'

/** 每个玩家按局累计的分数序列（含起始分） */
function series(game: Game): Record<string, number[]> {
  const out: Record<string, number[]> = {}
  const live = game.config.mode === 'live'
  const count = live ? Math.max(game.currentRound, 1) : game.rounds.length
  for (const p of game.players) {
    const pts = [game.config.startScore]
    for (let i = 0; i < count; i++) {
      const d = live
        ? game.events
            .filter((e) => e.playerId === p.id && e.round === i + 1)
            .reduce((s, e) => s + e.delta, 0)
        : (game.rounds[i][p.id] ?? 0)
      pts.push(pts[pts.length - 1] + d)
    }
    out[p.id] = pts
  }
  return out
}

function Chart({ game }: { game: Game }) {
  const data = series(game)
  const all = Object.values(data).flat()
  const n = Math.max(...Object.values(data).map((a) => a.length)) - 1
  if (n < 1) return null
  const min = Math.min(...all)
  const max = Math.max(...all)
  const span = max - min || 1
  const W = 600
  const H = 220
  const pad = 24
  const x = (i: number) => pad + (i / n) * (W - pad * 2)
  const y = (v: number) => H - pad - ((v - min) / span) * (H - pad * 2)
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full">
      {[min, (min + max) / 2, max].map((v) => (
        <g key={v}>
          <line x1={pad} x2={W - pad} y1={y(v)} y2={y(v)} stroke="var(--line)" strokeDasharray="4 4" />
          <text x={4} y={y(v) + 4} fontSize="11" fill="var(--muted)">
            {Math.round(v)}
          </text>
        </g>
      ))}
      {game.players.map((p) => (
        <g key={p.id}>
          <polyline
            fill="none"
            stroke={p.color}
            strokeWidth="3"
            strokeLinejoin="round"
            points={data[p.id].map((v, i) => `${x(i)},${y(v)}`).join(' ')}
          />
          {data[p.id].map((v, i) => (
            <circle key={i} cx={x(i)} cy={y(v)} r="3.5" fill={p.color} />
          ))}
        </g>
      ))}
    </svg>
  )
}

export default function ScoreResult() {
  const nav = useNavigate()
  const game = useGame((s) => s.game)
  const st = useGame()
  if (!game) return <Navigate to="/score" replace />

  const ranked = rankPlayers(game)
  const top = ranked[0].score
  const winners = ranked.filter((r) => r.score === top)
  const medals = ['🥇', '🥈', '🥉']

  const again = () => {
    st.start(newGame(game.config, game.players.map((p) => p.name)))
    nav('/score/play', { replace: true })
  }

  return (
    <Page title="对局结算" back="/score" wide>
      <div className="mx-auto max-w-2xl">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="mb-5 rounded-3xl bg-gradient-to-br from-brand to-pink p-6 text-center text-white shadow-lg"
        >
          <div className="text-5xl">🏆</div>
          <div className="mt-2 text-sm text-white/80">{game.config.title} · 共 {roundsPlayed(game)} 局</div>
          <div className="mt-1 text-3xl font-black">{winners.map((w) => w.player.name).join(' & ')}</div>
          <div className="text-white/90">{top} 分</div>
        </motion.div>

        <div className="space-y-2">
          {ranked.map((r, i) => (
            <motion.div
              key={r.player.id}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: i * 0.06 }}
              className="flex items-center gap-3 rounded-2xl border border-line bg-surface px-4 py-3"
            >
              <span className="w-8 text-center text-2xl font-extrabold">
                {r.rank <= 3 ? medals[r.rank - 1] : <span className="text-muted">{r.rank}</span>}
              </span>
              <span className="h-3 w-3 rounded-full" style={{ background: r.player.color }} />
              <span className="flex-1 truncate text-lg font-bold">{r.player.name}</span>
              <span className="text-2xl font-black tabular-nums">{r.score}</span>
            </motion.div>
          ))}
        </div>

        <h2 className="mt-6 mb-2 font-bold">分数走势</h2>
        <div className="rounded-2xl border border-line bg-surface p-3">
          <Chart game={game} />
          <div className="mt-2 flex flex-wrap justify-center gap-3 text-sm">
            {game.players.map((p) => (
              <span key={p.id} className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: p.color }} />
                {p.name}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-6 grid gap-3">
          <button
            onClick={again}
            className="rounded-2xl bg-gradient-to-r from-brand to-pink py-4 text-lg font-extrabold text-white"
          >
            🔄 再来一局（相同设置）
          </button>
          <button
            onClick={() => {
              st.setFinished(false)
              nav('/score/play', { replace: true })
            }}
            className="rounded-2xl bg-surface py-3.5 font-bold"
          >
            ← 返回继续计分
          </button>
          <Link to="/" className="rounded-2xl bg-surface py-3.5 text-center font-bold">
            回到主页
          </Link>
        </div>
      </div>
    </Page>
  )
}
