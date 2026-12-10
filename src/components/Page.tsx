import type { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'

interface Props {
  title: string
  back?: string | -1
  right?: ReactNode
  children: ReactNode
  wide?: boolean
}

export default function Page({ title, back, right, children, wide }: Props) {
  const nav = useNavigate()
  return (
    <div className="h-full overflow-y-auto overflow-x-hidden overscroll-contain">
      <header className="sticky top-0 z-20 safe-top bg-bg/85 backdrop-blur border-b border-line">
        <div className="mx-auto flex h-14 max-w-5xl items-center gap-2 px-3">
          {back !== undefined ? (
            <button
              aria-label="返回"
              onClick={() => (back === -1 ? nav(-1) : nav(back))}
              className="grid h-10 w-10 place-items-center rounded-full bg-surface text-xl"
            >
              ‹
            </button>
          ) : (
            <div className="w-10" />
          )}
          <h1 className="flex-1 truncate text-center text-lg font-bold">{title}</h1>
          <div className="flex min-w-10 justify-end">{right}</div>
        </div>
      </header>
      <main
        className={`mx-auto break-words px-4 pt-4 safe-bottom ${wide ? 'max-w-5xl' : 'max-w-2xl'}`}
      >
        {children}
      </main>
    </div>
  )
}
