import { ArrowDownToLine, ArrowUpRight } from 'lucide-react'

import { site } from '../../data/site'
import { Lines, Magnetic, Reveal } from './motion'
import { useLocalTime } from './Nav'
import { Scene3D } from './Scene3D'

export function Footer() {
  const time = useLocalTime()
  const pdf = site.socials.find((s) => s.label === 'Portfolio PDF')
  const socials = site.socials.filter((s) => s.label !== 'Portfolio PDF')

  return (
    <footer id="contact" className="relative mt-32 scroll-mt-16 overflow-hidden border-t border-line sm:mt-44">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute right-[-10%] top-1/2 h-[560px] w-[560px] -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(224,168,74,0.16),transparent)] blur-2xl" />
        <Scene3D variant="knot" className="absolute right-0 top-0 h-full w-full opacity-70 sm:w-[60%]" opacity={0.85} />
      </div>

      <div className="relative mx-auto max-w-[1400px] px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid gap-14 lg:grid-cols-[1.2fr_1fr] lg:gap-24">
          <div>
            <p className="text-[13px] uppercase tracking-[0.22em] text-accent">Have a project in mind?</p>
            <Lines
              as="h2"
              className="font-display mt-5 text-[clamp(48px,8vw,120px)]"
              lines={['Let’s work', <>together<span className="text-accent">.</span></>]}
            />
            <Reveal delay={0.2} className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Magnetic>
                <a href={`mailto:${site.email}`} className="inline-flex h-14 items-center gap-2 rounded-[16px] bg-accent px-7 text-[16px] font-medium text-bg transition-colors hover:bg-[#efbe6b]">
                  {site.email}
                  <ArrowUpRight className="size-4" />
                </a>
              </Magnetic>
              <p className="flex items-center gap-2 text-[14px] text-muted">
                <span className="round size-2 animate-pulse rounded-full bg-[#58d68d]" />
                {site.available ? 'Open for new projects' : 'Fully booked at the moment'}
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.15} className="lg:pt-9">
            <p className="max-w-sm text-pretty text-[17px] leading-relaxed text-muted">
              Tell me about your business and what you need. I will reply by email with the next steps and a quote based on the scope.
            </p>
            {pdf && (
              <a href={pdf.href} className="mt-6 inline-flex items-center gap-2 text-[15px] font-medium text-fg">
                <ArrowDownToLine className="size-4 text-accent" />
                <span className="link-draw">Download portfolio PDF</span>
              </a>
            )}
          </Reveal>
        </div>

        <div className="mt-24 grid gap-8 border-t border-line pt-8 text-[14px] sm:grid-cols-3">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer" className="link-draw inline-flex items-center gap-1 text-muted transition-colors hover:text-fg">
                  {s.label}
                  <ArrowUpRight className="size-3.5" />
                </a>
              </li>
            ))}
          </ul>
          <p className="text-faint sm:text-center">
            {site.location} · {time}
          </p>
          <p className="text-faint sm:text-right">
            © {new Date().getFullYear()} {site.name} — Brand & web design
          </p>
        </div>
      </div>
    </footer>
  )
}
