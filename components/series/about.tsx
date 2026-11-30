"use client"

import { PERSON } from "@/lib/series-data"
import { Reveal } from "./shared"

const STATS = [
  { k: "biggest_stage", v: "SIH '25", s: "Grand Finalist · Suryadut" },
  { k: "in_production", v: "20+", s: "Workflow modules at Alcove" },
  { k: "codebase", v: "50K+", s: "Lines on the enterprise platform" },
  { k: "dr_target", v: "15m", s: "Infra recovery window" },
  { k: "research", v: "7", s: "Papers led · IEEE, Springer" },
  { k: "certified", v: "AWS", s: "Solutions Architect · CISA · MCSE" },
]

export function About() {
  return (
    <section id="about" className="gutter scroll-mt-20 py-12 sm:py-16">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[minmax(0,360px)_1fr]">
        <Reveal>
          <div className="relative mx-auto w-full max-w-[360px]">
            <div className="absolute -inset-3 rounded-2xl border border-dashed border-signal/30" />
            <div className="relative aspect-[3/4] overflow-hidden rounded-xl ring-1 ring-white/10">
              <img src={PERSON.photo} alt={PERSON.full} className="h-full w-full object-cover" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <div className="font-mono text-[10px] text-ok">● online · kolkata</div>
                <div className="font-display text-4xl font-black uppercase leading-none text-bone">{PERSON.full}</div>
                <div className="mt-1 text-xs text-mist">{PERSON.role}</div>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="font-mono text-xs text-signal">~/about $ cat README.md</div>
          <h2 className="mt-3 font-serif text-4xl leading-tight text-bone sm:text-5xl">
            I build the systems <em className="text-signal">nobody notices</em> — until they break.
          </h2>
          <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-mist sm:text-base">
            <p>
              I&rsquo;m a <span className="text-bone">Digital Transformation & Systems Engineer at Alcove Realty</span>, where I went from intern to
              full-time in four months. I ship workflow modules on a 50,000+ line enterprise platform and rebuild infrastructure so it can come back from failure in fifteen minutes.
            </p>
            <p>
              The question that drives me: <span className="text-bone">why do teams keep solving the same operational problems by hand?</span> The
              answer is usually automation — Python, SQL, APIs and a little AI — measured by the work that quietly disappears.
            </p>
            <p>
              Along the way: a <span className="text-bone">Smart India Hackathon 2025 grand final</span>, papers in{" "}
              <span className="text-bone">IEEE and Springer</span>, a startup incubated at ₹40L, and a home lab running my own cloud. B.Tech CSE,
              Techno India College of Technology · CGPA 8.13.
            </p>
          </div>

          <ul className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {STATS.map((a) => (
              <li key={a.k} className="group rounded-lg border border-white/5 bg-ink-2 p-3 transition hover:border-signal/40">
                <div className="font-mono text-[10px] text-smoke group-hover:text-signal">{a.k}</div>
                <div className="mt-1 font-display text-4xl font-black leading-none text-bone">{a.v}</div>
                <div className="mt-1 text-xs text-mist">{a.s}</div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
