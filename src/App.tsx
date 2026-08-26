import { ScrollVideo } from './components/ScrollVideo'
import { Navbar } from './components/Navbar'
import { SectionOne } from './components/SectionOne'
import { SectionTwo } from './components/SectionTwo'

export function App() {
  return (
    <div className="relative min-h-screen bg-[#0a0a0a] text-white">
      {/* Scroll-scrubbed fixed video background */}
      <ScrollVideo />

      {/* Foreground Content */}
      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar />

        <main className="flex-1">
          {/* Section 1: Hero */}
          <SectionOne />

          {/* Spacer to provide scroll length for video scrubbing */}
          <div className="h-[80vh]" aria-hidden="true" />

          {/* Section 2: Capability */}
          <SectionTwo />

          {/* Copyright & Attribution Footer */}
          <footer className="border-t border-white/10 px-5 py-8 sm:px-8 md:px-12">
            <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
              <p className="font-mono text-xs text-white/50 tracking-wide">
                &copy; {new Date().getFullYear()} JarvisAi. All rights reserved.
              </p>
              <p className="font-mono text-xs text-white/60 tracking-wider uppercase">
                Founded &amp; Built by <span className="text-white font-medium">Mufaddal KT</span>
              </p>
            </div>
          </footer>
        </main>
      </div>
    </div>
  )
}

export default App
