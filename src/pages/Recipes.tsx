import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const SITES = [
  {
    id: 'community',
    label: '社区食谱',
    url: 'https://www.explodingkittens.biz/community/recipesfordisaster/',
    embeddable: true,
  },
  {
    id: 'mind-games',
    label: 'Mind Games',
    url: 'https://www.explodingkittens.com/pages/recipes?name=mind-games',
    // 官方站点设置了 X-Frame-Options: DENY，浏览器禁止内嵌
    embeddable: false,
  },
]

export default function Recipes() {
  const nav = useNavigate()
  const [active, setActive] = useState(SITES[0].id)
  const [loaded, setLoaded] = useState<Record<string, boolean>>({})
  const site = SITES.find((s) => s.id === active)!

  return (
    <div className="flex h-full flex-col">
      <header className="safe-top border-b border-line bg-bg/85 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-5xl items-center gap-2 px-3">
          <button
            aria-label="返回"
            onClick={() => nav('/rules/exploding-kittens-recipes')}
            className="grid h-10 w-10 place-items-center rounded-full bg-surface text-xl"
          >
            ‹
          </button>
          <h1 className="flex-1 truncate text-center text-lg font-bold">爆炸猫食谱库</h1>
          <a
            href={site.url}
            target="_blank"
            rel="noreferrer"
            aria-label="在浏览器中打开"
            className="grid h-10 w-10 place-items-center rounded-full bg-surface text-lg"
          >
            ↗
          </a>
        </div>
        <div className="mx-auto flex max-w-5xl gap-2 px-3 pb-2">
          {SITES.map((s) => (
            <button
              key={s.id}
              onClick={() => setActive(s.id)}
              className={`flex-1 rounded-xl px-3 py-2 text-sm font-bold ${
                s.id === active ? 'bg-brand text-white' : 'bg-surface text-muted'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </header>
      <div className="relative min-h-0 flex-1 bg-white">
        {site.embeddable ? (
          <>
            {!loaded[site.id] && (
              <div className="absolute inset-0 grid place-items-center bg-bg text-muted">加载中…</div>
            )}
            <iframe
              key={site.id}
              src={site.url}
              title={site.label}
              onLoad={() => setLoaded((l) => ({ ...l, [site.id]: true }))}
              className="h-full w-full border-0"
              style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
            />
          </>
        ) : (
          <div className="grid h-full place-items-center bg-bg p-6 text-center">
            <div className="max-w-sm">
              <div className="text-5xl">🔒</div>
              <p className="mt-4 leading-7">
                该官方网站禁止被其他应用内嵌显示，无法在 app 内直接打开。
              </p>
              <a
                href={site.url}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-block rounded-xl bg-brand px-5 py-3 font-bold text-white"
              >
                在新标签页打开 {site.label}
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
