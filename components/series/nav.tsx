"use client"

import { useEffect, useState } from "react"
import { Menu, X, Search } from "lucide-react"
import { PERSON, PROFILES, type Profile } from "@/lib/series-data"

const LINKS = [
  { href: "#top", label: "home" },
  { href: "#journey", label: "journey" },
  { href: "#originals", label: "originals" },
  { href: "#skills", label: "stack" },
  { href: "#moments", label: "moments" },
  { href: "#reviews", label: "reviews" },
]

export function Nav({ profile, onSwitch, onResume, onPalette }: { profile: Profile; onSwitch: () => void; onResume: () => void; onPalette: () => void }) {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  const current = PROFILES.find((p) => p.id === profile)!

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40)
    on()
    window.addEventListener("scroll", on, { passive: true })
    return () => window.removeEventListener("scroll", on)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid ? "border-b border-white/5 bg-ink/85 backdrop-blur-xl" : "bg-gradient-to-b from-black/70 to-transparent"
      }`}
    >
      <nav className="gutter flex h-16 items-center gap-6 sm:h-[68px]">
        <a href="#top" className="group flex items-baseline gap-1.5">
          <span className="font-display text-[1.7rem] font-black uppercase leading-none tracking-tight text-bone">
            {PERSON.first}
          </span>
          <span className="font-mono text-[11px] text-signal transition group-hover:text-ok">.sh</span>
        </a>

        <ul className="hidden items-center gap-1 font-mono text-[13px] lg:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="rounded px-2.5 py-1 text-mist transition hover:bg-white/5 hover:text-bone">
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <button onClick={onResume} className="rounded px-2.5 py-1 text-mist transition hover:bg-white/5 hover:text-bone">
              resume
            </button>
          </li>
        </ul>

        <div className="ml-auto flex items-center gap-2">
          <button
            onClick={onPalette}
            className="hidden items-center gap-2 rounded-md border border-white/10 bg-white/5 px-3 py-1.5 font-mono text-xs text-mist transition hover:border-white/25 hover:text-bone md:inline-flex"
          >
            <Search className="h-3.5 w-3.5" /> jump to…
            <kbd className="rounded bg-white/10 px-1 text-[10px]">⌘K</kbd>
          </button>
          <button onClick={onPalette} aria-label="Search" className="grid h-9 w-9 place-items-center text-bone md:hidden">
            <Search className="h-5 w-5" />
          </button>
          <a
            href="#contact"
            className="hidden rounded-md bg-signal px-4 py-1.5 text-sm font-semibold text-ink transition hover:bg-signal-2 sm:inline-block"
          >
            Hire me
          </a>
          <button
            onClick={onSwitch}
            title="Switch session"
            className="hidden items-center gap-1.5 rounded-md border border-white/10 px-2 py-1.5 font-mono text-[11px] text-mist transition hover:border-white/30 hover:text-bone sm:inline-flex"
          >
            <span className="h-2 w-2 rounded-full" style={{ background: current.color }} />
            {current.name.toLowerCase()}
          </button>
          <button
            className="grid h-9 w-9 place-items-center text-bone lg:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="fade-up border-t border-white/10 bg-ink/95 backdrop-blur-xl lg:hidden">
          <ul className="gutter flex flex-col py-3 font-mono">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)} className="block py-3 text-base text-bone/85">
                  <span className="text-signal">~/</span>
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <button onClick={() => { setOpen(false); onResume() }} className="block py-3 text-base text-bone/85">
                <span className="text-signal">~/</span>resume
              </button>
            </li>
            <li>
              <button onClick={() => { setOpen(false); onSwitch() }} className="block py-3 text-base text-bone/85">
                <span className="text-signal">$</span> switch session ({current.name.toLowerCase()})
              </button>
            </li>
            <li>
              <a href="#contact" onClick={() => setOpen(false)} className="mt-2 block rounded-md bg-signal py-3 text-center font-sans font-semibold text-ink">
                Hire me
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
