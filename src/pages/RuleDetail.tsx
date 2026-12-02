import { Link, Navigate, useParams } from 'react-router-dom'
import Page from '../components/Page'
import { RULES, type RuleBlock } from '../rules'

function Block({ b }: { b: RuleBlock }) {
  switch (b.type) {
    case 'h2':
      return <h2 className="mt-8 mb-3 border-l-4 border-brand pl-3 text-xl font-extrabold">{b.text}</h2>
    case 'h3':
      return <h3 className="mt-5 mb-2 text-lg font-bold">{b.text}</h3>
    case 'p':
      return <p className="my-3 leading-7">{b.text}</p>
    case 'list': {
      const Tag = b.ordered ? 'ol' : 'ul'
      return (
        <Tag className={`my-3 space-y-1.5 pl-6 leading-7 ${b.ordered ? 'list-decimal' : 'list-disc'}`}>
          {b.items.map((it, i) => (
            <li key={i}>{it}</li>
          ))}
        </Tag>
      )
    }
    case 'image':
      return (
        <figure className="my-4">
          <img src={b.src} alt={b.caption ?? ''} className="w-full rounded-xl border border-line" />
          {b.caption && <figcaption className="mt-1 text-center text-sm text-muted">{b.caption}</figcaption>}
        </figure>
      )
    case 'note':
      return (
        <div className="my-4 rounded-xl border-l-4 border-amber-400 bg-amber-400/10 p-3 leading-7">
          💡 {b.text}
        </div>
      )
  }
}

export default function RuleDetail() {
  const { id } = useParams()
  const rule = RULES.find((r) => r.id === id)
  if (!rule) return <Navigate to="/rules" replace />
  return (
    <Page title={rule.name} back="/rules">
      <div className="mb-2 flex flex-wrap gap-2 text-sm">
        {rule.players && <span className="rounded-full bg-surface2 px-3 py-1">👥 {rule.players}</span>}
        {rule.time && <span className="rounded-full bg-surface2 px-3 py-1">⏱ {rule.time}</span>}
      </div>
      <p className="text-muted">{rule.summary}</p>
      {rule.links?.map((l) => (
        <Link
          key={l.to}
          to={l.to}
          className="mt-3 inline-block rounded-xl bg-brand px-4 py-2.5 font-bold text-white active:scale-95 transition-transform"
        >
          {l.label}
        </Link>
      ))}
      {rule.blocks.map((b, i) => (
        <Block key={i} b={b} />
      ))}
    </Page>
  )
}
