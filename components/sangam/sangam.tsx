"use client"

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react"
import {
  ArrowLeft, Baby, Bath, Clapperboard, Dumbbell, Flame, Flower2, Landmark, Music, Ship, Sparkles, Sun, Trophy, Waves, Trees,
} from "lucide-react"
import { useProgress, clamp01 } from "@/components/series/use-progress"

/* palette */
const C = {
  sky: "#f7d9a8",
  marigold: "#f59e0b",
  sindoor: "#c2410c",
  leaf: "#3f7d3a",
  river: "#1f4e79",
  deep: "#0b1626",
  sand: "#f3ead9",
  stone: "#d9c6a5",
  ink: "#2a1d12",
}

/* ================================================================== */
/*  Toran: sways, and sheds petals when you tap it                     */
/* ================================================================== */

type Petal = { id: number; x: number; dx: number; rot: number; color: string; size: number }

function Toran() {
  const [petals, setPetals] = useState<Petal[]>([])
  const id = useRef(0)
  const items = 22

  const shed = (x: number) => {
    const fresh = Array.from({ length: 9 }, () => ({
      id: id.current++,
      x: x + (Math.random() - 0.5) * 8,
      dx: (Math.random() - 0.5) * 160,
      rot: 360 + Math.random() * 540,
      color: [C.marigold, "#fbbf24", C.sindoor, "#fb923c"][Math.floor(Math.random() * 4)],
      size: 7 + Math.random() * 7,
    }))
    setPetals((p) => [...p, ...fresh])
    const ids = new Set(fresh.map((f) => f.id))
    setTimeout(() => setPetals((p) => p.filter((q) => !ids.has(q.id))), 2700)
  }

  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 z-30 h-28">
      {/* string */}
      <svg className="absolute inset-x-0 top-0 h-10 w-full" viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden>
        <path d="M0 2 Q50 9 100 2" stroke="#7c4a1e" strokeWidth=".35" fill="none" />
      </svg>
      <div className="absolute inset-x-0 top-0 flex justify-between px-[1%]">
        {Array.from({ length: items }, (_, i) => {
          const t = i / (items - 1)
          const sag = Math.sin(t * Math.PI) * 26 // follow the string's curve
          const isLeaf = i % 2 === 1
          return (
            <button
              key={i}
              aria-label="Shake the toran"
              onClick={(e) => {
                const r = (e.currentTarget.parentElement as HTMLElement).getBoundingClientRect()
                shed(((e.clientX - r.left) / r.width) * 100)
              }}
              className="toran-sway pointer-events-auto flex cursor-pointer flex-col items-center"
              style={{ marginTop: 6 + sag, animationDelay: `${(i % 7) * 0.22}s` }}
            >
              <span className="h-3 w-px bg-[#7c4a1e]" />
              {isLeaf ? (
                <span className="block h-7 w-3.5 rounded-[50%_50%_50%_50%/60%_60%_40%_40%]" style={{ background: `linear-gradient(${C.leaf}, #24521f)` }} />
              ) : (
                <span className="flex flex-col items-center gap-0.5">
                  {[0, 1, 2].map((k) => (
                    <span
                      key={k}
                      className="block rounded-full"
                      style={{
                        width: 14 - k * 2,
                        height: 14 - k * 2,
                        background: `radial-gradient(circle at 40% 35%, #fde68a, ${k === 1 ? C.sindoor : C.marigold} 70%)`,
                        boxShadow: "inset 0 -2px 3px rgba(0,0,0,.2)",
                      }}
                    />
                  ))}
                </span>
              )}
            </button>
          )
        })}
      </div>
      {petals.map((p) => (
        <span
          key={p.id}
          className="petal absolute top-16 block rounded-[60%_40%_60%_40%]"
          style={
            {
              left: `${p.x}%`,
              width: p.size,
              height: p.size * 0.7,
              background: p.color,
              "--dx": `${p.dx}px`,
              "--rot": `${p.rot}deg`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  )
}

/* ================================================================== */
/*  Skyline: ghat steps, the clubhouse domes, the river                */
/* ================================================================== */

function Skyline({ rise = 1 }: { rise?: number }) {
  const dome = (cx: number, w: number, base: number, k: number) => {
    const t = clamp01((rise - k * 0.12) / 0.5)
    const lift = (1 - t) * 160
    return (
      <g style={{ transform: `translateY(${lift}px)`, transition: "transform .2s linear" }}>
        <path d={`M${cx - w} ${base} Q${cx - w} ${base - w * 1.25} ${cx} ${base - w * 1.45} Q${cx + w} ${base - w * 1.25} ${cx + w} ${base} Z`} fill="url(#domeGrad)" />
        <rect x={cx - 2} y={base - w * 1.45 - 26} width="4" height="26" fill={C.marigold} />
        <circle cx={cx} cy={base - w * 1.45 - 28} r="5" fill={C.marigold} />
      </g>
    )
  }
  return (
    <svg viewBox="0 0 1200 520" className="h-full w-full" preserveAspectRatio="xMidYMax slice" aria-hidden>
      <defs>
        <linearGradient id="domeGrad" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#fff7ea" />
          <stop offset="1" stopColor={C.stone} />
        </linearGradient>
        <linearGradient id="riverGrad" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#3b78b0" />
          <stop offset="1" stopColor={C.river} />
        </linearGradient>
      </defs>
      {/* trees, far */}
      {[60, 150, 980, 1090, 1160].map((x, i) => (
        <g key={x} fill={i % 2 ? "#4f7a3f" : "#3f6a33"} opacity=".85">
          <rect x={x - 3} y="300" width="6" height="60" fill="#5b3a1e" />
          <circle cx={x} cy="290" r="34" />
          <circle cx={x - 22} cy="306" r="24" />
          <circle cx={x + 22} cy="308" r="24" />
        </g>
      ))}
      {/* clubhouse */}
      {dome(600, 92, 250, 0)}
      {dome(430, 52, 268, 1)}
      {dome(770, 52, 268, 2)}
      <rect x="330" y="250" width="540" height="130" fill="#f6ecdc" />
      <rect x="330" y="244" width="540" height="12" fill={C.stone} />
      {Array.from({ length: 9 }, (_, i) => (
        <path key={i} d={`M${352 + i * 58} 380 v-70 a20 20 0 0 1 40 0 v70 z`} fill="#c9a876" opacity=".7" />
      ))}
      <text x="600" y="236" textAnchor="middle" fontFamily="var(--font-fraunces), serif" fontSize="15" fill={C.ink} letterSpacing="5" opacity=".7">
        INDRAPRASTHA
      </text>
      {/* ghat steps */}
      {Array.from({ length: 6 }, (_, i) => (
        <rect key={i} x={250 - i * 30} y={380 + i * 12} width={700 + i * 60} height="12" fill={i % 2 ? "#d7c19b" : "#e6d4b2"} />
      ))}
      {/* river */}
      <rect x="0" y="452" width="1200" height="70" fill="url(#riverGrad)" />
      <g className="wave" opacity=".5">
        <path d="M0 466 q30 -8 60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0" stroke="#9cc6ea" strokeWidth="2" fill="none" />
      </g>
      <g className="wave-slow" opacity=".35">
        <path d="M0 492 q40 -6 80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0" stroke="#cfe6f8" strokeWidth="2" fill="none" />
      </g>
    </svg>
  )
}

/* ================================================================== */
/*  Clouds                                                             */
/* ================================================================== */

function CloudBank({ side, p }: { side: "l" | "r"; p: number }) {
  const blobs = side === "l"
    ? [[-10, 10, 46], [8, 26, 38], [20, 4, 34], [-6, 48, 44], [24, 44, 32], [6, 68, 40], [30, 66, 30]]
    : [[60, 8, 40], [74, 24, 44], [52, 30, 30], [82, 50, 42], [58, 54, 34], [70, 72, 40], [48, 74, 28]]
  return (
    <div
      className="pointer-events-none absolute inset-0 z-20"
      style={{ transform: `translateX(${(side === "l" ? -1 : 1) * p * 85}%)`, opacity: 1 - p * 0.7 }}
    >
      <div className="cloud-float absolute inset-0" style={{ animationDelay: side === "l" ? "0s" : "-4s" }}>
        {blobs.map(([x, y, s], i) => (
          <span
            key={i}
            className="absolute rounded-full"
            style={{
              left: `${x}%`,
              top: `${y}%`,
              width: `${s}vw`,
              height: `${s * 0.62}vw`,
              minWidth: 220,
              minHeight: 140,
              background: "radial-gradient(closest-side, #fffaf2 60%, #fff3e2cc 80%, #fff0 100%)",
              filter: "blur(2px)",
            }}
          />
        ))}
      </div>
    </div>
  )
}

/* ================================================================== */
/*  Small helpers                                                      */
/* ================================================================== */

function Chapter({ n, title, children, dark = false }: { n: string; title: string; children?: ReactNode; dark?: boolean }) {
  return (
    <div>
      <div className={`font-mono text-[11px] tracking-[0.35em] ${dark ? "text-amber-300" : "text-[#c2410c]"}`}>CHAPTER {n}</div>
      <h2 className={`mt-2 font-serif text-4xl leading-[1.05] sm:text-6xl ${dark ? "text-[#fff7ea]" : "text-[#2a1d12]"}`}>{title}</h2>
      {children}
    </div>
  )
}

function useInView<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const o = new IntersectionObserver(([e]) => e.isIntersecting && setSeen(true), { threshold: 0.2 })
    o.observe(el)
    return () => o.disconnect()
  }, [])
  return [ref, seen] as const
}

/* ================================================================== */
/*  1. Hero — clouds part                                              */
/* ================================================================== */

function Hero() {
  const ref = useRef<HTMLElement>(null)
  const p = useProgress(ref)
  const title = clamp01((p - 0.15) / 0.45)
  return (
    <section ref={ref} className="relative h-[220vh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden" style={{ background: `linear-gradient(#f9c98a, ${C.sky} 45%, #fdeccf)` }}>
        <div className="absolute left-1/2 top-[30%] h-40 w-40 -translate-x-1/2 rounded-full bg-[#fff3d1] blur-[2px] shadow-[0_0_120px_60px_rgba(255,214,150,.8)]" />
        <div className="absolute inset-x-0 bottom-0 h-[62%]">
          <Skyline rise={0.4 + p} />
        </div>

        <div className="absolute inset-x-0 top-[16%] z-10 px-6 text-center" style={{ opacity: title, transform: `translateY(${(1 - title) * 30}px)` }}>
          <div className="font-mono text-[11px] tracking-[0.4em] text-[#7c4a1e]">LIFE BY THE GANGA · SERAMPORE</div>
          <h1 className="mt-3 font-serif text-[clamp(3rem,10vw,7.5rem)] italic leading-[0.9] text-[#2a1d12]">New Kolkata Sangam</h1>
          <p className="mx-auto mt-4 max-w-lg text-[15px] text-[#5a4530]">Buildings make addresses. People make communities. And trust makes them homes.</p>
        </div>

        <CloudBank side="l" p={p} />
        <CloudBank side="r" p={p} />

        <div className="absolute inset-x-0 bottom-6 z-30 text-center font-mono text-[11px] tracking-[0.3em] text-[#5a4530]" style={{ opacity: 1 - p * 3 }}>
          SCROLL TO PART THE CLOUDS ↓
        </div>
      </div>
    </section>
  )
}

/* ================================================================== */
/*  2. The river — float a diya                                        */
/* ================================================================== */

type Diya = { id: number; top: number; dur: number; delay: number }

function River() {
  const [diyas, setDiyas] = useState<Diya[]>(() =>
    [0, 1, 2, 3, 4].map((i) => ({ id: i, top: 18 + ((i * 37) % 60), dur: 20 + i * 4, delay: -i * 5 })),
  )
  const nid = useRef(10)
  const add = () =>
    setDiyas((d) => [...d.slice(-24), { id: nid.current++, top: 15 + Math.random() * 65, dur: 18 + Math.random() * 12, delay: 0 }])

  const facts = [
    { icon: Landmark, t: "Private Ganga Ghat", s: "Steps down to the river, right at home." },
    { icon: Flame, t: "Daily Ganga Aarti", s: "Residents gather every evening for the sacred aarti." },
    { icon: Ship, t: "Private jetty & ferry", s: "Cross the Ganga without leaving the community." },
    { icon: Waves, t: "Riverside views", s: "Mornings and evenings framed by the river." },
  ]
  return (
    <section className="relative overflow-hidden" style={{ background: `linear-gradient(${C.deep}, #12304f)` }}>
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-24 lg:grid-cols-2 lg:py-32">
        <Chapter n="I" title="Life by the Ganga" dark>
          <p className="mt-5 max-w-md text-[#c8d6e6]">
            Riverside views, a private ghat, a jetty and ferry — and every evening, the sacred Ganga Aarti that turned neighbours into family.
          </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {facts.map((f) => (
              <li key={f.t} className="rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur">
                <f.icon className="h-5 w-5 text-amber-300" />
                <div className="mt-2 font-semibold text-[#fff7ea]">{f.t}</div>
                <div className="text-sm text-[#a9bdd3]">{f.s}</div>
              </li>
            ))}
          </ul>
        </Chapter>

        <div className="relative min-h-[340px] overflow-hidden rounded-3xl border border-white/10" style={{ background: "linear-gradient(#1b3f66, #0f2a48)" }}>
          <div className="absolute inset-0 opacity-40" style={{ backgroundImage: "radial-gradient(1px 1px at 20% 30%, #fff, transparent), radial-gradient(1px 1px at 70% 20%, #fff, transparent), radial-gradient(1px 1px at 40% 10%, #fff, transparent), radial-gradient(1.5px 1.5px at 85% 40%, #fff, transparent)" }} />
          {[30, 55, 78].map((y, i) => (
            <div key={y} className={i % 2 ? "wave-slow absolute w-[200%]" : "wave absolute w-[200%]"} style={{ top: `${y}%` }}>
              <svg viewBox="0 0 1200 20" className="h-4 w-full" preserveAspectRatio="none" aria-hidden>
                <path d="M0 10 q25 -8 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0" stroke="#5d93c8" strokeWidth="1.5" fill="none" opacity=".5" />
              </svg>
            </div>
          ))}
          {diyas.map((d) => (
            <div key={d.id} className="diya absolute left-0" style={{ top: `${d.top}%`, "--dur": `${d.dur}s`, "--delay": `${d.delay}s` } as CSSProperties}>
              <div className="relative">
                <span className="flame absolute -top-4 left-1/2 block h-5 w-3 -translate-x-1/2 rounded-[50%_50%_50%_50%/70%_70%_30%_30%]" style={{ background: "radial-gradient(circle at 50% 70%, #fff7c2, #fbbf24 45%, #f97316 80%)", boxShadow: "0 0 18px 6px rgba(251,191,36,.55)" }} />
                <span className="block h-3 w-8 rounded-b-full" style={{ background: "linear-gradient(#b45309, #7c2d12)" }} />
                <span className="absolute -bottom-2 left-1/2 h-2 w-10 -translate-x-1/2 rounded-full bg-amber-300/20 blur-sm" />
              </div>
            </div>
          ))}
          <button
            onClick={add}
            className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-amber-400 px-5 py-2 text-sm font-semibold text-[#2a1d12] shadow-[0_0_30px_rgba(251,191,36,.5)] transition hover:bg-amber-300"
          >
            Float a diya
          </button>
        </div>
      </div>
    </section>
  )
}

/* ================================================================== */
/*  3. Indraprastha Clubhouse — domes rise, amenities filter           */
/* ================================================================== */

const AMENITIES = [
  { t: "Infinity pool", c: "Water", icon: Waves },
  { t: "Jacuzzi", c: "Water", icon: Bath },
  { t: "Gym", c: "Fitness", icon: Dumbbell },
  { t: "Sports courts", c: "Fitness", icon: Trophy },
  { t: "Music room", c: "Culture", icon: Music },
  { t: "100+ seater theatre", c: "Culture", icon: Clapperboard },
  { t: "Amphitheatre", c: "Culture", icon: Sparkles },
  { t: "Floating stage", c: "Culture", icon: Sparkles },
  { t: "Landscaped podium gardens", c: "Outdoors", icon: Flower2 },
  { t: "Children's play areas", c: "Outdoors", icon: Baby },
  { t: "Private Ganga ghat", c: "Riverside", icon: Landmark },
  { t: "Private jetty & ferry", c: "Riverside", icon: Ship },
]
const CATS = ["All", "Water", "Fitness", "Culture", "Outdoors", "Riverside"]

function Clubhouse() {
  const ref = useRef<HTMLElement>(null)
  const p = useProgress(ref)
  const sqft = Math.round(56000 * clamp01(p / 0.75))
  const [cat, setCat] = useState("All")
  const list = AMENITIES.filter((a) => cat === "All" || a.c === cat)

  return (
    <>
      <section ref={ref} className="relative h-[230vh]" style={{ background: C.sand }}>
        <div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden">
          <div className="mx-auto w-full max-w-6xl px-6 pt-24">
            <Chapter n="II" title="Indraprastha Clubhouse">
              <div className="mt-4 flex flex-wrap items-end gap-x-6 gap-y-2">
                <div className="font-serif text-6xl tabular-nums text-[#c2410c] sm:text-8xl">{sqft.toLocaleString("en-IN")}</div>
                <div className="pb-2 font-mono text-xs tracking-[0.3em] text-[#5a4530]">SQ. FT. OF EXPERIENCES</div>
              </div>
              <p className="mt-2 max-w-lg text-[#5a4530]">Called the greatest clubhouse in all of Bengal — watch the domes rise.</p>
            </Chapter>
          </div>
          <div className="relative mt-auto h-[52%]">
            <Skyline rise={p * 1.6} />
          </div>
        </div>
      </section>

      <section className="px-6 py-20" style={{ background: C.sand }}>
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap gap-2">
            {CATS.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`rounded-full border px-4 py-1.5 text-sm transition ${
                  cat === c ? "border-[#c2410c] bg-[#c2410c] text-white" : "border-[#d9c6a5] text-[#5a4530] hover:border-[#c2410c]"
                }`}
              >
                {c}
              </button>
            ))}
            <span className="ml-auto self-center font-mono text-xs text-[#8a6d4c]">{list.length} of 65+ amenities shown</span>
          </div>
          <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {list.map((a, i) => (
              <li
                key={a.t}
                className="scale-in rounded-2xl border border-[#e4d5bb] bg-[#fffaf1] p-5 shadow-[0_10px_30px_-20px_rgba(120,70,20,.5)]"
                style={{ animationDelay: `${i * 40}ms` }}
              >
                <a.icon className="h-6 w-6 text-[#c2410c]" />
                <div className="mt-3 font-semibold text-[#2a1d12]">{a.t}</div>
                <div className="font-mono text-[10px] tracking-widest text-[#8a6d4c]">{a.c.toUpperCase()}</div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}

/* ================================================================== */
/*  4. Map journey — the route draws itself                            */
/* ================================================================== */

const STOPS = [
  { at: 0.02, x: 210, y: 610, t: "Home — New Kolkata Sangam", s: "Podium gardens, play areas and the clubhouse at your doorstep." },
  { at: 0.42, x: 150, y: 400, t: "The Ghat & Jetty", s: "Morning walks by the river; ferry services across the Ganga." },
  { at: 0.86, x: 245, y: 150, t: "Alcove Triveni Mall", s: "SVF Cinemas' four-screen multiplex, food court, hypermarket and restaurants." },
]

function Journey() {
  const ref = useRef<HTMLElement>(null)
  const p = useProgress(ref)
  const d = clamp01(p / 0.9)
  const active = [...STOPS].reverse().find((s) => d >= s.at) ?? STOPS[0]
  return (
    <section ref={ref} className="relative h-[260vh]" style={{ background: "#efe2c8" }}>
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-8 px-6 lg:grid-cols-[1fr_1.1fr]">
          <div className="relative mx-auto h-[56svh] w-full max-w-sm lg:h-[78svh]">
            <svg viewBox="0 0 400 700" className="h-full w-full" aria-label="Schematic route map">
              <path d="M110 0 C 40 160, 300 260, 170 380 S 60 560, 260 700 L 400 700 L 400 0 Z" fill="#cfe1f0" opacity=".25" />
              <path d="M90 0 C 20 160, 280 260, 150 380 S 40 560, 240 700" stroke="#7fb2dc" strokeWidth="46" fill="none" opacity=".55" strokeLinecap="round" />
              <path d="M90 0 C 20 160, 280 260, 150 380 S 40 560, 240 700" stroke="#a7cbe8" strokeWidth="2" fill="none" strokeDasharray="6 10" className="wave" />
              <text x="38" y="300" fontSize="12" fill="#3b78b0" fontFamily="var(--font-fraunces), serif" fontStyle="italic" transform="rotate(-62 38 300)">Ganga</text>
              <path d="M210 610 C 120 520, 120 470, 150 400 S 260 230, 245 150" stroke="#e7d3b0" strokeWidth="8" fill="none" strokeLinecap="round" />
              <path
                d="M210 610 C 120 520, 120 470, 150 400 S 260 230, 245 150"
                stroke={C.sindoor}
                strokeWidth="4"
                fill="none"
                strokeLinecap="round"
                pathLength={1}
                strokeDasharray="1"
                strokeDashoffset={1 - d}
              />
              {STOPS.map((s) => {
                const on = d >= s.at
                return (
                  <g key={s.t} style={{ opacity: on ? 1 : 0.35, transition: "opacity .3s" }}>
                    <circle cx={s.x} cy={s.y} r={on ? 11 : 7} fill={on ? C.marigold : "#c9b48f"} stroke="#fff" strokeWidth="3" style={{ transition: "r .3s" }} />
                  </g>
                )
              })}
            </svg>
            <div className="absolute bottom-0 right-0 font-mono text-[10px] text-[#8a6d4c]">schematic · not to scale</div>
          </div>

          <div>
            <Chapter n="III" title="A short journey" />
            <ol className="mt-6 space-y-3">
              {STOPS.map((s, i) => {
                const on = s === active
                return (
                  <li key={s.t} className={`rounded-2xl border p-4 transition ${on ? "border-[#c2410c] bg-[#fffaf1] shadow-lg" : "border-transparent opacity-50"}`}>
                    <div className="font-mono text-[10px] tracking-widest text-[#c2410c]">STOP {i + 1}</div>
                    <div className="font-serif text-2xl text-[#2a1d12]">{s.t}</div>
                    <div className="text-sm text-[#5a4530]">{s.s}</div>
                  </li>
                )
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ================================================================== */
/*  5. A day at Sangam — the sky turns from dawn to aarti              */
/* ================================================================== */

const SKIES = [
  "linear-gradient(#fde7c7, #f8b26a)",
  "linear-gradient(#bfe3ff, #7cc0f5)",
  "linear-gradient(#f79d65, #7b3f8c)",
  "linear-gradient(#0b1626, #1e2a4a)",
]
const MOMENTS = [
  { time: "06:00", t: "Morning walk groups", s: "Friendships formed over everyday conversations by the river." },
  { time: "16:00", t: "Playtime", s: "Children's play areas and podium gardens fill up after school." },
  { time: "18:30", t: "Ganga Aarti", s: "Residents come together every evening at the private ghat." },
  { time: "21:00", t: "Movie night", s: "Four screens of SVF Cinemas, a short way away at Alcove Triveni Mall." },
]

function ADay() {
  const ref = useRef<HTMLElement>(null)
  const p = useProgress(ref)
  const f = p * (SKIES.length - 1)
  const idx = Math.min(MOMENTS.length - 1, Math.round(f))
  const x = 8 + p * 84
  const y = 70 - Math.sin(p * Math.PI) * 52
  const night = p > 0.78
  return (
    <section ref={ref} className="relative h-[320vh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {SKIES.map((bg, i) => (
          <div key={i} className="absolute inset-0" style={{ background: bg, opacity: clamp01(1 - Math.abs(f - i)) }} />
        ))}
        <div
          className="absolute h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            left: `${x}%`,
            top: `${y}%`,
            background: night ? "radial-gradient(circle at 35% 35%, #fff, #d6dcef)" : "radial-gradient(circle, #fff6d5, #fbbf24)",
            boxShadow: night ? "0 0 60px 10px rgba(214,220,239,.4)" : "0 0 90px 30px rgba(251,191,36,.45)",
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-[38%] opacity-90" style={{ filter: night ? "brightness(.35) saturate(.6)" : "none", transition: "filter .4s" }}>
          <Skyline rise={1} />
        </div>
        {night && (
          <div className="absolute inset-x-0 bottom-[8%] flex justify-center gap-6">
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <span key={i} className="flame block h-6 w-3.5 rounded-[50%_50%_50%_50%/70%_70%_30%_30%]" style={{ animationDelay: `${i * 0.15}s`, background: "radial-gradient(circle at 50% 70%, #fff7c2, #fbbf24 45%, #f97316 80%)", boxShadow: "0 0 24px 8px rgba(251,191,36,.6)" }} />
            ))}
          </div>
        )}
        <div className="relative z-10 mx-auto max-w-6xl px-6 pt-24">
          <Chapter n="IV" title="A day at Sangam" dark={p > 0.55} />
          <div key={idx} className="fade-up mt-8 max-w-md rounded-2xl border border-white/30 bg-white/25 p-5 backdrop-blur-md">
            <div className={`flex items-center gap-2 font-mono text-sm ${p > 0.55 ? "text-amber-200" : "text-[#7c4a1e]"}`}>
              <Sun className="h-4 w-4" /> {MOMENTS[idx].time}
            </div>
            <div className={`mt-1 font-serif text-3xl ${p > 0.55 ? "text-white" : "text-[#2a1d12]"}`}>{MOMENTS[idx].t}</div>
            <div className={`text-sm ${p > 0.55 ? "text-white/80" : "text-[#5a4530]"}`}>{MOMENTS[idx].s}</div>
          </div>
          <div className="mt-4 flex gap-1.5">
            {MOMENTS.map((m, i) => (
              <span key={m.time} className={`h-1 rounded-full transition-all ${i === idx ? "w-10 bg-amber-400" : "w-4 bg-white/40"}`} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ================================================================== */
/*  6. Numbers + closing                                               */
/* ================================================================== */

function Numbers() {
  const [ref, seen] = useInView<HTMLDivElement>()
  const stats = [
    { v: 56000, suf: "", l: "sq. ft. clubhouse" },
    { v: 65, suf: "+", l: "amenities" },
    { v: 100, suf: "+", l: "seat theatre" },
    { v: 4, suf: "", l: "screen SVF multiplex" },
  ]
  const [t, setT] = useState(0)
  useEffect(() => {
    if (!seen) return
    let raf = 0
    const start = performance.now()
    const step = (n: number) => {
      const k = clamp01((n - start) / 1400)
      setT(1 - Math.pow(1 - k, 3))
      if (k < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [seen])
  return (
    <section className="px-6 py-20" style={{ background: C.sindoor }}>
      <div ref={ref} className="mx-auto grid max-w-6xl grid-cols-2 gap-6 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.l} className="text-center">
            <div className="font-serif text-5xl tabular-nums text-[#fff7ea] sm:text-6xl">
              {Math.round(s.v * t).toLocaleString("en-IN")}
              {s.suf}
            </div>
            <div className="mt-1 font-mono text-[11px] tracking-[0.25em] text-[#fde4c8]">{s.l.toUpperCase()}</div>
          </div>
        ))}
      </div>
    </section>
  )
}

function Closing() {
  return (
    <section className="relative overflow-hidden px-6 pb-16 pt-28" style={{ background: C.deep }}>
      <div className="mx-auto max-w-3xl text-center">
        <Trees className="mx-auto h-8 w-8 text-amber-300" />
        <p className="mt-6 font-serif text-3xl italic leading-snug text-[#fff7ea] sm:text-5xl">
          &ldquo;A successful real estate project isn&rsquo;t measured only by what we construct, but by the memories, relationships and communities that grow around it.&rdquo;
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <a href="https://alcoverealty.in" target="_blank" rel="noreferrer" className="rounded-full bg-amber-400 px-6 py-2.5 font-semibold text-[#2a1d12] transition hover:bg-amber-300">
            Visit Alcove Realty
          </a>
          <a href="/" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-2.5 font-semibold text-[#fff7ea] transition hover:bg-white/10">
            <ArrowLeft className="h-4 w-4" /> Back to the portfolio
          </a>
        </div>
      </div>
      <p className="mx-auto mt-16 max-w-2xl text-center text-xs leading-relaxed text-[#8aa0b8]">
        A design concept by Tathagata Sengupta, Systems Engineer at Alcove Realty. Illustrations are stylised and the map is schematic.
        This is not an official Alcove Realty website — for project details, pricing and availability, contact Alcove Realty directly.
      </p>
    </section>
  )
}

/* ================================================================== */

export function SangamStory() {
  return (
    <div className="min-h-screen font-sans" style={{ background: C.sand, color: C.ink }}>
      <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-4 py-3 sm:px-6">
        <a href="/" className="inline-flex items-center gap-2 rounded-full bg-[#fffaf1]/85 px-3 py-1.5 text-sm font-medium text-[#2a1d12] shadow backdrop-blur transition hover:bg-white">
          <ArrowLeft className="h-4 w-4" /> Tathagata.sh
        </a>
        <span className="rounded-full bg-[#2a1d12]/80 px-3 py-1 font-mono text-[10px] tracking-widest text-amber-200 backdrop-blur">
          CONCEPT · NOT AN OFFICIAL SITE
        </span>
      </header>
      <div className="relative">
        <Toran />
        <Hero />
      </div>
      <River />
      <Clubhouse />
      <Journey />
      <ADay />
      <Numbers />
      <Closing />
    </div>
  )
}
