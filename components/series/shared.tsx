"use client"

import { useEffect, useRef, type ReactNode } from "react"
import { X } from "lucide-react"
import type { Project } from "@/lib/series-data"

/** Adds `.is-in` to `.reveal` children when they scroll into view. */
export function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("is-in")
          obs.disconnect()
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return (
    <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}

/** The little studio mark used on posters and the nav. */
export function Mark({ className = "" }: { className?: string }) {
  return (
    <span className={`font-mono font-bold leading-none text-signal ${className}`}>~/</span>
  )
}

/** Generated poster artwork — no images needed, colour driven by `hue`. */
export function Poster({ p, variant = "wide", className = "" }: { p: Project; variant?: "wide" | "tall"; className?: string }) {
  const h = p.hue
  return (
    <div
      className={`relative overflow-hidden bg-ink-3 ${className}`}
      style={{
        backgroundImage: `
          radial-gradient(120% 90% at 85% 10%, hsl(${h} 85% 55% / .55), transparent 55%),
          radial-gradient(90% 80% at 10% 100%, hsl(${(h + 40) % 360} 80% 35% / .55), transparent 60%),
          linear-gradient(160deg, hsl(${h} 40% 12%), #05070a 70%)`,
      }}
    >
      {/* abstract grid lines */}
      <svg className="absolute inset-0 h-full w-full opacity-[0.18] mix-blend-screen" aria-hidden>
        <defs>
          <pattern id={`g-${p.id}`} width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M28 0H0V28" fill="none" stroke={`hsl(${h} 90% 75%)`} strokeWidth=".6" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#g-${p.id})`} />
      </svg>
      <div
        className="absolute -right-6 -top-10 h-40 w-40 rounded-full blur-2xl"
        style={{ background: `hsl(${h} 95% 60% / .35)` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" />
      <div className="absolute left-3 top-3 flex items-center gap-1.5">
        <Mark className="text-xs" />
        <span className="font-mono text-[10px] text-bone/70">{p.year}</span>
      </div>
      {p.badge && (
        <span className="absolute right-0 top-3 rounded-l-sm bg-signal px-2 py-0.5 font-mono text-[10px] font-bold text-ink">
          {p.badge}
        </span>
      )}
      <div className={`absolute inset-x-0 bottom-0 p-3 ${variant === "tall" ? "pb-4" : ""}`}>
        <div
          className={`font-display font-black uppercase leading-[0.85] text-bone drop-shadow-[0_4px_18px_rgba(0,0,0,0.8)] ${
            variant === "tall" ? "text-[2.6rem]" : "text-[2rem]"
          }`}
        >
          {p.title}
        </div>
        <div className="mt-1 font-mono text-[10px] text-bone/60">{p.genre}</div>
      </div>
    </div>
  )
}

/** Accessible full-screen modal shell. */
export function Modal({ open, onClose, children, label, wide = false }: { open: boolean; onClose: () => void; children: ReactNode; label: string; wide?: boolean }) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose()
    const prev = document.body.style.overflow
    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener("keydown", onKey)
    }
  }, [open, onClose])

  if (!open) return null
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={label}
      className="fixed inset-0 z-[80] flex items-start justify-center overflow-y-auto overscroll-contain bg-black/75 px-3 py-6 backdrop-blur-sm sm:py-12"
      onClick={onClose}
    >
      <div
        className={`scale-in relative w-full ${wide ? "max-w-5xl" : "max-w-3xl"} overflow-hidden rounded-xl bg-ink-2 shadow-2xl ring-1 ring-white/10`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 z-20 grid h-10 w-10 place-items-center rounded-full bg-ink/80 text-bone ring-1 ring-white/20 transition hover:bg-ink hover:ring-white/50"
        >
          <X className="h-5 w-5" />
        </button>
        {children}
      </div>
    </div>
  )
}

export function SectionTitle({ kicker, title, action }: { kicker?: string; title: string; action?: ReactNode }) {
  return (
    <div className="gutter mb-3 flex items-end justify-between gap-4">
      <div>
        {kicker && <div className="mb-1 font-mono text-xs text-signal">{kicker}</div>}
        <h2 className="font-display text-3xl font-black uppercase leading-none tracking-tight text-bone sm:text-4xl">{title}</h2>
      </div>
      {action}
    </div>
  )
}
