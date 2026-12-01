import { useState, type ReactNode } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import Page from '../components/Page'
import NumInput from '../components/NumInput'
import { PRESETS, newGame } from '../lib/scoring'
import type { GameConfig } from '../lib/types'
import { useGame } from '../store/game'

function Seg<T extends string>({
  value,
  options,
  onChange,
}: {
  value: T
  options: { v: T; label: string }[]
  onChange: (v: T) => void
}) {
  return (
    <div className="grid auto-cols-fr grid-flow-col gap-1 rounded-xl bg-surface2 p-1">
      {options.map((o) => (
        <button
          key={o.v}
          onClick={() => onChange(o.v)}
          className={`rounded-lg px-2 py-2 text-sm font-semibold ${
            value === o.v ? 'bg-brand text-white shadow' : 'text-muted'
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}

function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <section className="mb-5">
      <div className="mb-2 flex items-baseline justify-between">
        <h3 className="font-bold">{label}</h3>
        {hint && <span className="text-xs text-muted">{hint}</span>}
      </div>
      {children}
    </section>
  )
}

export default function ScoreSetup() {
  const { presetId } = useParams()
  const preset = PRESETS.find((p) => p.id === presetId)
  const nav = useNavigate()
  const start = useGame((s) => s.start)

  const [config, setConfig] = useState<GameConfig>(preset?.config ?? PRESETS[0].config)
  const [names, setNames] = useState<string[]>(() =>
    Array.from({ length: preset?.players ?? 4 }, (_, i) => `玩家${i + 1}`),
  )
  const [useTarget, setUseTarget] = useState(config.targetScore !== null)
  const [useRounds, setUseRounds] = useState(config.maxRounds !== null)

  if (!preset) return <Navigate to="/score" replace />

  const set = <K extends keyof GameConfig>(k: K, v: GameConfig[K]) =>
    setConfig((c) => ({ ...c, [k]: v }))

  const begin = () => {
    const finalNames = names.map((n, i) => n.trim() || `玩家${i + 1}`)
    start(
      newGame(
        {
          ...config,
          targetScore: useTarget ? (config.targetScore ?? 0) : null,
          maxRounds: useRounds ? Math.max(1, config.maxRounds ?? 1) : null,
        },
        finalNames,
      ),
    )
    nav('/score/play', { replace: true })
  }

  return (
    <Page title={`新对局 · ${preset.name}`} back={-1}>
      <Field label="玩家" hint={`${names.length} 人（2–10）`}>
        <div className="space-y-2">
          {names.map((n, i) => (
            <div key={i} className="flex gap-2">
              <input
                value={n}
                maxLength={12}
                onChange={(e) => setNames(names.map((x, j) => (j === i ? e.target.value : x)))}
                className="min-w-0 flex-1 rounded-xl border border-line bg-surface px-4 py-3 outline-none focus:border-brand"
              />
              <button
                disabled={names.length <= 2}
                onClick={() => setNames(names.filter((_, j) => j !== i))}
                className="w-12 rounded-xl bg-surface text-lg text-muted disabled:opacity-30"
                aria-label="删除玩家"
              >
                ✕
              </button>
            </div>
          ))}
          {names.length < 10 && (
            <button
              onClick={() => setNames([...names, `玩家${names.length + 1}`])}
              className="w-full rounded-xl border border-dashed border-line py-3 font-semibold text-brand"
            >
              + 添加玩家
            </button>
          )}
        </div>
      </Field>

      <Field label="计分方式">
        <Seg
          value={config.mode}
          onChange={(v) => set('mode', v)}
          options={[
            { v: 'live', label: '⚡ 实时计分' },
            { v: 'rounds', label: '🧮 回合制' },
          ]}
        />
      </Field>

      <Field label="分数方向" hint="倒扣：从起始分往下扣">
        <Seg
          value={config.direction}
          onChange={(v) => set('direction', v)}
          options={[
            { v: 'add', label: '➕ 正序加分' },
            { v: 'subtract', label: '➖ 倒序扣分' },
          ]}
        />
      </Field>

      <Field label="谁获胜">
        <Seg
          value={config.winRule}
          onChange={(v) => set('winRule', v)}
          options={[
            { v: 'highest', label: '分数最高者' },
            { v: 'lowest', label: '分数最低者' },
          ]}
        />
      </Field>

      <Field label="起始分数">
        <NumInput
          value={config.startScore}
          onChange={(v) => set('startScore', v ?? 0)}
          className="w-full"
        />
      </Field>

      <Field label="结束分数" hint={config.direction === 'add' ? '任一玩家 ≥ 该分数时结束' : '任一玩家 ≤ 该分数时结束'}>
        <div className="flex items-center gap-3">
          <Seg
            value={useTarget ? 'on' : 'off'}
            onChange={(v) => setUseTarget(v === 'on')}
            options={[
              { v: 'off', label: '无' },
              { v: 'on', label: '设置' },
            ]}
          />
          {useTarget && (
            <NumInput
              value={config.targetScore}
              onChange={(v) => set('targetScore', v)}
              className="w-28 shrink-0"
            />
          )}
        </div>
      </Field>

      <Field label="局数" hint="打满局数后结束">
        <div className="flex items-center gap-3">
          <Seg
            value={useRounds ? 'on' : 'off'}
            onChange={(v) => setUseRounds(v === 'on')}
            options={[
              { v: 'off', label: '不限' },
              { v: 'on', label: '设置' },
            ]}
          />
          {useRounds && (
            <NumInput
              value={config.maxRounds}
              onChange={(v) => set('maxRounds', v)}
              className="w-28 shrink-0"
            />
          )}
        </div>
      </Field>

      <button
        onClick={begin}
        className="mt-4 w-full rounded-2xl bg-gradient-to-r from-brand to-pink py-4 text-lg font-extrabold text-white shadow-lg"
      >
        开始游戏
      </button>
    </Page>
  )
}
