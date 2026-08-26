import { Hexagon } from 'lucide-react'
import { Reveal } from './Reveal'

export function Navbar() {
  const navLinks = [
    { name: 'What Is AI', href: '#what-is-ai', badge: '6' },
    { name: 'Neural Nets', href: '#neural-nets' },
    { name: 'How To Use', href: '#how-to-use' },
    { name: 'Contact', href: '#contact' },
  ]

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full border-b border-white/15 bg-[#0a0a0a]/30 backdrop-blur-md">
      <nav className="mx-auto flex w-full items-center justify-between px-5 py-4 sm:px-8 md:px-12">
        {/* Brand Logo */}
        <Reveal delay={0} className="flex items-center">
          <a
            href="#"
            className="flex items-center gap-2.5 text-lg font-medium tracking-tight text-white transition-opacity hover:opacity-90 sm:text-xl"
          >
            <Hexagon size={24} strokeWidth={1.5} className="text-white" />
            <span className="font-sans font-semibold tracking-tight">JarvisAi</span>
          </a>
        </Reveal>

        {/* Desktop Navigation Links */}
        <div className="hidden items-center gap-8 md:flex lg:gap-10">
          {navLinks.map((link, index) => (
            <Reveal key={link.name} delay={100 + index * 100}>
              <a
                href={link.href}
                className="group relative flex items-start text-sm text-white/85 transition-colors duration-300 hover:text-white"
              >
                <span>{link.name}</span>
                {link.badge && (
                  <sup className="-top-1.5 ml-0.5 font-mono text-[10px] text-white/60">
                    {link.badge}
                  </sup>
                )}
              </a>
            </Reveal>
          ))}
        </div>

        {/* CTA Button */}
        <Reveal delay={500} className="flex items-center">
          <button
            type="button"
            className="rounded-md border border-white/20 bg-white/15 px-4 py-2 text-xs font-medium text-white backdrop-blur-md transition-all duration-300 hover:bg-white/25 sm:px-5 sm:text-sm"
          >
            Explore AI Guide
          </button>
        </Reveal>
      </nav>
    </header>
  )
}
