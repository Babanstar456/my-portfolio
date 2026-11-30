"use client"

import { useEffect, useState } from "react"
import { Play, Info, Command } from "lucide-react"
import { PERSON } from "@/lib/series-data"

const SINCE = new Date("2023-08-01T00:00:00+05:30").getTime() // first day of B.Tech

function Uptime() {
  const [now, setNow] = useState<number | null>(null)
  useEffect(() => {
    setNow(Date.now())
    const t = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t)
  }, [])
  if (now === null) return <span className="tabular-nums">——d ——:——:——</span>
  const s = Math.floor((now - SINCE) / 1000)
  const d = Math.floor(s / 86400)
  const pad = (n: number) => String(n).padStart(2, "0")
  return (
    <span className="tabular-nums">
      {d}d {pad(Math.floor((s % 86400) / 3600))}:{pad(Math.floor((s % 3600) / 60))}:{pad(s % 60)}
    </span>
  )
}

export function Hero({ onPlay, onInfo, onPalette }: { onPlay: () => void; onInfo: () => void; onPalette: () => void }) {
  return (
    <section id="top" className="relative h-[94svh] min-h-[640px] w-full overflow-hidden sm:h-[100svh]">
      {/* backdrop */}
      <div className="absolute inset-0">
        <div className="grid-bg absolute inset-0 opacity-60" />
        <img
          src={PERSON.portrait}
          alt=""
          className="ken-burns absolute right-0 top-0 h-full w-full object-cover object-[70%_15%] sm:w-[64%] sm:object-top"
          style={{ maskImage: "linear-gradient(to left, #000 55%, transparent)", WebkitMaskImage: "linear-gradient(to left, #000 55%, transparent)" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-transparent sm:via-ink/40" />
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-ink via-ink/70 to-transparent" />
        <div className="absolute -left-40 top-1/4 h-[480px] w-[480px] rounded-full bg-signal/10 blur-[120px]" />
        <div className="light-streak left-[8%] top-[30%] w-[60%]" />
        <div className="light-streak left-[25%] top-[66%] w-[45%]" style={{ animationDelay: "3.2s" }} />
      </div>

      {/* corner HUD */}
      <div className="absolute right-[var(--gutter)] top-24 z-10 hidden w-56 rounded-md border border-white/10 bg-ink/50 p-3 font-mono text-[11px] leading-5 text-mist backdrop-blur md:block">
        <div className="flex items-center justify-between text-bone">
          <span>status</span>
          <span className="flex items-center gap-2 text-ok">
            <span className="live-dot" /> online
          </span>
        </div>
        <div className="mt-1 flex justify-between"><span>uptime</span><span className="text-bone"><Uptime /></span></div>
        <div className="flex justify-between"><span>role</span><span className="text-bone">sys-eng @ alcove</span></div>
        <div className="flex justify-between"><span>dr_target</span><span className="text-bone">15m</span></div>
        <div className="flex justify-between"><span>papers</span><span className="text-bone">IEEE · Springer</span></div>
        <div className="flex justify-between"><span>loc</span><span className="text-bone">kolkata, IN</span></div>
      </div>

      {/* billboard copy */}
      <div className="gutter relative z-10 flex h-full flex-col justify-end pb-[17vh] sm:pb-[22vh]">
        <div className="max-w-2xl">
          <div className="fade-up font-mono text-xs text-mist" style={{ animationDelay: "100ms" }}>
            <span className="text-ok">tathaaa@prod</span>:<span className="text-signal">~</span>$ ./play --series<span className="caret text-signal" />
          </div>

          <h1
            className="fade-up mt-3 font-display text-[clamp(4.4rem,13.5vw,11rem)] font-black uppercase leading-[0.8] tracking-tight text-bone drop-shadow-[0_8px_30px_rgba(0,0,0,.6)]"
            style={{ animationDelay: "200ms" }}
          >
            <span className="shimmer-text">{PERSON.first}</span>
          </h1>
          <div className="fade-up mt-1 font-serif text-2xl italic text-bone/80 sm:text-4xl" style={{ animationDelay: "300ms" }}>
            infrastructure that doesn&rsquo;t sleep.
          </div>

          <div className="fade-up mt-5 flex flex-wrap items-center gap-2 font-mono text-[11px]" style={{ animationDelay: "420ms" }}>
            <span className="inline-flex items-center gap-2 rounded-full border border-ok/40 bg-ok/10 px-2.5 py-1 text-ok">
              <span className="live-dot" /> all systems operational
            </span>
            <span className="rounded-full border border-signal/50 bg-signal/10 px-2.5 py-1 text-signal">SIH 2025 · Grand Finalist</span>
            <span className="rounded-full border border-white/15 px-2.5 py-1 text-bone/80">S4 · now streaming</span>
            <span className="rounded-full border border-white/15 px-2.5 py-1 text-bone/80 md:hidden">
              up <Uptime />
            </span>
          </div>

          <p className="fade-up mt-4 max-w-xl text-[15px] leading-relaxed text-bone/85 sm:text-lg" style={{ animationDelay: "520ms" }}>
            {PERSON.logline}
          </p>

          <div className="fade-up mt-7 flex flex-wrap items-center gap-3" style={{ animationDelay: "650ms" }}>
            <button
              onClick={onPlay}
              className="group inline-flex items-center gap-2 rounded-md bg-signal px-6 py-2.5 text-base font-semibold text-ink shadow-[0_0_40px_-8px_rgba(255,178,36,.7)] transition hover:bg-signal-2 sm:px-8 sm:text-lg"
            >
              <Play className="h-5 w-5 fill-ink transition group-hover:scale-110" /> Play trailer
            </button>
            <button
              onClick={onInfo}
              className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/5 px-6 py-2.5 text-base font-semibold text-bone backdrop-blur transition hover:bg-white/10 sm:px-8 sm:text-lg"
            >
              <Info className="h-5 w-5" /> Resume
            </button>
            <button onClick={onPalette} className="hidden items-center gap-1.5 font-mono text-xs text-smoke transition hover:text-bone sm:inline-flex">
              or press <kbd className="inline-flex items-center gap-0.5 rounded border border-white/15 px-1.5 py-0.5 text-bone/80"><Command className="h-3 w-3" />K</kbd> to jump anywhere
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
