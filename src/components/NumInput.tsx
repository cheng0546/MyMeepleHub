import { useState } from 'react'

interface Props {
  value: number | null
  onChange: (v: number | null) => void
  placeholder?: string
  className?: string
  autoFocus?: boolean
}

/** 允许输入负号的数字输入框，空串对应 null */
export default function NumInput({ value, onChange, placeholder, className = '', autoFocus }: Props) {
  const [text, setText] = useState(value === null ? '' : String(value))
  const [prev, setPrev] = useState(value)
  if (prev !== value) {
    setPrev(value)
    if (value !== (text === '' || text === '-' ? null : Number(text))) {
      setText(value === null ? '' : String(value))
    }
  }
  return (
    <input
      type="text"
      inputMode="numeric"
      autoFocus={autoFocus}
      value={text}
      placeholder={placeholder}
      onFocus={(e) => e.currentTarget.select()}
      onChange={(e) => {
        const t = e.target.value.replace(/[^\d-]/g, '').replace(/(?!^)-/g, '')
        setText(t)
        const n = t === '' || t === '-' ? null : Number(t)
        setPrev(n)
        onChange(n)
      }}
      className={`rounded-xl border border-line bg-surface2 px-3 py-2.5 text-center text-lg font-bold outline-none focus:border-brand ${className}`}
    />
  )
}
