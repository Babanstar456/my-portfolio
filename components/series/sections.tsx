"use client"

import { useEffect, useState } from "react"
import { ChevronLeft, ChevronRight, Quote, Send, Github, Linkedin, Mail, MessageCircle, Globe, X } from "lucide-react"
import { MOMENTS, PERSON, REVIEWS, SEASONS, SKILLS } from "@/lib/series-data"
import { Rail } from "./rails"
import { Reveal } from "./shared"

/* ---------------- Journey: git log of seasons ---------------- */

const BRANCH_COLORS = ["#7c8cff", "#3ee6c1", "#ff7ab6", "#ffb224"]

// stable fake commit hash from text
function hash(t: string) {
  let h = 2166136261
  for (let i = 0; i < t.length; i++) h = Math.imul(h ^ t.charCodeAt(i), 16777619)
  return (h >>> 0).toString(16).padStart(8, "0").slice(0, 7)
}

export function Journey() {
  const [s, setS] = useState(SEASONS.length - 1)
  const season = SEASONS[s]
  const color = BRANCH_COLORS[s % BRANCH_COLORS.length]
  const eps = [...season.episodes].reverse() // newest first, like git log
  return (
    <section id="journey" className="gutter scroll-mt-20 py-12 sm:py-16">
      <Reveal>
        <div className="mx-auto max-w-5xl">
          <div className="font-mono text-xs text-signal">~/journey $ git log --graph --season={season.n}</div>
          <h2 className="mt-2 font-display text-5xl font-black uppercase leading-none text-bone sm:text-6xl">The journey</h2>

          {/* branches */}
          <div className="mt-6 flex gap-2 overflow-x-auto pb-1 font-mono text-xs [scrollbar-width:none]">
            {SEASONS.map((x, i) => {
              const c = BRANCH_COLORS[i % BRANCH_COLORS.length]
              const on = i === s
              return (
                <button
                  key={x.n}
                  onClick={() => setS(i)}
                  className={`flex shrink-0 items-center gap-2 rounded-md border px-3 py-2 transition ${
                    on ? "bg-white/[0.06] text-bone" : "border-white/10 text-mist hover:border-white/25 hover:text-bone"
                  }`}
                  style={on ? { borderColor: c } : undefined}
                >
                  <span className="h-2 w-2 rounded-full" style={{ background: c }} />
                  s{x.n}/{x.name.toLowerCase().replace(/^the /, "").replace(/\s+/g, "-")}
                </button>
              )
            })}
          </div>

          <p className="mt-5 max-w-2xl font-serif text-xl italic text-mist">{season.tagline}</p>

          <ol key={season.n} className="relative mt-8">
            <span className="absolute bottom-3 left-[7px] top-3 w-px" style={{ background: `linear-gradient(${color}, ${color}22)` }} />
            {eps.map((e, i) => (
              <li key={e.title} className="fade-up relative pb-8 pl-10 last:pb-0" style={{ animationDelay: `${i * 90}ms` }}>
                <span
                  className="absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border-[3px] bg-ink"
                  style={{ borderColor: color, boxShadow: i === 0 ? `0 0 0 4px ${color}33` : undefined }}
                />
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs">
                  <span style={{ color }}>{hash(e.org + e.title)}</span>
                  {i === 0 && s === SEASONS.length - 1 && (
                    <span className="rounded border border-ok/40 px-1.5 text-[10px] text-ok">HEAD → main</span>
                  )}
                  <span className="text-smoke">{e.when}</span>
                </div>
                <div className="group mt-2 rounded-lg border border-white/5 bg-ink-2/70 p-4 transition hover:border-white/15 sm:p-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <h3 className="text-lg font-semibold text-bone">{e.title}</h3>
                    <span className="text-sm font-medium" style={{ color }}>
                      {e.org}
                    </span>
                  </div>
                  {e.job && <div className="mt-0.5 text-sm text-bone/70">{e.job}</div>}
                  <p className="mt-2 text-[15px] leading-relaxed text-mist">{e.body}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5 font-mono">
                    {e.tags.map((t) => (
                      <span key={t} className="rounded bg-white/5 px-2 py-0.5 text-[11px] text-bone/70">
                        #{t.toLowerCase().replace(/\s+/g, "-")}
                      </span>
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Reveal>
    </section>
  )
}

/* ---------------- Skills: genres ---------------- */

export function Skills() {
  return (
    <section id="skills" className="gutter scroll-mt-20 py-10 sm:py-14">
      <Reveal>
        <div className="font-mono text-xs text-signal">~/stack $ ls -la</div>
        <h2 className="mt-2 font-display text-5xl font-black uppercase leading-none text-bone sm:text-6xl">The stack</h2>
      </Reveal>
      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {SKILLS.map((g, i) => (
          <Reveal key={g.name} delay={i * 70}>
            <div className="group relative h-full overflow-hidden rounded-lg bg-ink-2 p-5 ring-1 ring-white/5 transition hover:ring-white/20">
              <div
                className="absolute -right-10 -top-10 h-40 w-40 rounded-full opacity-40 blur-3xl transition group-hover:opacity-70"
                style={{ background: ["#ffb224", "#3ee6c1", "#7c8cff", "#ff7ab6"][i % 4] }}
              />
              <div className="relative">
                <div className="flex items-baseline justify-between">
                  <h3 className="font-display text-4xl font-black uppercase leading-none text-bone">{g.name}</h3>
                  <span className="font-mono text-xs tabular-nums text-smoke">{g.items.length} pkgs</span>
                </div>
                <p className="mt-1 font-serif text-lg italic text-mist">{g.tagline}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {g.items.map((s) => (
                    <span key={s} className="rounded border border-white/10 bg-ink/60 px-2 py-1 text-xs text-bone/85 transition hover:border-signal hover:text-white">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

/* ---------------- Moments: photo rail + lightbox ---------------- */

export function Moments() {
  const [open, setOpen] = useState<number | null>(null)
  useEffect(() => {
    if (open === null) return
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null)
      if (e.key === "ArrowRight") setOpen((o) => (o === null ? o : (o + 1) % MOMENTS.length))
      if (e.key === "ArrowLeft") setOpen((o) => (o === null ? o : (o - 1 + MOMENTS.length) % MOMENTS.length))
    }
    window.addEventListener("keydown", k)
    return () => window.removeEventListener("keydown", k)
  }, [open])

  return (
    <>
      <Rail id="moments" kicker="~/moments" title="Behind the scenes">
        {MOMENTS.map((m, i) => (
          <button
            key={m.src}
            onClick={() => setOpen(i)}
            className="group relative aspect-[16/10] w-[78vw] shrink-0 overflow-hidden rounded-md ring-1 ring-white/5 outline-none focus-visible:ring-2 focus-visible:ring-bone sm:w-[360px]"
          >
            <img src={m.src} alt={m.title} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
            <span className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
            <span className="absolute left-3 top-3 rounded-sm bg-signal px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-ink">{m.tag}</span>
            <span className="absolute inset-x-0 bottom-0 p-3 text-left">
              <span className="block font-display text-2xl font-black uppercase leading-none text-bone">{m.title}</span>
              <span className="text-xs text-mist">{m.sub}</span>
            </span>
          </button>
        ))}
        <div className="w-2 shrink-0" />
      </Rail>

      {open !== null && (
        <div className="fixed inset-0 z-[85] flex items-center justify-center bg-black/90 p-4 backdrop-blur" onClick={() => setOpen(null)} role="dialog" aria-modal="true" aria-label={MOMENTS[open].title}>
          <button aria-label="Close" className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white/10 text-bone hover:bg-white/20" onClick={() => setOpen(null)}>
            <X className="h-5 w-5" />
          </button>
          <button aria-label="Previous" className="absolute left-2 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-bone hover:bg-white/20 sm:left-6" onClick={(e) => { e.stopPropagation(); setOpen((open - 1 + MOMENTS.length) % MOMENTS.length) }}>
            <ChevronLeft className="h-6 w-6" />
          </button>
          <figure key={open} className="scale-in max-h-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <img src={MOMENTS[open].src} alt={MOMENTS[open].title} className="max-h-[78vh] w-auto rounded-md object-contain" />
            <figcaption className="mt-3 text-center">
              <span className="font-display text-3xl text-bone">{MOMENTS[open].title}</span>
              <span className="ml-3 text-sm text-mist">{MOMENTS[open].sub}</span>
            </figcaption>
          </figure>
          <button aria-label="Next" className="absolute right-2 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-bone hover:bg-white/20 sm:right-6" onClick={(e) => { e.stopPropagation(); setOpen((open + 1) % MOMENTS.length) }}>
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      )}
    </>
  )
}

/* ---------------- Reviews: critics' quotes ---------------- */

export function Reviews() {
  const [i, setI] = useState(0)
  const r = REVIEWS[i]
  useEffect(() => {
    const t = setTimeout(() => setI((n) => (n + 1) % REVIEWS.length), 9000)
    return () => clearTimeout(t)
  }, [i])
  return (
    <section id="reviews" className="gutter scroll-mt-20 py-12 sm:py-16">
      <Reveal>
        <div className="relative mx-auto max-w-4xl overflow-hidden rounded-xl bg-ink-2 px-6 py-10 ring-1 ring-white/5 sm:px-12 sm:py-14">
          <div className="light-streak left-0 top-0 w-full" />
          <div className="absolute -left-16 -top-16 h-56 w-56 rounded-full bg-signal/20 blur-3xl" />
          <div className="relative">
            <div className="flex items-center justify-between">
              <div className="font-mono text-xs text-signal">~/reviews $ cat recommendations.log</div>
              <div className="text-amber-400" aria-label="Five stars">★★★★★</div>
            </div>
            <Quote className="mt-6 h-10 w-10 text-signal" />
            <blockquote key={i} className="fade-up mt-3 font-serif text-xl leading-snug text-bone sm:text-[1.7rem]">
              {r.quote}
            </blockquote>
            <div key={`a${i}`} className="fade-up mt-6 flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded bg-signal font-display text-xl text-ink">
                {r.name.split(" ").map((w) => w[0]).join("")}
              </span>
              <div>
                <div className="font-semibold text-bone">{r.name}</div>
                <div className="text-xs text-mist">
                  {r.role} · <span className="text-signal-2">{r.relation}</span> · {r.date}
                </div>
              </div>
            </div>
            <div className="mt-8 flex gap-2">
              {REVIEWS.map((x, n) => (
                <button
                  key={x.name}
                  onClick={() => setI(n)}
                  aria-label={`Review from ${x.name}`}
                  className={`h-1.5 rounded-full transition-all ${n === i ? "w-10 bg-signal" : "w-4 bg-white/20 hover:bg-white/40"}`}
                />
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

/* ---------------- Contact: next episode ---------------- */

export function Contact() {
  const [f, setF] = useState({ name: "", email: "", subject: "", message: "" })
  const [sent, setSent] = useState(false)
  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const text = `Hi Tathagata! I'm ${f.name} (${f.email}).\n\n${f.subject ? `Re: ${f.subject}\n\n` : ""}${f.message}`
    window.open(`https://wa.me/${PERSON.whatsapp}?text=${encodeURIComponent(text)}`, "_blank")
    setSent(true)
  }
  const input =
    "w-full rounded bg-ink-3 px-4 py-3 text-sm text-bone placeholder:text-smoke outline-none ring-1 ring-white/10 transition focus:ring-signal"
  const links = [
    { icon: Mail, label: PERSON.email, href: `mailto:${PERSON.email}` },
    { icon: MessageCircle, label: `WhatsApp ${PERSON.phone}`, href: `https://wa.me/${PERSON.whatsapp}` },
    { icon: Linkedin, label: "linkedin.com/in/tathaaa", href: PERSON.linkedin },
    { icon: Github, label: "github.com/Babanstar456", href: PERSON.github },
    { icon: Globe, label: "tathagatasengupta.in", href: PERSON.website },
  ]
  return (
    <section id="contact" className="relative scroll-mt-20 overflow-hidden py-16 sm:py-24">
      <div className="absolute inset-0 bg-[radial-gradient(60%_80%_at_80%_0%,rgba(255,178,36,.22),transparent_60%)]" />
      <div className="gutter relative mx-auto grid max-w-6xl gap-10 lg:grid-cols-2">
        <Reveal>
          <div className="font-mono text-xs text-signal">~/contact $ ./hire --now</div>
          <h2 className="mt-2 font-display text-[clamp(3.5rem,9vw,7rem)] font-black uppercase leading-[0.85] text-bone">
            Let&rsquo;s build
            <br />
            <span className="text-signal">yours.</span>
          </h2>
          <p className="mt-4 max-w-md text-mist">
            Open to systems engineering, automation and AI roles — and to building the systems your team keeps doing by hand. My inbox is open.
          </p>
          <ul className="mt-6 space-y-2.5">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-3 text-sm text-bone/85 hover:text-bone">
                  <span className="grid h-9 w-9 place-items-center rounded bg-white/5 ring-1 ring-white/10 transition group-hover:bg-signal group-hover:ring-signal">
                    <l.icon className="h-4 w-4" />
                  </span>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={120}>
          <form onSubmit={submit} className="rounded-xl bg-ink-2/80 p-5 ring-1 ring-white/10 backdrop-blur sm:p-7">
            <div className="grid gap-3 sm:grid-cols-2">
              <input required className={input} placeholder="Your name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} aria-label="Your name" />
              <input required type="email" className={input} placeholder="you@company.com" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} aria-label="Email" />
            </div>
            <input className={`${input} mt-3`} placeholder="Role / collaboration / freelance" value={f.subject} onChange={(e) => setF({ ...f, subject: e.target.value })} aria-label="Subject" />
            <textarea required rows={5} className={`${input} mt-3 resize-none`} placeholder="Tell me about the opportunity…" value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} aria-label="Message" />
            <button type="submit" className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded bg-signal py-3 font-semibold text-ink transition hover:bg-signal-2">
              <Send className="h-4 w-4" /> {sent ? "Opened WhatsApp — send again?" : "Send message"}
            </button>
            <p className="mt-3 text-center text-[11px] uppercase tracking-[0.2em] text-smoke">Routed to WhatsApp · expect a quick reply</p>
          </form>
        </Reveal>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="gutter border-t border-white/5 py-10 text-sm text-smoke">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <span className="font-display text-2xl font-black uppercase text-bone">{PERSON.first}</span>
          <span className="font-mono text-xs text-signal">.sh</span>
          <span className="ml-3 font-serif italic text-mist">infrastructure that doesn&rsquo;t sleep</span>
        </div>
        <div className="flex gap-5">
          <a href={PERSON.github} target="_blank" rel="noreferrer" className="hover:text-bone">GitHub</a>
          <a href={PERSON.linkedin} target="_blank" rel="noreferrer" className="hover:text-bone">LinkedIn</a>
          <a href={`mailto:${PERSON.email}`} className="hover:text-bone">Email</a>
        </div>
        <div className="font-mono text-xs">exit 0 · Kolkata, IN · © {new Date().getFullYear()}</div>
      </div>
    </footer>
  )
}
