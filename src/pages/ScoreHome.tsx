import { Link } from 'react-router-dom'
import Page from '../components/Page'
import { PRESETS } from '../lib/scoring'
import { useGame } from '../store/game'

export default function ScoreHome() {
  const game = useGame((s) => s.game)
  return (
    <Page title="计分工具" back="/">
      {game && (
        <Link
          to={game.finished ? '/score/result' : '/score/play'}
          className="mb-5 flex items-center justify-between rounded-2xl border border-brand/50 bg-brand/10 px-4 py-3"
        >
          <span>
            <span className="text-sm text-muted">
              {game.finished ? '上一局已结束' : '进行中的对局'}
            </span>
            <span className="block font-bold">{game.config.title}</span>
          </span>
          <span className="text-brand">{game.finished ? '查看结果 ›' : '继续 ›'}</span>
        </Link>
      )}
      <h2 className="mb-3 text-sm font-semibold text-muted">选择计分模板，开始新对局</h2>
      <div className="grid gap-3 sm:grid-cols-2">
        {PRESETS.map((p) => (
          <Link
            key={p.id}
            to={`/score/new/${p.id}`}
            className="flex items-center gap-3 rounded-2xl border border-line bg-surface p-4 active:scale-[0.98] transition-transform"
          >
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-surface2 text-2xl">
              {p.emoji}
            </span>
            <span className="min-w-0">
              <span className="block font-bold">{p.name}</span>
              <span className="block text-sm text-muted">{p.desc}</span>
            </span>
          </Link>
        ))}
      </div>
    </Page>
  )
}
