import { motion } from 'motion/react'
import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router'

import { bySlug, projects } from '../../data/site'
import { CoverArt } from '../components/CoverArt'
import { Lines, Reveal } from '../components/motion'

const ease = [0.22, 1, 0.36, 1] as const

export function Work() {
  const { slug } = useParams()
  const project = slug ? bySlug(slug) : undefined
  if (!project) return <Navigate to="/" replace />
  const index = projects.findIndex((p) => p.slug === project.slug)
  const next = projects[(index + 1) % projects.length]

  return (
    <article className="mx-auto max-w-[1400px] px-5 pt-28 sm:px-8 sm:pt-36">
      <Link to="/#work" className="inline-flex h-9 items-center gap-1.5 text-[14px] text-muted transition-colors hover:text-fg">
        <ArrowLeft className="size-4" />
        All work
      </Link>

      <div className="mt-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div>
          <p className="mb-4 text-[13px] uppercase tracking-[0.22em] text-accent">{project.kind}</p>
          <Lines as="h1" className="font-display text-[clamp(48px,8.5vw,132px)]" lines={[project.title]} />
        </div>
        <Reveal delay={0.2} className="max-w-md text-pretty text-[17px] leading-relaxed text-muted lg:pb-3">
          {project.summary}
        </Reveal>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.1, delay: 0.2, ease }}
        className="mt-12 aspect-[16/10] overflow-hidden rounded-[32px] border border-line sm:aspect-[16/8]"
      >
        <CoverArt slug={project.slug} image={project.coverImage} alt={project.title} />
      </motion.div>

      <div className="mt-16 grid gap-12 lg:grid-cols-[320px_1fr] lg:gap-24">
        <Reveal>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-8 text-[14px] lg:grid-cols-1">
            {[
              ['Type', project.kind],
              ['Group', project.group],
              ['Status', project.tag],
              ['Built with', project.tools.join(', ')],
            ].map(([label, value]) => (
              <div key={label} className="border-t border-line pt-3">
                <dt className="text-muted">{label}</dt>
                <dd className="mt-1 text-fg">{value}</dd>
              </div>
            ))}
            {project.link && (
              <div className="border-t border-line pt-3">
                <a href={project.link} target="_blank" rel="noreferrer" className="link-draw inline-flex items-center gap-1 font-medium text-accent">
                  {project.linkLabel ?? 'Visit the site'}
                  <ArrowUpRight className="size-4" />
                </a>
              </div>
            )}
          </dl>
        </Reveal>

        <div className="max-w-2xl">
          {(
            [
              ['The brief', project.brief],
              ['The approach', project.approach],
              ['The result', project.result],
            ] as const
          ).map(([label, text], i) => (
            <Reveal key={label} delay={i * 0.06} className={i === 0 ? '' : 'mt-10 border-t border-line pt-8'}>
              <h2 className="text-[13px] uppercase tracking-[0.22em] text-accent">{label}</h2>
              <p className={`mt-4 text-pretty leading-relaxed ${i === 0 ? 'font-display text-[26px] leading-[1.25] text-fg sm:text-[34px]' : 'text-[17px] text-muted'}`}>{text}</p>
            </Reveal>
          ))}
        </div>
      </div>

      {project.gallery && (
        <div className="mt-20 flex flex-col items-center gap-6">
          {project.gallery.map((src, i) => (
            <Reveal key={src} className="w-full max-w-3xl">
              <img src={src} alt={`${project.title} design ${i + 1}`} loading="lazy" className="w-full rounded-[24px] border border-line" />
            </Reveal>
          ))}
        </div>
      )}

      {/* Design system and key features */}
      <div className="mt-20 grid gap-12 border-t border-line pt-14 lg:grid-cols-2 lg:gap-24">
        <Reveal>
          <h2 className="text-[13px] uppercase tracking-[0.22em] text-accent">Design system</h2>
          <div className="mt-6 flex flex-wrap gap-4">
            {project.palette.map((c) => (
              <div key={c.name} className="w-[128px]">
                <div className="round h-20 w-full rounded-[18px] border border-white/10" style={{ background: c.hex }} />
                <p className="mt-2.5 text-[14px]">{c.name}</p>
                <p className="text-[12.5px] uppercase tabular-nums text-faint">{c.hex}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-2">
            {project.tools.map((t) => (
              <span key={t} className="rounded-full border border-line px-3 py-1.5 text-[12.5px] text-muted">
                {t}
              </span>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="text-[13px] uppercase tracking-[0.22em] text-accent">Key features</h2>
          <ul className="mt-6 flex flex-col gap-3.5">
            {project.features.map((f) => (
              <li key={f} className="flex items-start gap-3 border-b border-line pb-3.5 text-[15.5px] text-fg/90">
                <Check className="mt-0.5 size-4 shrink-0 text-accent" />
                {f}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <Link to={`/work/${next.slug}`} className="group mt-32 block border-t border-line pt-10">
        <p className="text-[14px] text-muted">Next project</p>
        <div className="mt-3 flex items-end justify-between gap-6">
          <h2 className="font-display text-[clamp(40px,7.5vw,112px)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-3">{next.title}</h2>
          <span className="image-frame hidden aspect-[16/10] w-[260px] shrink-0 rounded-[20px] border border-line sm:block">
            <CoverArt slug={next.slug} image={next.coverImage} alt={next.title} />
          </span>
        </div>
      </Link>
    </article>
  )
}
