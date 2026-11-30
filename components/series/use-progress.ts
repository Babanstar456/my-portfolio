"use client"

import { useEffect, useState, type RefObject } from "react"

/** 0 → 1 as a tall (sticky-scroll) element moves through the viewport. */
export function useProgress(ref: RefObject<HTMLElement | null>) {
  const [p, setP] = useState(0)
  useEffect(() => {
    let raf = 0
    const on = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const el = ref.current
        if (!el) return
        const r = el.getBoundingClientRect()
        const total = Math.max(1, r.height - window.innerHeight)
        setP(Math.min(1, Math.max(0, -r.top / total)))
      })
    }
    on()
    window.addEventListener("scroll", on, { passive: true })
    window.addEventListener("resize", on)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("scroll", on)
      window.removeEventListener("resize", on)
    }
  }, [ref])
  return p
}

export const clamp01 = (n: number) => Math.min(1, Math.max(0, n))
