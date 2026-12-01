import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { LayoutGroup, motion } from 'framer-motion'
import Page from '../components/Page'
import NumInput from '../components/NumInput'
import RoundSheet from '../components/RoundSheet'
import { endReason, fmt, rankPlayers, roundsPlayed, type Ranked } from '../lib/scoring'
import { useGame } from '../store/game'

const MEDALS = ['🥇', '🥈', '🥉']
const STEPS = [1, 5, 10]

function Rank({ rank }: { rank: number }) {
  return (
    <span className="grid h-9 w-9 shrink-0 place-items-center text-xl font-extrabold">
      {rank <= 3 ? MEDALS[rank - 1] : <span className="text-muted">{rank}</span>}
    </span>
  )
}

function Score({ value }: { value: number }) {
  return (
    <motion.span
      key={value}
      initial={{ scale: 1.35, opacity: 0.4 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 500, damping: 22 }}
      className="inline-block tabular-nums"
    >
      {value}
    </motion.span>
  )
}

export default function ScorePlay() {
  const nav = useNavigate()
  const game = useGame((s) => s.game)
  const st = useGame()
  const [step, setStep] = useState(1)
  const [sheet, setSheet] = useState<{ index: number | null } | null>(null)

  if (!game) return <Navigate to="/score" replace />

  const { config } = game
  const ranked = rankPlayers(game)
  const reason = endReason(game)
  const live = config.mode === 'live'
  const subtract = config.direction === 'subtract'
  const played = roundsPlayed(game)
  const canUndo = live ? game.events.length > 0 : false

  const lastDelta = (id: string) => {
    const e = [...game.events].reverse().find((x) => x.playerId === id)
    return e && e.round === game.currentRound ? e.delta : null
  }

  const finish = () => {
    st.setFinished(true)
    nav('/score/result', { replace: true })
  }

  const rename = (id: string, cur: string) => {
    const n = window.prompt('修改玩家名称', cur)
    if (n && n.trim()) st.renamePlayer(id, n.trim().slice(0, 12))
  }

  const info = [
    live
      ? `第 ${game.currentRound}${config.maxRounds ? ` / ${config.maxRounds}` : ''} 局`
      : `已打 ${played}${config.maxRounds ? ` / ${config.maxRounds}` : ''} 轮`,
    config.targetScore !== null ? `${subtract ? '降至' : '达到'} ${config.targetScore} 结束` : null,
    config.winRule === 'lowest' ? '低分者胜' : '高分者胜',
  ].filter(Boolean)

  const renderCard = (r: Ranked) => {
    const d = lastDelta(r.player.id)
    const leader = r.rank === 1 && ranked.some((x) => x.score !== r.score)
    return (
      <motion.div
        key={r.player.id}
        layout
        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
        className={`rounded-2xl border bg-surface p-3 ${
          leader ? 'border-amber-400/70 shadow-[0_0_0_1px_rgba(251,191,36,0.3)]' : 'border-line'
        }`}
      >
        <div className="flex items-center gap-2">
          <Rank rank={r.rank} />
          <button
            onClick={() => rename(r.player.id, r.player.name)}
            className="flex min-w-0 flex-1 items-center gap-2 text-left"
          >
            <span className="h-3 w-3 shrink-0 rounded-full" style={{ background: r.player.color }} />
            <span className="truncate text-lg font-bold">{r.player.name}</span>
          </button>
          {d !== null && (
            <span
              className={`rounded-full px-2 py-0.5 text-xs font-bold ${
                d >= 0 ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'
              }`}
            >
              {fmt(d)}
            </span>
          )}
          <span className="min-w-[3ch] text-right text-4xl font-black">
            <Score value={r.score} />
          </span>
        </div>
        {live && (
          <div className="mt-3 grid grid-cols-2 gap-2">
            {([-1, 1] as const).map((s) => {
              const primary = (s === 1) === !subtract
              return (
                <button
                  key={s}
                  onClick={() => {
                    st.addEvent(r.player.id, s * step)
                    navigator.vibrate?.(8)
                  }}
                  className={`rounded-xl py-3 text-xl font-extrabold ${
                    primary
                      ? 'bg-gradient-to-r from-brand to-pink text-white'
                      : 'bg-surface2 text-muted'
                  }`}
                >
                  {s === 1 ? '+' : '−'}
                  {step}
                </button>
              )
            })}
          </div>
        )}
      </motion.div>
    )
  }

  return (
    <Page
      wide
      title={config.title}
      back="/score"
      right={
        <button
          onClick={() => {
            if (window.confirm('结束本局并查看结果？')) finish()
          }}
          className="rounded-full bg-surface px-3 py-2 text-sm font-semibold"
        >
          结束
        </button>
      }
    >
      <div className="mb-3 flex flex-wrap gap-2 text-xs text-muted">
        {info.map((t) => (
          <span key={t} className="rounded-full bg-surface px-3 py-1">
            {t}
          </span>
        ))}
      </div>

      {reason && !game.finished && (
        <div className="mb-4 flex items-center justify-between gap-3 rounded-2xl border border-amber-400/60 bg-amber-400/10 p-3">
          <span className="font-semibold">
            {reason === 'target' ? '🎉 已达到结束分数' : '🏁 已打满设定局数'}
          </span>
          <button
            onClick={finish}
            className="rounded-xl bg-amber-400 px-4 py-2 font-extrabold text-black"
          >
            查看结算
          </button>
        </div>
      )}

      {live && (
        <div className="sticky top-14 z-10 -mx-4 mb-3 flex flex-wrap items-center gap-2 bg-bg/90 px-4 py-2 backdrop-blur">
          <span className="text-sm text-muted">每次</span>
          {STEPS.map((s) => (
            <button
              key={s}
              onClick={() => setStep(s)}
              className={`h-10 min-w-12 rounded-xl px-3 font-bold ${
                step === s ? 'bg-brand text-white' : 'bg-surface text-muted'
              }`}
            >
              {s}
            </button>
          ))}
          <NumInput
            value={STEPS.includes(step) ? null : step}
            placeholder="自定义"
            onChange={(v) => v && v > 0 && setStep(v)}
            className="!w-24 !py-1.5"
          />
          <div className="ml-auto flex gap-2">
            <button
              disabled={!canUndo}
              onClick={st.undoEvent}
              className="h-10 rounded-xl bg-surface px-3 text-sm font-semibold disabled:opacity-30"
            >
              ↶ 撤销
            </button>
            <button
              onClick={st.nextRound}
              className="h-10 rounded-xl bg-surface px-3 text-sm font-semibold"
            >
              下一局 ›
            </button>
          </div>
        </div>
      )}

      <LayoutGroup>
        <div className={live ? 'grid gap-3 md:grid-cols-2' : 'grid gap-2 md:grid-cols-2'}>
          {ranked.map(renderCard)}
        </div>
      </LayoutGroup>

      {!live && (
        <>
          <div className="mt-5 flex items-center justify-between">
            <h2 className="font-bold">每轮得分</h2>
            <button
              onClick={() => setSheet({ index: null })}
              className="rounded-xl bg-gradient-to-r from-brand to-pink px-5 py-2.5 font-extrabold text-white shadow"
            >
              + 录入本轮
            </button>
          </div>

          {game.rounds.length === 0 ? (
            <p className="py-8 text-center text-muted">还没有记录，点击「录入本轮」开始</p>
          ) : (
            <div className="mt-3 overflow-x-auto rounded-2xl border border-line bg-surface">
              <table className="w-full min-w-max text-center">
                <thead>
                  <tr className="text-sm text-muted">
                    <th className="sticky left-0 bg-surface px-3 py-2">轮</th>
                    {game.players.map((p) => (
                      <th key={p.id} className="px-3 py-2 font-semibold">
                        {p.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {game.rounds.map((round, i) => (
                    <tr
                      key={i}
                      onClick={() => setSheet({ index: i })}
                      className="cursor-pointer border-t border-line active:bg-surface2"
                    >
                      <td className="sticky left-0 bg-surface px-3 py-2 text-muted">{i + 1}</td>
                      {game.players.map((p) => {
                        const v = round[p.id] ?? 0
                        return (
                          <td
                            key={p.id}
                            className={`px-3 py-2 font-bold tabular-nums ${
                              v > 0 ? 'text-emerald-400' : v < 0 ? 'text-red-400' : 'text-muted'
                            }`}
                          >
                            {v === 0 ? '0' : fmt(v)}
                          </td>
                        )
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <p className="mt-2 text-center text-xs text-muted">点击某一轮可修改或删除</p>
        </>
      )}

      {sheet && (
        <RoundSheet
          game={game}
          title={sheet.index === null ? `第 ${game.rounds.length + 1} 轮` : `修改第 ${sheet.index + 1} 轮`}
          initial={sheet.index === null ? undefined : game.rounds[sheet.index]}
          onClose={() => setSheet(null)}
          onSave={(v) => {
            if (sheet.index === null) st.addRound(v)
            else st.updateRound(sheet.index, v)
            setSheet(null)
          }}
          onDelete={
            sheet.index === null
              ? undefined
              : () => {
                  st.removeRound(sheet.index!)
                  setSheet(null)
                }
          }
        />
      )}
    </Page>
  )
}
