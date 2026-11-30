"use client"

import { useEffect, useState } from "react"
import { Play, ExternalLink, Download, Github, Linkedin, Mail, Phone, MapPin } from "lucide-react"
import { AWARDS, CERTIFICATIONS, EDUCATION, PERSON, PROJECTS, PUBLICATIONS, SEASONS, type Project } from "@/lib/series-data"
import { Modal, Poster } from "./shared"

export function ProjectModal({ project, onClose, onOpen }: { project: Project | null; onClose: () => void; onOpen: (p: Project) => void }) {
  const more = project ? PROJECTS.filter((p) => p.id !== project.id && p.kind === project.kind).slice(0, 3) : []
  const primary = project?.links?.[0]
  return (
    <Modal open={!!project} onClose={onClose} label={project?.title ?? "Project"}>
      {project && (
        <div key={project.id}>
          <div className="relative">
            <Poster p={project} className="aspect-[16/8] w-full [&>div:last-child>div:first-child]:text-[clamp(3rem,9vw,5.5rem)]" />
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink-2 to-transparent" />
            <div className="absolute bottom-5 left-5 flex gap-2 sm:left-8">
              {primary ? (
                <a
                  href={primary.href}
                  target={primary.href.startsWith("/") ? undefined : "_blank"}
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded bg-bone px-5 py-2 font-semibold text-ink transition hover:bg-bone/80"
                >
                  <Play className="h-4 w-4 fill-ink" /> {primary.label}
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 rounded bg-smoke/60 px-4 py-2 text-sm text-bone/90 backdrop-blur">
                  Private build · no public demo
                </span>
              )}
            </div>
          </div>

          <div className="grid gap-8 px-5 pb-8 pt-4 sm:grid-cols-[1.7fr_1fr] sm:px-8">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-sm">
                <span className="font-semibold text-ok">{project.kicker}</span>
                <span className="text-mist">{project.year}</span>
                <span className="rounded-sm border border-bone/40 px-1.5 text-[11px] text-bone/80">{project.genre}</span>
              </div>
              <p className="mt-3 text-lg leading-relaxed text-bone">{project.logline}</p>
              <ul className="mt-5 space-y-3">
                {project.highlights.map((h) => (
                  <li key={h} className="flex gap-3 text-[15px] leading-relaxed text-bone/80">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-signal" />
                    {h}
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-4 text-sm">
              <p>
                <span className="text-smoke">Stack: </span>
                <span className="text-bone/90">{project.stack.join(", ")}</span>
              </p>
              <p>
                <span className="text-smoke">Features: </span>
                <span className="text-bone/90">{project.features.join(", ")}</span>
              </p>
              {project.links && project.links.length > 0 && (
                <div className="flex flex-col gap-2 pt-1">
                  {project.links.map((l) => (
                    <a key={l.href + l.label} href={l.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-bone/90 underline-offset-4 hover:text-signal-2 hover:underline">
                      <ExternalLink className="h-4 w-4" /> {l.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>

          {more.length > 0 && (
            <div className="border-t border-white/10 px-5 py-6 sm:px-8">
              <h3 className="mb-4 font-mono text-sm text-signal">$ ls ./related</h3>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {more.map((p) => (
                  <button key={p.id} onClick={() => onOpen(p)} className="overflow-hidden rounded-md bg-ink-3 text-left transition hover:ring-1 hover:ring-white/30">
                    <Poster p={p} className="aspect-video" />
                    <p className="line-clamp-3 p-3 text-xs leading-relaxed text-mist">{p.logline}</p>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </Modal>
  )
}

export function ResumeModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const jobs = SEASONS.flatMap((s) => s.episodes).filter((e) => e.job).reverse()
  return (
    <Modal open={open} onClose={onClose} label="Resume">
      <div className="px-5 pb-8 pt-8 sm:px-10">
        <div className="font-mono text-xs text-signal">~/resume $ cat full-story.md</div>
        <h2 className="mt-2 font-display text-5xl font-black uppercase leading-none sm:text-6xl">{PERSON.full}</h2>
        <p className="mt-1 font-serif text-xl italic text-mist">{PERSON.role}</p>
        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-bone/80">
          <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4 text-smoke" />{PERSON.location}</span>
          <a href={`mailto:${PERSON.email}`} className="inline-flex items-center gap-1.5 hover:text-signal-2"><Mail className="h-4 w-4 text-smoke" />{PERSON.email}</a>
          <a href={`tel:${PERSON.phone.replace(/\s/g, "")}`} className="inline-flex items-center gap-1.5 hover:text-signal-2"><Phone className="h-4 w-4 text-smoke" />{PERSON.phone}</a>
          <a href={PERSON.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-signal-2"><Linkedin className="h-4 w-4 text-smoke" />LinkedIn</a>
          <a href={PERSON.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-signal-2"><Github className="h-4 w-4 text-smoke" />GitHub</a>
        </div>

        <h3 className="mt-8 border-b border-white/10 pb-2 font-mono text-xs text-smoke">experience</h3>
        <ul className="mt-4 space-y-4">
          {jobs.map((j) => (
            <li key={j.org + j.title}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="font-semibold text-bone">{j.job} <span className="font-normal text-signal">· {j.org}</span></span>
                <span className="text-xs text-smoke">{j.when}</span>
              </div>
              <p className="mt-1 text-sm leading-relaxed text-mist">{j.body}</p>
            </li>
          ))}
        </ul>

        <h3 className="mt-8 border-b border-white/10 pb-2 font-mono text-xs text-smoke">education</h3>
        <p className="mt-4 text-sm text-mist">
          <span className="text-bone">{EDUCATION.degree}</span> — {EDUCATION.school} · {EDUCATION.when} · {EDUCATION.grade}
        </p>

        <h3 className="mt-8 border-b border-white/10 pb-2 font-mono text-xs text-smoke">certifications</h3>
        <ul className="mt-4 space-y-2 text-sm text-mist">
          {CERTIFICATIONS.map((c) => (
            <li key={c.name}><span className="text-bone">{c.name}</span> — {c.issuer} · {c.when}</li>
          ))}
        </ul>

        <h3 className="mt-8 border-b border-white/10 pb-2 font-mono text-xs text-smoke">publications</h3>
        <ul className="mt-4 space-y-2 text-sm text-mist">
          {PUBLICATIONS.map((c) => (
            <li key={c.name}><span className="text-bone">{c.name}</span> — {c.venue} · {c.when}</li>
          ))}
        </ul>

        <h3 className="mt-8 border-b border-white/10 pb-2 font-mono text-xs text-smoke">honours</h3>
        <ul className="mt-4 space-y-2 text-sm text-mist">
          {AWARDS.map((c) => (
            <li key={c.name}><span className="text-bone">{c.name}</span> — {c.by}{c.when && ` · ${c.when}`}</li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap gap-3">
          <a href={PERSON.resume} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded bg-signal px-5 py-2.5 font-semibold text-ink transition hover:bg-signal-2">
            <Download className="h-4 w-4" /> Download CV
          </a>
          <a href="#contact" onClick={onClose} className="inline-flex items-center gap-2 rounded bg-smoke/50 px-5 py-2.5 font-semibold text-bone transition hover:bg-smoke/30">
            Get in touch
          </a>
        </div>
      </div>
    </Modal>
  )
}

const TRAILER = [
  { k: "previously on", t: "A first-year CS student who took on real clients." },
  { k: "season 1", t: "Computer Science begins. A first paper in IEEE." },
  { k: "season 2", t: "An agency of my own. A startup incubated at ₹40 lakh." },
  { k: "season 3", t: "Smart India Hackathon 2025 — Grand Finalist." },
  { k: "now streaming", t: "Intern to Systems Engineer at Alcove Realty in four months." },
]

/** "Play" — a short auto-advancing trailer of title cards. */
export function TrailerModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    if (!open) return
    setI(0)
    const t = setInterval(() => setI((n) => (n + 1 < TRAILER.length + 1 ? n + 1 : n)), 2400)
    return () => clearInterval(t)
  }, [open])
  const done = i >= TRAILER.length
  return (
    <Modal open={open} onClose={onClose} label="Trailer" wide>
      <div className="relative grid aspect-video min-h-[320px] place-items-center overflow-hidden bg-black px-6 text-center">
        <img src={PERSON.portrait} alt="" className="ken-burns absolute inset-0 h-full w-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/70" />
        <div className="light-streak left-[10%] top-1/2 w-[80%]" />
        {!done ? (
          <div key={i} className="fade-up relative">
            <div className="font-mono text-xs text-signal">$ {TRAILER[i].k}</div>
            <p className="mx-auto mt-4 max-w-2xl font-serif text-3xl leading-tight text-bone sm:text-5xl">{TRAILER[i].t}</p>
          </div>
        ) : (
          <div className="fade-up relative">
            <div className="font-display text-[clamp(3.5rem,12vw,8rem)] font-black uppercase leading-none text-bone">{PERSON.first}</div>
            <div className="font-serif text-2xl italic text-mist">infrastructure that doesn&rsquo;t sleep</div>
            <a href="#contact" onClick={onClose} className="mt-6 inline-flex items-center gap-2 rounded bg-signal px-6 py-2.5 font-semibold text-ink hover:bg-signal-2">
              Next episode: let&rsquo;s build yours
            </a>
          </div>
        )}
        <div className="absolute inset-x-0 bottom-0 flex gap-1 p-3">
          {TRAILER.map((_, n) => (
            <span key={n} className="h-1 flex-1 overflow-hidden rounded bg-white/20">
              <span className={`block h-full origin-left bg-signal transition-transform duration-[2400ms] ease-linear ${n < i ? "scale-x-100" : n === i ? "scale-x-100" : "scale-x-0"}`} />
            </span>
          ))}
        </div>
      </div>
    </Modal>
  )
}
