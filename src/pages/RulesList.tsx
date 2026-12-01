import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Page from '../components/Page'
import { RULES } from '../rules'

export default function RulesList() {
  const [q, setQ] = useState('')
  const list = useMemo(
    () => RULES.filter((r) => (r.name + r.summary).toLowerCase().includes(q.trim().toLowerCase())),
    [q],
  )
  return (
    <Page title="游戏规则" back="/">
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="🔍 搜索游戏"
        className="mb-4 w-full rounded-xl border border-line bg-surface px-4 py-3 outline-none focus:border-brand"
      />
      {list.length === 0 && <p className="py-10 text-center text-muted">没有找到相关游戏</p>}
      <div className="grid gap-3 sm:grid-cols-2">
        {list.map((r) => (
          <Link
            key={r.id}
            to={`/rules/${r.id}`}
            className="flex items-center gap-3 rounded-2xl border border-line bg-surface p-4 active:scale-[0.98] transition-transform"
          >
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-surface2 text-2xl">
              {r.emoji}
            </span>
            <span className="min-w-0">
              <span className="block font-bold">{r.name}</span>
              <span className="block truncate text-sm text-muted">
                {[r.players, r.time].filter(Boolean).join(' · ') || r.summary}
              </span>
            </span>
          </Link>
        ))}
      </div>
    </Page>
  )
}
