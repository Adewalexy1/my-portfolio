import { motion, useMotionValue, useSpring } from 'motion/react'
import { useRef, useState } from 'react'
import { Link } from 'react-router'

import type { Project } from '../../data/site'
import { cx } from '../lib/cx'
import { CoverArt } from './CoverArt'

export function WorkCard({ project, index = 0 }: { project: Project; index?: number }) {
  const ref = useRef<HTMLAnchorElement>(null)
  const [hover, setHover] = useState(false)
  const x = useSpring(useMotionValue(0), { stiffness: 300, damping: 30 })
  const y = useSpring(useMotionValue(0), { stiffness: 300, damping: 30 })
  const rotateX = useSpring(useMotionValue(0), { stiffness: 180, damping: 18 })
  const rotateY = useSpring(useMotionValue(0), { stiffness: 180, damping: 18 })

  const large = project.size === 'large'

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.9, delay: (index % 2) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className={cx(large ? 'md:col-span-2' : 'md:col-span-1')}
    >
      <Link
        ref={ref}
        to={`/work/${project.slug}`}
        className="group relative block [perspective:1100px]"
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => {
          setHover(false)
          rotateX.set(0)
          rotateY.set(0)
          x.set(0)
          y.set(0)
        }}
        onMouseMove={(e) => {
          const rect = ref.current?.getBoundingClientRect()
          if (!rect) return
          const px = e.clientX - rect.left
          const py = e.clientY - rect.top
          x.set(px)
          y.set(py)
          rotateY.set((px / rect.width - 0.5) * 10)
          rotateX.set(-(py / rect.height - 0.5) * 10)
        }}
      >
        <motion.div
          style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
          className={cx('relative overflow-hidden rounded-image border border-line bg-surface', large ? 'aspect-[16/10]' : 'aspect-[4/4.4]')}
        >
          <div className="absolute inset-0 transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]">
            <CoverArt slug={project.slug} image={project.coverImage} alt={project.title} />
          </div>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-70" />
          <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-black/40 px-3 py-1 text-[12px] text-white/85 backdrop-blur-sm">
            {project.tag}
          </span>
          <motion.span
            aria-hidden
            style={{ x, y }}
            className={cx(
              'pointer-events-none absolute left-0 top-0 hidden -translate-x-1/2 -translate-y-1/2 items-center rounded-[14px] bg-accent px-4 py-2.5 text-[13px] font-medium text-bg transition-[opacity,scale] duration-300 md:flex',
              hover ? 'scale-100 opacity-100' : 'scale-75 opacity-0',
            )}
          >
            View case study
          </motion.span>
        </motion.div>
        <div className="mt-4 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
          <h3 className="font-display text-[26px] sm:text-[30px]">{project.title}</h3>
          <p className="shrink-0 text-[13.5px] text-muted">{project.kind}</p>
        </div>
      </Link>
    </motion.div>
  )
}
