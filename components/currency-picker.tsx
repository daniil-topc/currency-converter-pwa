'use client'

import { useEffect, useRef, useState } from 'react'
import { CURRENCIES, getCurrency } from '@/lib/currencies'
import { ChevronDown, Search, X } from 'lucide-react'

type Props = {
  value: string
  onChange: (code: string) => void
  label: string
}

export function CurrencyPicker({ value, onChange, label }: Props) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const currency = getCurrency(value)

  useEffect(() => {
    if (open) {
      setQuery('')
      setTimeout(() => inputRef.current?.focus(), 50)
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const filtered = CURRENCIES.filter(
    (c) =>
      c.code.toLowerCase().includes(query.toLowerCase()) ||
      c.name.toLowerCase().includes(query.toLowerCase()),
  )

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="group flex items-center gap-2 rounded-lg border border-border bg-secondary px-3 py-2 transition-colors hover:border-ring"
        aria-label={`${label}: ${currency.name}`}
      >
        <span className="font-mono text-sm font-semibold tracking-widest text-foreground">
          {currency.code}
        </span>
        <ChevronDown className="size-3.5 text-muted-foreground transition-transform group-hover:translate-y-0.5" />
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-background/80 backdrop-blur-sm sm:items-center"
          role="dialog"
          aria-modal="true"
          aria-label={`Выбор валюты: ${label}`}
          onClick={() => setOpen(false)}
        >
          <div
            className="flex max-h-[80vh] w-full flex-col rounded-t-2xl border border-border bg-card sm:max-w-md sm:rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                {label}
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-md p-1 text-muted-foreground transition-colors hover:text-foreground"
                aria-label="Закрыть"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="flex items-center gap-2 border-b border-border px-5 py-3">
              <Search className="size-4 shrink-0 text-muted-foreground" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Поиск валюты..."
                className="w-full bg-transparent font-mono text-sm text-foreground outline-none placeholder:text-muted-foreground"
              />
            </div>

            <div className="overflow-y-auto p-2">
              {filtered.length === 0 && (
                <p className="px-3 py-6 text-center font-mono text-sm text-muted-foreground">
                  Ничего не найдено
                </p>
              )}
              {filtered.map((c) => (
                <button
                  key={c.code}
                  type="button"
                  onClick={() => {
                    onChange(c.code)
                    setOpen(false)
                  }}
                  className={`flex w-full items-center justify-between rounded-lg px-3 py-3 text-left transition-colors hover:bg-secondary ${
                    c.code === value ? 'bg-secondary' : ''
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span className="flex size-9 items-center justify-center rounded-md border border-border font-mono text-sm text-foreground">
                      {c.symbol}
                    </span>
                    <span className="flex flex-col">
                      <span className="font-mono text-sm font-semibold tracking-wider text-foreground">
                        {c.code}
                      </span>
                      <span className="text-xs text-muted-foreground">{c.name}</span>
                    </span>
                  </span>
                  {c.code === value && (
                    <span className="size-1.5 rounded-full bg-foreground" aria-hidden="true" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
