import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Check } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'

import { projects, services, site } from '../../data/site'
import { Lines, Magnetic, Parallax, Reveal } from '../components/motion'
import { Scene3D } from '../components/Scene3D'
import { WorkCard } from '../components/WorkCard'
import { cx } from '../lib/cx'

const ease = [0.22, 1, 0.36, 1] as const

const groups = ['All work', 'Websites', 'Brand & graphic design'] as const

export function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_34%,rgba(224,168,74,0.16),transparent_46%),radial-gradient(circle_at_20%_80%,rgba(110,139,255,0.16),transparent_46%)]" />
          <Scene3D variant="orb" className="absolute inset-0 size-full" opacity={0.95} />
          <div className="grain absolute inset-0" />
          <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-b from-transparent to-bg" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1400px] px-5 pb-10 pt-28 sm:px-8 sm:pb-14">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease }}
            className="mb-4 flex items-center gap-3 text-[13px] uppercase tracking-[0.24em] text-muted"
          >
            <span className="inline-block h-px w-8 bg-accent" />
            Hello, my name is
          </motion.p>
          <h1 className="font-display text-[clamp(56px,15vw,214px)] leading-[0.9]">
            <span className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
              <motion.span
                className="block bg-gradient-to-b from-fg via-fg to-[#c8bca5] bg-clip-text text-transparent"
                initial={{ y: '110%' }}
                animate={{ y: 0 }}
                transition={{ duration: 1.1, delay: 0.25, ease }}
              >
                {site.displayName}
              </motion.span>
            </span>
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.7, ease }}
            className="mt-8 grid gap-8 border-t border-fg/12 pt-7 lg:grid-cols-[1.25fr_1fr] lg:items-end"
          >
            <div>
              <p className="font-display text-[28px] sm:text-[36px]">
                Brand &amp; Web <span className="text-accent">Designer</span>
              </p>
              <p className="mt-4 max-w-lg text-pretty text-[17px] leading-relaxed text-muted sm:text-[19px]">{site.intro}</p>
              <ul className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13.5px] text-muted">
                <li className="flex items-center gap-2">
                  <span className="round size-1.5 rounded-full bg-accent" /> Brand identity
                </li>
                <li className="flex items-center gap-2">
                  <span className="round size-1.5 rounded-full bg-accent" /> Custom websites
                </li>
                <li className="flex items-center gap-2">
                  <span className="round size-1.5 rounded-full bg-accent" /> Remote, worldwide
                </li>
              </ul>
            </div>
            <div className="flex flex-wrap items-center gap-3 lg:justify-end lg:pb-1">
              <Magnetic>
                <a href="#work" className="inline-flex h-13 items-center gap-2 rounded-[15px] bg-accent px-6 py-4 text-[15px] font-medium text-bg transition-colors hover:bg-[#efbe6b]">
                  See my work
                  <ArrowUpRight className="size-4" />
                </a>
              </Magnetic>
              <Magnetic>
                <a href={`mailto:${site.email}?subject=Quote%20request`} className="inline-flex h-13 items-center gap-2 rounded-[15px] border border-fg/25 px-6 py-4 text-[15px] font-medium text-fg transition-colors hover:border-fg hover:bg-fg hover:text-bg">
                  Get a quote
                </a>
              </Magnetic>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Marquee */}
      <div className="overflow-hidden border-y border-line py-5" aria-hidden>
        <ul className="font-display flex w-max animate-marquee items-center gap-10 whitespace-nowrap text-[26px] text-fg/70 sm:text-[34px]">
          {[...site.marquee, ...site.marquee].map((item, i) => (
            <li key={i} className="flex items-center gap-10">
              {item}
              <span className="round size-2 rounded-full bg-accent" />
            </li>
          ))}
        </ul>
      </div>

      {/* Work */}
      <section id="work" className="mx-auto max-w-[1400px] scroll-mt-20 px-5 pt-24 sm:px-8 sm:pt-32">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-3 text-[13px] uppercase tracking-[0.22em] text-accent">Selected work</p>
            <Lines as="h2" className="font-display text-[44px] sm:text-[64px]" lines={['Websites and brands']} />
          </div>
          <Reveal className="max-w-xs text-[14.5px] leading-relaxed text-muted sm:text-right">
            Websites built for real businesses, and brand identities from logo to packaging.
          </Reveal>
        </div>
        <WorkGrid />
      </section>

      {/* About teaser */}
      <section className="mx-auto max-w-[1400px] px-5 pt-32 sm:px-8 sm:pt-44">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <Reveal>
            <Parallax src={site.portrait} alt="Moody portrait in a dark studio" className="aspect-[3/4] max-w-[460px] rounded-image" strength={6} />
            <p className="mt-3 max-w-[460px] text-[13px] text-faint">The dark, cinematic mood I like to work in. AI-generated image.</p>
          </Reveal>
          <div className="flex flex-col justify-center">
            <Lines
              as="h2"
              className="font-display text-balance text-[40px] sm:text-[54px] lg:text-[62px]"
              lines={['One designer for the', 'logo and the website.']}
            />
            <Reveal delay={0.2} className="mt-8 max-w-xl text-pretty text-[17px] leading-relaxed text-muted">
              <p>{site.about}</p>
              <p className="mt-4">
                I started with logos and brand identities, and now build the websites that carry them. Working with one person from the first sketch to launch means your brand and your site actually look like they belong together.
              </p>
            </Reveal>
            <Reveal delay={0.3} className="mt-8">
              <Link to="/about" className="link-draw inline-flex items-center gap-1.5 text-[15px] font-medium text-accent">
                More about me
                <ArrowUpRight className="size-4" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-[1400px] px-5 pt-32 sm:px-8 sm:pt-44">
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <div>
            <p className="mb-3 text-[13px] uppercase tracking-[0.22em] text-accent">Services</p>
            <Lines as="h2" className="font-display text-[40px] sm:text-[56px]" lines={['What I can', 'build for you']} />
            <Reveal delay={0.1} className="mt-5 max-w-xs text-[15px] leading-relaxed text-muted">
              Every project is custom. Tell me what you need and I will send a quote based on the scope, with no template pricing.
            </Reveal>
            <div className="mt-7 flex flex-wrap gap-2">
              {site.siteIncludes.map((item) => (
                <span key={item} className="rounded-full border border-line px-3 py-1.5 text-[12.5px] text-muted">
                  {item}
                </span>
              ))}
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {services.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.06}>
                <article className="flex h-full flex-col rounded-card border border-line bg-surface p-7 transition-colors duration-500 hover:border-accent/50">
                  <div className="flex items-baseline justify-between">
                    <span className="text-[13px] tabular-nums text-faint">0{i + 1}</span>
                    <ArrowUpRight className="size-4 text-accent" />
                  </div>
                  <h3 className="font-display mt-6 text-[30px] sm:text-[34px]">{s.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted">{s.body}</p>
                  <ul className="mt-6 flex flex-col gap-2.5 border-t border-line pt-5 text-[14px] text-fg/85">
                    {s.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check className="mt-0.5 size-4 shrink-0 text-accent" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={`mailto:${site.email}?subject=${encodeURIComponent(`Quote request: ${s.title}`)}`}
                    className="mt-auto pt-7"
                  >
                    <span className="link-draw inline-flex items-center gap-1.5 text-[14px] font-medium text-accent">
                      Request a quote
                      <ArrowUpRight className="size-3.5" />
                    </span>
                  </a>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

function WorkGrid() {
  const [group, setGroup] = useState<(typeof groups)[number]>('All work')
  const shown = group === 'All work' ? projects : projects.filter((p) => p.group === group)

  return (
    <>
      <div className="mt-10 flex flex-wrap gap-2">
        {groups.map((g) => (
          <button
            key={g}
            type="button"
            onClick={() => setGroup(g)}
            className={cx(
              'rounded-full border px-4 py-2 text-[13.5px] transition-colors',
              group === g ? 'border-accent bg-accent text-bg' : 'border-line text-muted hover:border-line-strong hover:text-fg',
            )}
          >
            {g}
          </button>
        ))}
      </div>
      <motion.div layout className="mt-10 grid gap-x-6 gap-y-14 md:grid-cols-2 lg:gap-x-8 lg:gap-y-20">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((p, i) => (
            <WorkCard key={p.slug} project={p} index={i} />
          ))}
        </AnimatePresence>
      </motion.div>
    </>
  )
}
