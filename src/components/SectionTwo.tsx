import { ChevronRight } from 'lucide-react'
import { Reveal } from './Reveal'

export function SectionTwo() {
  const aiPillars = [
    {
      index: '01',
      title: 'Prompting & Context Engineering',
      body: 'Provide precise system goals, high-quality examples, and clear constraints to get deterministic, accurate outputs from any model.',
    },
    {
      index: '02',
      title: 'RAG & Knowledge Grounding',
      body: 'Connect language models directly to your private documents, databases, and APIs so AI outputs stay strictly factual and up to date.',
    },
    {
      index: '03',
      title: 'Autonomous Multi-Agent Loops',
      body: 'Deploy intelligent agents that plan tasks, use tools, write code, and collaborate in loops to complete complex objectives autonomously.',
    },
  ]

  return (
    <section id="how-to-use" className="flex min-h-screen supports-[height:100svh]:min-h-[100svh] flex-col justify-between px-5 pt-24 pb-12 sm:px-8 sm:pt-28 md:px-12 md:pb-16">
      {/* Top row */}
      <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
        {/* Left badge */}
        <Reveal delay={120}>
          <div className="inline-block border-l-2 border-white bg-white/15 px-3 py-1.5 backdrop-blur-md">
            <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-white drop-shadow-sm">
              How To Use AI
            </span>
          </div>
        </Reveal>

        {/* Right copy */}
        <Reveal delay={220} className="max-w-sm sm:text-right">
          <p className="text-lg leading-relaxed text-white drop-shadow-md sm:text-xl">
            Modern AI systems don't just generate text — they analyze structured data, automate workflows, and act as cognitive force multipliers.
          </p>
        </Reveal>
      </div>

      {/* Bottom area */}
      <div className="flex flex-1 flex-col justify-end gap-12 pt-12 md:flex-row md:items-end md:justify-between md:gap-16 md:pt-0">
        {/* Left column */}
        <div className="max-w-xl">
          <Reveal delay={180}>
            <h2 className="text-5xl font-normal leading-[1.05] tracking-tight text-white drop-shadow-lg sm:text-6xl lg:text-7xl">
              Learn to leverage
              <br />
              intelligence.
            </h2>
          </Reveal>

          <Reveal delay={320}>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-white/80 drop-shadow-md sm:text-base">
              From prompt engineering and retrieval-augmented generation to autonomous multi-agent systems, JarvisAi guides you through turning raw ideas into intelligent, reliable software.
            </p>
          </Reveal>

          <Reveal delay={420}>
            <div className="mt-8 flex flex-wrap gap-3">
              {/* Primary pill CTA */}
              <button
                type="button"
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-xs font-medium text-black transition-all duration-300 hover:bg-white/85 sm:text-sm"
              >
                <span>Start Learning</span>
                <ChevronRight size={14} className="stroke-[2.5]" />
              </button>

              {/* Secondary CTA */}
              <button
                type="button"
                className="inline-flex items-center rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-xs font-medium text-white backdrop-blur-md transition-all duration-300 hover:bg-white/20 sm:text-sm"
              >
                Core AI Concepts
              </button>
            </div>
          </Reveal>
        </div>

        {/* Right — Frosted capability / methodology panel */}
        <div className="w-full max-w-md rounded-2xl border border-white/15 bg-white/10 px-5 backdrop-blur-md sm:px-6 shadow-2xl">
          {aiPillars.map((item, i) => (
            <Reveal
              key={item.index}
              delay={300 + i * 110}
              className={`group flex cursor-pointer gap-5 py-5 transition-colors ${
                i !== aiPillars.length - 1 ? 'border-b border-white/15' : ''
              }`}
            >
              <span className="pt-0.5 font-mono text-[11px] tracking-[0.15em] text-white/55">
                {item.index}
              </span>
              <div className="flex flex-1 flex-col">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-medium text-white sm:text-lg">
                    {item.title}
                  </h3>
                  <ChevronRight
                    size={16}
                    className="text-white/40 transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-white"
                  />
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-white/70">
                  {item.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
