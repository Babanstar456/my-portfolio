"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { CornerDownLeft, Search } from "lucide-react"
import { PERSON, PROJECTS } from "@/lib/series-data"

type Item = { label: string; hint: string; group: string; target: string }

const ITEMS: Item[] = [
  { label: "Journey", hint: "seasons & episodes", group: "Go to", target: "#journey" },
  { label: "Originals", hint: "top 10 projects", group: "Go to", target: "#originals" },
  { label: "Stack", hint: "skills by genre", group: "Go to", target: "#skills" },
  { label: "Moments", hint: "behind the scenes", group: "Go to", target: "#moments" },
  { label: "Reviews", hint: "recommendations", group: "Go to", target: "#reviews" },
  { label: "Contact", hint: "let’s build yours", group: "Go to", target: "#contact" },
  { label: "Resume", hint: "the full story", group: "Actions", target: "resume" },
  { label: "Play trailer", hint: "60-second recap", group: "Actions", target: "trailer" },
  { label: "Switch session", hint: "client · recruiter · developer", group: "Actions", target: "session" },
  { label: "Sangam Story", hint: "scroll-story concept · /sangam", group: "Links", target: "/sangam" },
  { label: "GitHub", hint: "github.com/Babanstar456", group: "Links", target: PERSON.github },
  { label: "LinkedIn", hint: "linkedin.com/in/tathaaa", group: "Links", target: PERSON.linkedin },
  { label: "WhatsApp", hint: PERSON.phone, group: "Links", target: `https://wa.me/${PERSON.whatsapp}` },
  ...PROJECTS.map((p) => ({ label: p.title, hint: p.genre, group: "Projects", target: p.id })),
]

export function Palette({ open, onClose, onRun }: { open: boolean; onClose: () => void; onRun: (target: string) => void }) {
  const [q, setQ] = useState("")
  const [i, setI] = useState(0)
  const input = useRef<HTMLInputElement>(null)

  const results = useMemo(() => {
    const t = q.trim().toLowerCase()
    if (!t) return ITEMS
    return ITEMS.filter((x) => `${x.label} ${x.hint} ${x.group}`.toLowerCase().includes(t))
  }, [q])

  useEffect(() => {
    if (open) {
      setQ("")
      setI(0)
      setTimeout(() => input.current?.focus(), 10)
    }
  }, [open])
  useEffect(() => setI(0), [q])

  if (!open) return null

  const run = (x?: Item) => {
    if (!x) return
    onClose()
    if (x.target.startsWith("http")) window.open(x.target, "_blank")
    else if (x.target.startsWith("/")) window.location.href = x.target
    else onRun(x.target)
  }

  let lastGroup = ""
  return (
    <div className="fixed inset-0 z-[95] flex items-start justify-center bg-black/70 px-3 pt-[12vh] backdrop-blur-sm" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Jump to"
        className="scale-in w-full max-w-xl overflow-hidden rounded-xl border border-white/10 bg-ink-2 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-white/10 px-4">
          <Search className="h-4 w-4 text-smoke" />
          <input
            ref={input}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") { e.preventDefault(); setI((n) => Math.min(n + 1, results.length - 1)) }
              if (e.key === "ArrowUp") { e.preventDefault(); setI((n) => Math.max(n - 1, 0)) }
              if (e.key === "Enter") run(results[i])
              if (e.key === "Escape") onClose()
            }}
            placeholder="Jump to a project, section or link…"
            className="h-14 w-full bg-transparent font-mono text-sm text-bone outline-none placeholder:text-smoke"
            aria-label="Search"
          />
          <kbd className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[10px] text-mist">esc</kbd>
        </div>
        <ul className="max-h-[52vh] overflow-y-auto p-2">
          {results.length === 0 && <li className="px-3 py-6 text-center font-mono text-sm text-smoke">command not found: {q}</li>}
          {results.map((x, n) => {
            const head = x.group !== lastGroup ? x.group : null
            lastGroup = x.group
            return (
              <li key={x.group + x.label}>
                {head && <div className="px-3 pb-1 pt-3 font-mono text-[10px] uppercase tracking-[0.25em] text-smoke">{head}</div>}
                <button
                  onMouseEnter={() => setI(n)}
                  onClick={() => run(x)}
                  className={`flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-left transition ${n === i ? "bg-signal/15 text-bone" : "text-mist"}`}
                >
                  <span className={`font-mono text-xs ${n === i ? "text-signal" : "text-smoke"}`}>›</span>
                  <span className="font-medium">{x.label}</span>
                  <span className="truncate text-xs text-smoke">{x.hint}</span>
                  {n === i && <CornerDownLeft className="ml-auto h-3.5 w-3.5 shrink-0 text-signal" />}
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}
