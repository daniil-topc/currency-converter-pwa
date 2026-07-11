import { Converter } from '@/components/converter'

export default function Home() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-2xl flex-col px-4 pb-12 pt-6 sm:px-6">
      <header className="mb-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex size-9 items-center justify-center rounded-lg bg-foreground font-mono text-lg font-bold text-background">
            ¤
          </div>
          <div className="flex flex-col">
            <span className="font-mono text-sm font-bold uppercase tracking-[0.25em] text-foreground">
              Kurs
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              Конвертер валют
            </span>
          </div>
        </div>
        <span className="rounded-full border border-border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
          Live
        </span>
      </header>

      <Converter />

      <footer className="mt-auto pt-10 text-center">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
          Курсы обновляются ежечасно
        </p>
      </footer>
    </main>
  )
}
