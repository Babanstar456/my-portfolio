"use client"

import { useEffect, useState } from "react"
import { Briefcase, Code2, UserSearch } from "lucide-react"
import { PERSON, PROFILES, type Profile } from "@/lib/series-data"

const ICONS = { client: Briefcase, recruiter: UserSearch, developer: Code2 }

const BOOT = [
  ["OK", "Mounting /dev/curiosity"],
  ["OK", "Verified certs: AWS, CISA, MCSE"],
  ["OK", "Starting ventures.service (2 units)"],
  ["OK", "Loaded research: IEEE, Springer"],
  ["OK", "Reached target: SIH 2025 Grand Final"],
  ["OK", "Restoring infra — RTO 15m"],
  ["OK", "Started alcove-realty.service"],
  ["..", "Rendering series"],
]

export function Intro({ onPick }: { onPick: (p: Profile) => void }) {
  const [phase, setPhase] = useState<"boot" | "title" | "login" | "out">("boot")
  const [lines, setLines] = useState(0)

  useEffect(() => {
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = ""
    }
  }, [])

  useEffect(() => {
    if (phase === "boot") {
      if (lines < BOOT.length) {
        const t = setTimeout(() => setLines((n) => n + 1), 170 + Math.random() * 120)
        return () => clearTimeout(t)
      }
      const t = setTimeout(() => setPhase("title"), 350)
      return () => clearTimeout(t)
    }
    if (phase === "title") {
      const t = setTimeout(() => setPhase("login"), 1900)
      return () => clearTimeout(t)
    }
  }, [phase, lines])

  // Hand over straight away: the curtain mounts fully closed in the same frame,
  // so the page is never visible between the intro and the curtain.
  const pick = (p: Profile) => onPick(p)

  // keyboard: 1/2/3 to log in, Enter/Space to skip
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (phase === "login") {
        const n = Number(e.key)
        if (n >= 1 && n <= PROFILES.length) pick(PROFILES[n - 1].id)
      } else if (phase !== "out" && (e.key === "Enter" || e.key === " ")) setPhase("login")
    }
    window.addEventListener("keydown", k)
    return () => window.removeEventListener("keydown", k)
  })

  return (
    <div
      className={`grid-bg fixed inset-0 z-[100] flex items-center justify-center bg-ink transition-opacity duration-500 ${
        phase === "out" ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="grain" />
      <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_50%,transparent,#05070a)]" />

      {phase === "boot" && (
        <button onClick={() => setPhase("login")} className="relative w-full max-w-xl px-6 text-left font-mono text-[12px] leading-6 sm:text-sm" aria-label="Skip intro">
          <div className="mb-3 text-smoke">tathaaa-os 26.11 · tty1</div>
          {BOOT.slice(0, lines).map(([s, t]) => (
            <div key={t} className="fade-up" style={{ animationDuration: ".3s" }}>
              <span className={s === "OK" ? "text-ok" : "text-signal"}>[ {s} ]</span> <span className="text-bone/85">{t}</span>
            </div>
          ))}
          <div className="caret text-signal" />
          <div className="mt-8 text-[10px] uppercase tracking-[0.3em] text-smoke">Press enter to skip</div>
        </button>
      )}

      {phase === "title" && (
        <button onClick={() => setPhase("login")} className="relative flex flex-col items-center px-6 text-center" aria-label="Skip intro">
          <span className="fade-up font-mono text-[11px] tracking-[0.4em] text-signal">{PERSON.studio}</span>
          <span className="title-zoom mt-3 font-display text-[clamp(4.5rem,17vw,13rem)] font-black uppercase leading-[0.82] text-bone">
            {PERSON.first}
          </span>
          <span className="fade-up mt-2 font-serif text-2xl italic text-mist sm:text-3xl" style={{ animationDelay: "700ms" }}>
            infrastructure that doesn&rsquo;t sleep
          </span>
        </button>
      )}

      {(phase === "login" || phase === "out") && (
        <div className="fade-up relative w-full max-w-3xl px-6">
          <div className="font-mono text-sm text-smoke">
            <span className="text-ok">tathaaa@prod</span>:<span className="text-signal">~</span>$ ./series --login
          </div>
          <h1 className="mt-4 font-display text-5xl font-black uppercase leading-none text-bone sm:text-7xl">
            login as<span className="text-signal">:</span>
          </h1>
          <p className="mt-3 max-w-md text-sm text-mist">Pick a session — the series reorders itself around what you came for.</p>

          <ul className="mt-8 grid gap-3 sm:grid-cols-3">
            {PROFILES.map((p, i) => {
              const Icon = ICONS[p.id]
              return (
                <li key={p.id} className="fade-up" style={{ animationDelay: `${120 + i * 100}ms` }}>
                  <button
                    onClick={() => pick(p.id)}
                    className="group relative flex w-full items-center gap-4 overflow-hidden rounded-lg border border-white/10 bg-ink-2/80 p-4 text-left outline-none backdrop-blur transition hover:-translate-y-1 hover:border-[var(--c)] focus-visible:border-[var(--c)] sm:flex-col sm:items-start sm:p-5"
                    style={{ ["--c" as string]: p.color }}
                  >
                    <span className="absolute -right-8 -top-8 h-28 w-28 rounded-full opacity-30 blur-2xl transition group-hover:opacity-70" style={{ background: p.color }} />
                    <span className="relative grid h-12 w-12 shrink-0 place-items-center rounded-md" style={{ background: `${p.color}22`, color: p.color }}>
                      <Icon className="h-6 w-6" strokeWidth={1.6} />
                    </span>
                    <span className="relative">
                      <span className="block font-mono text-[10px] text-smoke">[{i + 1}]</span>
                      <span className="block text-lg font-semibold text-bone">{p.name.toLowerCase()}</span>
                      <span className="block text-xs text-mist">{p.hint}</span>
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>

          <button onClick={() => pick("recruiter")} className="mt-8 font-mono text-xs text-smoke underline-offset-4 transition hover:text-bone hover:underline">
            $ continue as guest
          </button>
        </div>
      )}
    </div>
  )
}
