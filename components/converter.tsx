'use client'

import { useState } from 'react'
import useSWR from 'swr'
import { ArrowDownUp } from 'lucide-react'
import { CurrencyPicker } from '@/components/currency-picker'
import { getCurrency } from '@/lib/currencies'

type RatesResponse = {
  base: string
  rates: Record<string, number>
  updatedAt: string
}

const RATES_URL = 'https://open.er-api.com/v6/latest/USD'

const fetcher = async (url: string): Promise<RatesResponse> => {
  const res = await fetch(url)
  if (!res.ok) throw new Error('Failed to fetch rates')
  const data = await res.json()
  return {
    base: 'USD',
    rates: data.rates,
    updatedAt: data.time_last_update_utc,
  }
}

const POPULAR_PAIRS: [string, string][] = [
  ['USD', 'RUB'],
  ['EUR', 'RUB'],
  ['USD', 'EUR'],
  ['GBP', 'USD'],
  ['USD', 'CNY'],
  ['USD', 'JPY'],
]

function formatNumber(n: number, maxDigits = 2): string {
  return new Intl.NumberFormat('ru-RU', {
    minimumFractionDigits: 0,
    maximumFractionDigits: maxDigits,
  }).format(n)
}

export function Converter() {
  const [amount, setAmount] = useState('100')
  const [from, setFrom] = useState('USD')
  const [to, setTo] = useState('RUB')

  const { data, error, isLoading } = useSWR<RatesResponse>(RATES_URL, fetcher, {
    revalidateOnFocus: false,
    dedupingInterval: 60_000,
  })

  const rates = data?.rates

  const convert = (value: number, fromCode: string, toCode: string): number | null => {
    if (!rates || !rates[fromCode] || !rates[toCode]) return null
    return (value / rates[fromCode]) * rates[toCode]
  }

  const parsedAmount = Number.parseFloat(amount.replace(',', '.')) || 0
  const result = convert(parsedAmount, from, to)
  const unitRate = convert(1, from, to)
  const fromCurrency = getCurrency(from)
  const toCurrency = getCurrency(to)

  const swap = () => {
    setFrom(to)
    setTo(from)
  }

  const handleAmountChange = (value: string) => {
    if (/^[0-9]*[.,]?[0-9]*$/.test(value)) {
      setAmount(value)
    }
  }

  return (
    <div className="flex w-full flex-col gap-6">
      {/* Converter card */}
      <div className="rounded-2xl border border-border bg-card">
        {/* From */}
        <div className="flex flex-col gap-3 p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <label
              htmlFor="amount"
              className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground"
            >
              Вы отдаёте
            </label>
            <CurrencyPicker value={from} onChange={setFrom} label="Из валюты" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-mono text-2xl text-muted-foreground" aria-hidden="true">
              {fromCurrency.symbol}
            </span>
            <input
              id="amount"
              inputMode="decimal"
              autoComplete="off"
              value={amount}
              onChange={(e) => handleAmountChange(e.target.value)}
              placeholder="0"
              className="w-full bg-transparent font-mono text-4xl font-semibold tracking-tight text-foreground outline-none placeholder:text-muted-foreground sm:text-5xl"
              aria-label={`Сумма в ${fromCurrency.name}`}
            />
          </div>
        </div>

        {/* Swap divider */}
        <div className="relative flex items-center px-5 sm:px-6" aria-hidden="false">
          <div className="h-px flex-1 bg-border" />
          <button
            type="button"
            onClick={swap}
            className="mx-3 flex size-11 items-center justify-center rounded-full border border-border bg-secondary text-foreground transition-all hover:rotate-180 hover:border-ring"
            aria-label="Поменять валюты местами"
          >
            <ArrowDownUp className="size-4" />
          </button>
          <div className="h-px flex-1 bg-border" />
        </div>

        {/* To */}
        <div className="flex flex-col gap-3 p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Вы получаете
            </span>
            <CurrencyPicker value={to} onChange={setTo} label="В валюту" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-mono text-2xl text-muted-foreground" aria-hidden="true">
              {toCurrency.symbol}
            </span>
            <output
              className="w-full truncate font-mono text-4xl font-semibold tracking-tight text-foreground sm:text-5xl"
              aria-live="polite"
            >
              {isLoading
                ? '···'
                : error || result === null
                  ? '—'
                  : formatNumber(result)}
            </output>
          </div>
        </div>

        {/* Rate footer */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border px-5 py-3 sm:px-6">
          <span className="font-mono text-xs text-muted-foreground">
            {unitRate !== null
              ? `1 ${from} = ${formatNumber(unitRate, 4)} ${to}`
              : error
                ? 'Не удалось загрузить курсы'
                : 'Загрузка курсов...'}
          </span>
          {data?.updatedAt && (
            <span className="font-mono text-xs text-muted-foreground">
              {'Обновлено: '}
              {new Date(data.updatedAt).toLocaleDateString('ru-RU')}
            </span>
          )}
        </div>
      </div>

      {/* Popular rates */}
      <section aria-labelledby="popular-heading">
        <h2
          id="popular-heading"
          className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground"
        >
          Популярные курсы
        </h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {POPULAR_PAIRS.map(([f, t]) => {
            const rate = convert(1, f, t)
            return (
              <button
                key={`${f}-${t}`}
                type="button"
                onClick={() => {
                  setFrom(f)
                  setTo(t)
                }}
                className="flex flex-col gap-1 rounded-xl border border-border bg-card p-4 text-left transition-colors hover:border-ring"
              >
                <span className="font-mono text-xs tracking-widest text-muted-foreground">
                  {f}
                  {' → '}
                  {t}
                </span>
                <span className="font-mono text-lg font-semibold text-foreground">
                  {rate !== null ? formatNumber(rate, 2) : '···'}
                </span>
              </button>
            )
          })}
        </div>
      </section>
    </div>
  )
}
