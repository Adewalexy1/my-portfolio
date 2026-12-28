import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'

import { projects, site } from '../../data/site'
import { Lines, Parallax, Reveal } from '../components/motion'

export function About() {
  return (
    <article className="mx-auto max-w-[1400px] px-5 pt-28 sm:px-8 sm:pt-36">
      <p className="mb-4 text-[13px] uppercase tracking-[0.22em] text-accent">About me</p>
      <Lines
        as="h1"
        className="font-display max-w-5xl text-balance text-[clamp(42px,7vw,104px)]"
        lines={['Brands and websites', 'that make businesses', 'unforgettable.']}
      />

      <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-24">
        <Reveal>
          <Parallax src={site.portrait} alt="Moody portrait in a dark studio" className="aspect-[3/4] rounded-image" strength={6} />
          <p className="mt-3 text-[13px] text-faint">The dark, cinematic mood I like to work in. AI-generated image.</p>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[14px]">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer" className="link-draw inline-flex items-center gap-1 text-muted hover:text-fg">
                  {s.label}
                  <ArrowUpRight className="size-3.5" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <div>
          <Reveal className="text-pretty text-[21px] leading-relaxed sm:text-[26px]">
            <p>“{site.about}”</p>
          </Reveal>
          <Reveal delay={0.1} className="mt-8 flex flex-col gap-5 text-[17px] leading-relaxed text-muted">
            <p>
              I started with logos and brand identities, and now build the websites that carry them. Working with one person from the first sketch to launch means your brand and your site actually look like they belong together.
            </p>
            <p>
              I specialise in minimalist logo design, brand identity systems, and conversion-focused websites. When I am not designing, I am exploring new creative tools, experimenting with layout and colour systems, or sketching brand ideas.
            </p>
          </Reveal>

          <Reveal delay={0.15} className="mt-16">
            <h2 className="text-[13px] uppercase tracking-[0.22em] text-accent">What I work with</h2>
            <div className="mt-5 grid gap-8 sm:grid-cols-2">
              <div>
                <h3 className="text-[14px] text-muted">Design</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {site.skills.design.map((s) => (
                    <li key={s} className="rounded-full border border-line px-3 py-1.5 text-[13px] text-fg/85">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-[14px] text-muted">Web</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {site.skills.web.map((s) => (
                    <li key={s} className="rounded-full border border-line px-3 py-1.5 text-[13px] text-fg/85">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.2} className="mt-16 grid grid-cols-3 gap-6 border-t border-line pt-8">
            {[
              [String(projects.length), 'selected projects'],
              ['2', 'live client websites'],
              ['9', 'tools in my kit'],
            ].map(([value, label]) => (
              <div key={label}>
                <p className="font-display text-[52px] leading-none sm:text-[72px]">{value}</p>
                <p className="mt-2 text-[14px] text-muted">{label}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </div>

      <Reveal className="mt-24 flex flex-col gap-6 border-t border-line pt-12 sm:flex-row sm:items-end sm:justify-between">
        <h2 className="font-display max-w-2xl text-balance text-[36px] sm:text-[52px]">Let’s turn your vision into a standout brand.</h2>
        <Link to="/#contact" className="inline-flex shrink-0 items-center gap-2 rounded-[15px] bg-accent px-6 py-4 text-[15px] font-medium text-bg transition-colors hover:bg-[#efbe6b]">
          Start a project
          <ArrowUpRight className="size-4" />
        </Link>
      </Reveal>
    </article>
  )
}
