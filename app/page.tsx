"use client"

import { useCallback, useEffect, useState } from "react"
import { PERSON, PROJECTS, type Profile, type Project } from "@/lib/series-data"
import { Intro } from "@/components/series/intro"
import { Nav } from "@/components/series/nav"
import { Hero } from "@/components/series/hero"
import { About } from "@/components/series/about"
import { Palette } from "@/components/series/palette"
import { ProjectRail, TopPicksRail, TopTenRail } from "@/components/series/rails"
import { Contact, Footer, Journey, Moments, Reviews, Skills } from "@/components/series/sections"
import { ProjectModal, ResumeModal, TrailerModal } from "@/components/series/modals"
import { Curtain, ExplodedStack, Trace } from "@/components/series/fx"

const STORE_KEY = "series-profile"

export default function Page() {
  const [profile, setProfile] = useState<Profile | null>(null)
  // "pending" is what the server renders: a solid cover, so the page never flashes before the intro.
  const [gate, setGate] = useState<"pending" | "intro" | "none">("pending")
  const [heroKey, setHeroKey] = useState(0)
  const showIntro = gate === "intro"
  const setShowIntro = useCallback((on: boolean) => setGate(on ? "intro" : "none"), [])
  const [project, setProject] = useState<Project | null>(null)
  const [resume, setResume] = useState(false)
  const [trailer, setTrailer] = useState(false)
  const [palette, setPalette] = useState(false)
  const [curtain, setCurtain] = useState(false)

  // Skip the intro if a session was already picked in this tab.
  useEffect(() => {
    let saved: Profile | null = null
    try {
      saved = sessionStorage.getItem(STORE_KEY) as Profile | null
    } catch {}
    if (saved) {
      setProfile(saved)
      setGate("none")
      setHeroKey((k) => k + 1) // replay the hero's entrance now that it's visible
    } else setGate("intro")
  }, [])

  // ⌘K / Ctrl+K / "/" opens the jump palette
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement)?.closest("input, textarea, select")
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
        e.preventDefault()
        setPalette((o) => !o)
      }
    }
    window.addEventListener("keydown", k)
    return () => window.removeEventListener("keydown", k)
  }, [])

  const pick = useCallback((p: Profile) => {
    setProfile(p)
    setGate("none")
    setHeroKey((k) => k + 1) // hero animates in as the curtain parts
    setCurtain(true)
    setTimeout(() => setCurtain(false), 1500)
    try {
      sessionStorage.setItem(STORE_KEY, p)
    } catch {}
    window.scrollTo({ top: 0 })
  }, [])

  const goTo = useCallback((target: string) => {
    if (target.startsWith("#")) document.querySelector(target)?.scrollIntoView({ behavior: "smooth" })
    else if (target === "resume") setResume(true)
    else if (target === "trailer") setTrailer(true)
    else if (target === "session") setGate("intro")
    else if (target === "github") window.open(PERSON.github, "_blank")
    else {
      const p = PROJECTS.find((x) => x.id === target)
      if (p) setProject(p)
    }
  }, [])

  const originals = PROJECTS.filter((p) => p.kind === "original")
  const atWork = PROJECTS.filter((p) => p.kind === "client")
  const order: Record<Profile, string[]> = {
    client: ["picks", "work", "top10", "about", "hood", "skills", "reviews", "journey", "moments"],
    recruiter: ["picks", "about", "journey", "work", "top10", "reviews", "hood", "skills", "moments"],
    developer: ["picks", "work", "top10", "hood", "skills", "journey", "about", "moments", "reviews"],
  }
  const blocks: Record<string, React.ReactNode> = {
    picks: profile && <TopPicksRail profile={profile} onTarget={goTo} />,
    top10: <TopTenRail items={PROJECTS} onOpen={setProject} />,
    work: <ProjectRail id="work" kicker="~/work" title="Running in production" items={atWork} onOpen={setProject} />,
    about: <About />,
    journey: <Journey />,
    hood: <ExplodedStack />,
    skills: <Skills />,
    reviews: <Reviews />,
    moments: <Moments />,
  }
  const current: Profile = profile ?? "recruiter"

  return (
    <>
      <div className="grain" aria-hidden />
      <div className="scanlines" aria-hidden />
      {gate === "pending" && (
        <>
          <div className="boot-cover grid-bg fixed inset-0 z-[100] bg-ink" aria-hidden />
          <noscript>
            <style>{".boot-cover{display:none}"}</style>
          </noscript>
        </>
      )}
      {showIntro && <Intro onPick={pick} />}
      {curtain && <Curtain />}
      <Trace />

      <Nav profile={current} onSwitch={() => setShowIntro(true)} onResume={() => setResume(true)} onPalette={() => setPalette(true)} />

      <main key={heroKey} className="relative">
        <Hero onPlay={() => setTrailer(true)} onInfo={() => setResume(true)} onPalette={() => setPalette(true)} />
        <div className="relative z-10 -mt-[12vh] sm:-mt-[16vh]">
          <ProjectRail kicker="~/originals" title="Trending now" items={originals} onOpen={setProject} />
          {order[current].map((k) => (
            <div key={k}>{blocks[k]}</div>
          ))}
          <Contact />
        </div>
      </main>
      <Footer />

      <Palette open={palette} onClose={() => setPalette(false)} onRun={goTo} />
      <ProjectModal project={project} onClose={() => setProject(null)} onOpen={setProject} />
      <ResumeModal open={resume} onClose={() => setResume(false)} />
      <TrailerModal open={trailer} onClose={() => setTrailer(false)} />
    </>
  )
}
