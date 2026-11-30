"use client"

import { useRef, type ReactNode } from "react"
import { ChevronLeft, ChevronRight, Play, Plus, ChevronDown } from "lucide-react"
import { PROFILES, TOP_PICKS, type Profile, type Project } from "@/lib/series-data"
import { Poster, Reveal, SectionTitle } from "./shared"

export function Rail({ id, kicker, title, children, trackClass = "" }: { id?: string; kicker?: string; title: string; children: ReactNode; trackClass?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const scroll = (dir: 1 | -1) => {
    const el = ref.current
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: "smooth" })
  }
  const arrow =
    "absolute top-0 bottom-0 z-20 hidden w-[var(--gutter)] min-w-10 place-items-center bg-ink/60 text-bone opacity-0 transition group-hover/rail:opacity-100 hover:bg-ink/80 md:grid"
  return (
    <section id={id} className="relative scroll-mt-20 py-4 sm:py-6">
      <Reveal>
        <SectionTitle kicker={kicker} title={title} />
        <div className="group/rail relative">
          <button aria-label="Scroll left" onClick={() => scroll(-1)} className={`${arrow} left-0`}>
            <ChevronLeft className="h-8 w-8" />
          </button>
          <div ref={ref} className={`rail gutter flex gap-2 overflow-x-auto py-6 sm:gap-3 ${trackClass}`}>
            {children}
          </div>
          <button aria-label="Scroll right" onClick={() => scroll(1)} className={`${arrow} right-0`}>
            <ChevronRight className="h-8 w-8" />
          </button>
        </div>
      </Reveal>
    </section>
  )
}

/** Card that lifts and reveals details on hover (desktop) — tap opens the modal. */
function ProjectCard({ p, onOpen }: { p: Project; onOpen: (p: Project) => void }) {
  return (
    <article className="group relative w-[72vw] shrink-0 hover:z-20 focus-within:z-20 sm:w-[300px] lg:w-[330px]">
      <button
        onClick={() => onOpen(p)}
        className="block w-full text-left outline-none transition duration-300 [transition-timing-function:var(--ease-cine)] hover:z-10 sm:group-hover:-translate-y-3 sm:group-hover:scale-[1.06]"
      >
        <Poster p={p} className="aspect-video rounded-md ring-1 ring-white/5 group-focus-visible:ring-2 group-focus-visible:ring-bone" />
        <div className="rounded-b-md bg-ink-2 px-3 pb-3 pt-2 opacity-100 shadow-2xl transition duration-300 sm:pointer-events-none sm:absolute sm:inset-x-0 sm:top-full sm:-mt-1 sm:opacity-0 sm:group-hover:pointer-events-auto sm:group-hover:opacity-100">
          <div className="hidden items-center gap-2 sm:flex">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-bone text-ink">
              <Play className="h-4 w-4 fill-ink" />
            </span>
            <span className="grid h-8 w-8 place-items-center rounded-full border border-bone/50 text-bone">
              <Plus className="h-4 w-4" />
            </span>
            <span className="ml-auto grid h-8 w-8 place-items-center rounded-full border border-bone/50 text-bone">
              <ChevronDown className="h-4 w-4" />
            </span>
          </div>
          <div className="mt-2 flex items-center gap-2 text-[12px]">
            <span className="font-semibold text-ok">{p.kicker}</span>
            <span className="rounded-sm border border-bone/30 px-1 text-[10px] text-bone/70">{p.year}</span>
          </div>
          <p className="mt-1 line-clamp-2 text-[13px] leading-snug text-mist">{p.logline}</p>
          <div className="mt-2 flex flex-wrap gap-x-2 text-[11px] text-bone/70">
            {p.features.slice(0, 3).map((f, i) => (
              <span key={f}>
                {i > 0 && <span className="mr-2 text-smoke">•</span>}
                {f}
              </span>
            ))}
          </div>
        </div>
      </button>
    </article>
  )
}

export function ProjectRail(props: { id?: string; kicker?: string; title: string; items: Project[]; onOpen: (p: Project) => void }) {
  return (
    <Rail id={props.id} kicker={props.kicker} title={props.title} trackClass="items-start sm:pt-8 sm:pb-40">
      {props.items.map((p) => (
        <ProjectCard key={p.id} p={p} onOpen={props.onOpen} />
      ))}
      <div className="w-2 shrink-0" />
    </Rail>
  )
}

/** "Top 10" rail with huge outlined numerals. */
export function TopTenRail({ items, onOpen }: { items: Project[]; onOpen: (p: Project) => void }) {
  return (
    <Rail id="originals" kicker="~/originals $ sort --by=impact | head" title="Top 10 by impact">
      {items.slice(0, 10).map((p, i) => (
        <button
          key={p.id}
          onClick={() => onOpen(p)}
          className="group relative flex shrink-0 items-end outline-none"
          aria-label={`${i + 1}. ${p.title}`}
        >
          <span
            className="text-outline -mr-5 select-none font-display font-black text-[9.5rem] leading-[0.72] tracking-tighter transition group-hover:[-webkit-text-stroke-color:#ffd27a] sm:-mr-7 sm:text-[13rem]"
            aria-hidden
          >
            {i + 1}
          </span>
          <Poster
            p={p}
            variant="tall"
            className="relative z-10 aspect-[2/3] w-[120px] rounded-md shadow-[-12px_0_24px_rgba(0,0,0,.6)] ring-1 ring-white/5 transition duration-300 group-hover:scale-105 group-focus-visible:ring-2 group-focus-visible:ring-bone sm:w-[170px]"
          />
        </button>
      ))}
      <div className="w-2 shrink-0" />
    </Rail>
  )
}

/** Personalised rail driven by the chosen profile. */
export function TopPicksRail({ profile, onTarget }: { profile: Profile; onTarget: (t: string) => void }) {
  const who = PROFILES.find((p) => p.id === profile)!
  return (
    <Rail kicker={`session: ${who.name.toLowerCase()}`} title={`Queued for ${who.name.toLowerCase()}s`}>
      {TOP_PICKS[profile].map((t, i) => (
        <button
          key={t.title}
          onClick={() => onTarget(t.target)}
          className="group relative aspect-video w-[62vw] shrink-0 overflow-hidden rounded-md text-left ring-1 ring-white/5 outline-none transition duration-300 hover:ring-white/30 focus-visible:ring-2 focus-visible:ring-bone sm:w-[260px]"
          style={{
            background: `radial-gradient(130% 120% at 100% 0%, ${who.color}55, transparent 60%), linear-gradient(150deg, #121821, #05070a)`,
          }}
        >
          <span className="absolute right-3 top-2 font-display text-6xl leading-none text-white/[0.06]">{String(i + 1).padStart(2, "0")}</span>
          <div className="absolute inset-x-0 bottom-0 p-4">
            <div className="font-mono text-[10px] text-signal-2">{t.label.toLowerCase()}</div>
            <div className="mt-1 font-display text-3xl font-black uppercase leading-none text-bone">{t.title}</div>
            <div className="mt-1 text-xs text-mist">{t.sub}</div>
          </div>
          <span className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-signal transition duration-500 group-hover:scale-x-100" />
        </button>
      ))}
      <div className="w-2 shrink-0" />
    </Rail>
  )
}
