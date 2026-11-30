"use client"

import { useEffect, useRef, useState } from "react"
import { PERSON } from "@/lib/series-data"
import { useProgress } from "./use-progress"

/* ---------------- Curtain: the name splits and parts ---------------- */

export function Curtain() {
  const name = PERSON.first
  const half = Math.ceil(name.length / 2)
  const word = "font-display text-[clamp(4rem,16vw,13rem)] font-black uppercase leading-none text-bone"
  return (
    <div className="pointer-events-none fixed inset-0 z-[99] overflow-hidden" aria-hidden>
      <div className="curtain-l absolute inset-y-0 left-0 flex w-1/2 items-center justify-end overflow-hidden border-r border-signal/60 bg-ink">
        <div className="grid-bg absolute inset-0 opacity-50" />
        <span className={`relative ${word}`}>{name.slice(0, half)}</span>
      </div>
      <div className="curtain-r absolute inset-y-0 right-0 flex w-1/2 items-center justify-start overflow-hidden border-l border-signal/60 bg-ink">
        <div className="grid-bg absolute inset-0 opacity-50" />
        <span className={`relative ${word} text-signal`}>{name.slice(half)}</span>
      </div>
      <div className="seam absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-signal shadow-[0_0_24px_4px_rgba(255,178,36,.8)]" />
    </div>
  )
}

/* ---------------- Trace: a packet that travels the whole page ---------------- */

type Node = { id: string; at: number }

export function Trace() {
  const [nodes, setNodes] = useState<Node[]>([])
  const [p, setP] = useState(0)

  useEffect(() => {
    let raf = 0
    const measure = () => {
      const H = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      const secs = Array.from(document.querySelectorAll<HTMLElement>("main section[id]"))
      setNodes(
        secs.map((s) => ({
          id: s.id,
          at: Math.min(1, Math.max(0, (s.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.35) / H)),
        })),
      )
    }
    const on = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const H = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
        setP(Math.min(1, window.scrollY / H))
      })
    }
    measure()
    on()
    const ro = new ResizeObserver(() => {
      measure()
      on()
    })
    ro.observe(document.body)
    window.addEventListener("scroll", on, { passive: true })
    return () => {
      ro.disconnect()
      cancelAnimationFrame(raf)
      window.removeEventListener("scroll", on)
    }
  }, [])

  const current = [...nodes].reverse().find((n) => n.at <= p + 0.002)?.id ?? "top"

  return (
    <div className="pointer-events-none fixed right-3 top-1/2 z-40 hidden h-[62vh] w-6 -translate-y-1/2 xl:block" aria-hidden>
      <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-white/10" />
      <div className="absolute left-1/2 top-0 w-px -translate-x-1/2 bg-gradient-to-b from-signal/0 to-signal" style={{ height: `${p * 100}%` }} />
      {nodes.map((n) => {
        const on = n.at <= p + 0.002
        return (
          <button
            key={n.id}
            onClick={() => document.getElementById(n.id)?.scrollIntoView({ behavior: "smooth" })}
            className="group pointer-events-auto absolute left-1/2 grid h-4 w-4 -translate-x-1/2 -translate-y-1/2 place-items-center"
            style={{ top: `${n.at * 100}%` }}
            tabIndex={-1}
          >
            <span className={`h-2 w-2 rounded-full border transition ${on ? "border-ok bg-ok" : "border-white/30 bg-ink"}`} />
            <span className="absolute right-6 whitespace-nowrap rounded bg-ink-2 px-1.5 py-0.5 font-mono text-[10px] text-mist opacity-0 ring-1 ring-white/10 transition group-hover:opacity-100">
              ~/{n.id === "top" ? "home" : n.id}
            </span>
          </button>
        )
      })}
      {/* the packet */}
      <div className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 transition-[top] duration-150" style={{ top: `${p * 100}%` }}>
        <span className="block h-3 w-3 rotate-45 rounded-[2px] bg-signal shadow-[0_0_16px_4px_rgba(255,178,36,.7)]" />
        <span className="absolute right-6 top-1/2 -translate-y-1/2 whitespace-nowrap font-mono text-[10px] text-signal">
          → {current === "top" ? "home" : current}
        </span>
      </div>
    </div>
  )
}

/* ---------------- Exploded stack: scroll pulls the layers apart ---------------- */

const LAYERS = [
  { name: "Hardware & IoT", items: "ESP32 · LoRa · MQTT · Grafana", c: "#9aa3a8" },
  { name: "Linux & Cloud", items: "AWS EC2 · Azure · Google Cloud · Nginx", c: "#ffb224" },
  { name: "Containers & CI/CD", items: "Docker · GitHub Actions · Terraform · Ansible", c: "#ffd27a" },
  { name: "Data", items: "MySQL · PostgreSQL · MongoDB · Redis", c: "#3ee6c1" },
  { name: "Applications", items: "React · Next.js · Flask · Node.js · Go", c: "#7c8cff" },
  { name: "AI", items: "OpenAI · Anthropic · MCP servers · LangChain", c: "#ff7ab6" },
]

export function ExplodedStack() {
  const ref = useRef<HTMLElement>(null)
  const p = useProgress(ref)
  const n = LAYERS.length
  const active = Math.min(n - 1, Math.floor(p * n))
  const gap = 10 + p * 52

  return (
    <section ref={ref} id="hood" className="relative h-[280vh]">
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
        <div className="gutter mx-auto grid w-full max-w-6xl items-center gap-6 lg:grid-cols-[1.1fr_1fr] lg:gap-10">
          {/* 3D scene */}
          <div className="relative order-2 grid h-[42svh] place-items-center lg:order-1 lg:h-[70svh]" style={{ perspective: "1400px" }}>
            <div
              className="relative h-[min(52vw,250px)] w-[min(52vw,250px)]"
              style={{ transformStyle: "preserve-3d", transform: `rotateX(58deg) rotateZ(${-42 + p * 18}deg)` }}
            >
              {LAYERS.map((l, i) => {
                const on = i === active
                return (
                  <div
                    key={l.name}
                    className="absolute inset-0 rounded-xl border transition-[background,box-shadow,border-color] duration-300"
                    style={{
                      transform: `translateZ(${i * gap + (on ? 18 : 0)}px)`,
                      borderColor: on ? l.c : `${l.c}55`,
                      background: on ? `${l.c}33` : `${l.c}12`,
                      boxShadow: on ? `0 0 40px ${l.c}66, inset 0 0 30px ${l.c}33` : "none",
                      transition: "transform .25s ease-out, background .3s, box-shadow .3s, border-color .3s",
                    }}
                  >
                    <div
                      className="absolute inset-3 rounded-md opacity-60"
                      style={{
                        backgroundImage: `linear-gradient(${l.c}40 1px, transparent 1px), linear-gradient(90deg, ${l.c}40 1px, transparent 1px)`,
                        backgroundSize: "22px 22px",
                      }}
                    />
                  </div>
                )
              })}
            </div>
            <div className="absolute bottom-0 font-mono text-[10px] text-smoke">scroll to explode ↓</div>
          </div>

          {/* layer list */}
          <div className="order-1 lg:order-2">
            <div className="font-mono text-xs text-signal">~/under-the-hood $ explode --stack</div>
            <h2 className="mt-2 font-display text-5xl font-black uppercase leading-none text-bone sm:text-6xl">The full stack, exploded</h2>
            <ol className="mt-5 space-y-1.5 sm:mt-6">
              {[...LAYERS].reverse().map((l) => {
                const i = LAYERS.indexOf(l)
                const on = i === active
                return (
                  <li
                    key={l.name}
                    className={`flex items-baseline gap-3 rounded-md border px-3 py-1.5 transition sm:py-2 ${on ? "bg-white/[0.04]" : "border-transparent opacity-50"}`}
                    style={on ? { borderColor: `${l.c}66` } : undefined}
                  >
                    <span className="font-mono text-[10px] text-smoke">L{i}</span>
                    <span className="font-semibold text-bone" style={on ? { color: l.c } : undefined}>
                      {l.name}
                    </span>
                    <span className="hidden truncate text-xs text-mist sm:inline">{l.items}</span>
                  </li>
                )
              })}
            </ol>
            <p className="mt-4 hidden max-w-md text-sm text-mist lg:block">
              From soldering an ESP32 to wiring MCP servers into enterprise systems — every layer, one engineer.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
