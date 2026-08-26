import { ChevronRight } from 'lucide-react'
import { Reveal } from './Reveal'

const PORTRAIT_URL =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260728_050334_5b076e26-0ce7-4898-b432-d764190e448f.png&w=1280&q=85'

export function SectionOne() {
  const topics = [
    '/ WHAT IS ARTIFICIAL INTELLIGENCE',
    '/ MACHINE LEARNING & NEURAL NETS',
    '/ HOW TO HARNESS & APPLY AI',
  ]

  return (
    <section id="what-is-ai" className="flex min-h-screen supports-[height:100svh]:min-h-[100svh] flex-col justify-between px-5 pt-24 pb-12 sm:px-8 sm:pt-28 md:px-12 md:pb-16">
      {/* Top row */}
      <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
        {/* Left — topics list */}
        <div className="flex flex-col gap-2">
          {topics.map((topic, index) => (
            <Reveal key={topic} delay={150 + index * 120}>
              <div className="font-mono text-xs uppercase tracking-[0.15em] text-white/90 drop-shadow-md">
                {topic}
              </div>
            </Reveal>
          ))}
        </div>

        {/* Right — intro */}
        <Reveal delay={300} className="max-w-xs sm:text-right">
          <p className="text-lg leading-relaxed text-white drop-shadow-md sm:text-xl">
            Artificial Intelligence empowers machines to process information, recognize patterns, and make intelligent decisions at scale.
          </p>
        </Reveal>
      </div>

      {/* Bottom row */}
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        {/* Left column: Badge & H1 */}
        <div className="flex flex-col items-start">
          <Reveal delay={150}>
            <div className="mb-5 inline-block border-l-2 border-white bg-white/15 px-3 py-1.5 backdrop-blur-md">
              <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-white drop-shadow-sm">
                The Modern Guide To Artificial Intelligence
              </span>
            </div>
          </Reveal>

          <Reveal delay={280}>
            <h1 className="text-5xl font-normal leading-[1.05] tracking-tight text-white drop-shadow-lg sm:text-6xl lg:text-7xl">
              What Is AI.
              <br />
              How It Works.
            </h1>
          </Reveal>
        </div>

        {/* Right — glass contact card */}
        <Reveal delay={420}>
          <div className="flex items-center gap-4 rounded-xl border border-white/15 bg-white/15 p-3 backdrop-blur-md shadow-2xl transition-transform duration-300 hover:scale-[1.02]">
            <img
              src={PORTRAIT_URL}
              alt="Mufaddal KT, Founder & CEO of JarvisAi"
              className="h-24 w-20 rounded-lg object-cover"
              loading="lazy"
            />
            <div className="flex flex-col gap-1.5 pr-2">
              <div className="text-sm font-medium text-white drop-shadow-sm">
                Talk with Mufaddal KT
              </div>
              <div className="font-mono text-[10px] uppercase tracking-[0.15em] text-white/60">
                Founder & CEO of JarvisAi
              </div>
              <button
                type="button"
                className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-white px-4 py-2 text-xs font-medium text-black transition-all duration-300 hover:bg-white/85"
              >
                <span>Ask AI Question</span>
                <ChevronRight size={14} className="stroke-[2.5]" />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
