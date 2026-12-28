// Code-drawn project covers. Each project gets its own small brand artwork,
// so the grid looks like real design work without stock photos.

import { useState } from 'react'
import type { ReactNode } from 'react'

const display = { fontFamily: 'var(--font-display)' }
const serif = { fontFamily: 'var(--font-serif)' }
const sans = { fontFamily: 'var(--font-sans)' }

function Art({ label, children }: { label: string; children: ReactNode }) {
  return (
    <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" className="size-full" role="img" aria-label={label}>
      {children}
    </svg>
  )
}

const covers: Record<string, () => ReactNode> = {
  'az-mojies': () => (
    <Art label="A. Z. & Mojies Venture website artwork">
      <rect width="800" height="600" fill="#12213f" />
      <circle cx="640" cy="110" r="250" fill="#182b4d" />
      <circle cx="640" cy="110" r="250" fill="none" stroke="#e2bd6b" strokeOpacity="0.25" />
      <circle cx="150" cy="196" r="78" fill="none" stroke="#e2bd6b" strokeWidth="3" />
      <text x="150" y="226" textAnchor="middle" fontSize="80" fontWeight="700" fill="#e8c574" style={display}>
        AZ
      </text>
      <g transform="translate(330 120)">
        <rect width="180" height="216" rx="18" fill="#e9dcc2" />
        <rect x="18" y="18" width="144" height="100" rx="12" fill="#12213f" />
        <circle cx="90" cy="68" r="28" fill="none" stroke="#e2bd6b" strokeWidth="5" />
        <rect x="18" y="136" width="96" height="10" rx="5" fill="#12213f" fillOpacity="0.85" />
        <rect x="18" y="158" width="64" height="10" rx="5" fill="#12213f" fillOpacity="0.45" />
        <rect x="18" y="184" width="70" height="22" rx="11" fill="#c9a24a" />
      </g>
      <g transform="translate(540 214)">
        <rect width="180" height="216" rx="18" fill="#1b3155" stroke="#e2bd6b" strokeOpacity="0.4" />
        <rect x="18" y="18" width="144" height="100" rx="12" fill="#e2bd6b" fillOpacity="0.9" />
        <path d="M50 84 L88 50 L126 84 Z" fill="#12213f" />
        <rect x="18" y="136" width="96" height="10" rx="5" fill="#f3ead7" fillOpacity="0.9" />
        <rect x="18" y="158" width="64" height="10" rx="5" fill="#f3ead7" fillOpacity="0.45" />
        <rect x="18" y="184" width="70" height="22" rx="11" fill="#e9dcc2" fillOpacity="0.9" />
      </g>
      <g transform="translate(60 390)">
        <rect width="330" height="130" rx="20" fill="#0d1830" stroke="#e2bd6b" strokeOpacity="0.3" />
        <circle cx="46" cy="46" r="18" fill="#c9a24a" />
        <rect x="80" y="34" width="150" height="12" rx="6" fill="#f3ead7" fillOpacity="0.9" />
        <rect x="80" y="58" width="100" height="10" rx="5" fill="#f3ead7" fillOpacity="0.45" />
        <rect x="28" y="92" width="86" height="10" rx="5" fill="#e2bd6b" />
        <rect x="126" y="92" width="86" height="10" rx="5" fill="#e9dcc2" fillOpacity="0.5" />
        <rect x="224" y="92" width="78" height="10" rx="5" fill="#e9dcc2" fillOpacity="0.5" />
      </g>
      <text x="60" y="562" fontSize="15" letterSpacing="5" fill="#e2bd6b" style={sans}>
        TRADING · IMPORT & EXPORT · ADVISORY
      </text>
    </Art>
  ),

  'omoniyi-aj': () => (
    <Art label="Omoniyi AJ & Associate website artwork">
      <rect width="800" height="600" fill="#123d2b" />
      <rect x="28" y="28" width="744" height="544" rx="18" fill="none" stroke="#c8a55a" strokeOpacity="0.45" />
      <circle cx="662" cy="128" r="120" fill="#1a523a" />
      <path d="M470 330 L570 240 L670 330 L670 436 L470 436 Z" fill="none" stroke="#c8a55a" strokeWidth="4" />
      <path d="M540 436 L540 366 L600 366 L600 436" fill="none" stroke="#c8a55a" strokeWidth="4" />
      <rect x="500" y="352" width="28" height="28" fill="#c8a55a" fillOpacity="0.8" />
      <rect x="614" y="352" width="28" height="28" fill="#c8a55a" fillOpacity="0.8" />
      <text x="70" y="176" fontSize="64" fill="#f1ead9" style={serif}>
        Homes with
      </text>
      <text x="70" y="250" fontSize="64" fill="#c8a55a" style={serif}>
        pedigree.
      </text>
      <rect x="70" y="290" width="250" height="10" rx="5" fill="#f1ead9" fillOpacity="0.5" />
      <rect x="70" y="314" width="190" height="10" rx="5" fill="#f1ead9" fillOpacity="0.3" />
      <rect x="70" y="360" width="120" height="40" rx="20" fill="#c8a55a" />
      <text x="130" y="386" textAnchor="middle" fontSize="15" fontWeight="600" fill="#123d2b" style={sans}>
        VIEW HOMES
      </text>
      <g transform="translate(70 448)">
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${i * 150} 0)`}>
            <rect width="128" height="86" rx="12" fill="#1a523a" />
            <path d="M26 62 L64 30 L102 62 Z" fill="#c8a55a" fillOpacity="0.85" />
            <rect x="16" y="70" width="64" height="7" rx="3.5" fill="#f1ead9" fillOpacity="0.7" />
          </g>
        ))}
      </g>
      <text x="530" y="556" fontSize="14" letterSpacing="5" fill="#c8a55a" style={sans}>
        SALES · RENTALS · AGENTS
      </text>
    </Art>
  ),

  beanbox: () => (
    <Art label="BeanBox Café brand artwork">
      <rect width="800" height="600" fill="#f1e2cf" />
      <circle cx="400" cy="268" r="218" fill="#e9d4bd" />
      <circle cx="400" cy="268" r="218" fill="none" stroke="#b98a5e" strokeDasharray="2 10" strokeLinecap="round" />
      <path d="M300 300 C286 250 330 248 316 206" fill="none" stroke="#c4714f" strokeWidth="7" strokeLinecap="round" />
      <path d="M352 296 C338 246 382 244 368 200" fill="none" stroke="#c4714f" strokeWidth="7" strokeLinecap="round" />
      <path d="M404 300 C390 250 434 248 420 206" fill="none" stroke="#c4714f" strokeWidth="7" strokeLinecap="round" />
      <path d="M262 318 H482 L458 438 H286 Z" fill="#3b2418" />
      <path d="M482 344 H512 C540 344 540 400 512 400 H470" fill="none" stroke="#3b2418" strokeWidth="14" strokeLinecap="round" />
      <rect x="248" y="300" width="248" height="30" rx="12" fill="#c4714f" />
      <circle cx="372" cy="378" r="30" fill="none" stroke="#f1e2cf" strokeWidth="4" />
      <path d="M352 378 C360 362 384 362 392 378" fill="none" stroke="#f1e2cf" strokeWidth="4" strokeLinecap="round" />
      <text x="400" y="532" textAnchor="middle" fontSize="60" fill="#3b2418" style={serif}>
        BeanBox
      </text>
      <text x="400" y="566" textAnchor="middle" fontSize="14" letterSpacing="8" fill="#c4714f" style={sans}>
        CAFÉ · HANDMADE DAILY
      </text>
    </Art>
  ),

  fitzone: () => (
    <Art label="FitZone brand artwork">
      <rect width="800" height="600" fill="#0c1226" />
      <path d="M-40 470 L620 -40 H840 L180 640 H-40 Z" fill="#1846ff" />
      <path d="M120 640 L840 110 V360 L430 640 Z" fill="#2fe08a" />
      <path d="M-40 300 L380 -40 H560 L-40 470 Z" fill="#0c1226" />
      <path d="M470 610 L840 320 V450 L620 610 Z" fill="#0c1226" />
      <g transform="skewX(-10)">
        <text x="392" y="350" textAnchor="middle" fontSize="230" fontWeight="800" fill="#f4f7ff" style={display}>
          FZ
        </text>
      </g>
      <path d="M292 404 H536" stroke="#f4f7ff" strokeWidth="6" />
      <text x="414" y="454" textAnchor="middle" fontSize="20" letterSpacing="14" fill="#f4f7ff" style={sans}>
        FITZONE
      </text>
      <text x="58" y="70" fontSize="14" letterSpacing="6" fill="#f4f7ff" fillOpacity="0.7" style={sans}>
        TRAIN · MOVE · REPEAT
      </text>
    </Art>
  ),

  'axis-performance': () => (
    <Art label="Axis Performance brand artwork">
      <rect width="800" height="600" fill="#0d0d0d" />
      <rect x="0" y="400" width="800" height="200" fill="#f2f2ef" />
      <g transform="translate(150 300) rotate(-32)">
        <rect x="-34" y="-150" width="104" height="300" rx="10" fill="#f2f2ef" />
        <rect x="70" y="-90" width="104" height="180" rx="10" fill="#f2f2ef" />
      </g>
      <text x="60" y="474" fontSize="38" fontWeight="700" letterSpacing="10" fill="#0d0d0d" style={display}>
        AXIS
      </text>
      <text x="60" y="506" fontSize="13" letterSpacing="6" fill="#0d0d0d" fillOpacity="0.55" style={sans}>
        PERFORMANCE
      </text>
      <g transform="translate(470 60)">
        <rect width="280" height="280" rx="18" fill="#1a1a1a" />
        {[0, 1, 2, 3].map((i) => (
          <g key={i} transform={`translate(0 ${44 + i * 54})`}>
            <path d="M44 0 L76 -20 L76 20 Z" fill="#f2f2ef" fillOpacity={1 - i * 0.18} />
            <rect x="100" y="-6" width={130 - i * 20} height="12" rx="6" fill="#f2f2ef" fillOpacity={0.5 - i * 0.1} />
          </g>
        ))}
      </g>
      <g transform="translate(344 490)">
        {[0, 1, 2].map((i) => (
          <rect key={i} x={i * 22} y={0} width="14" height="34" rx="4" fill="#0d0d0d" fillOpacity={0.9 - i * 0.25} />
        ))}
      </g>
    </Art>
  ),

  aura: () => (
    <Art label="Aura packaging artwork">
      <rect width="800" height="600" fill="#f3d9d8" />
      <circle cx="190" cy="130" r="150" fill="#f9e9e6" />
      <circle cx="650" cy="480" r="190" fill="#e7bfc3" />
      <ellipse cx="420" cy="498" rx="150" ry="22" fill="#7a3b44" fillOpacity="0.15" />
      <g transform="translate(330 190)">
        <rect x="34" y="0" width="112" height="58" rx="14" fill="#7a3b44" />
        <rect x="18" y="52" width="144" height="36" rx="12" fill="#d79aa3" />
        <rect x="0" y="82" width="180" height="222" rx="34" fill="#fbf3ec" />
        <rect x="0" y="82" width="180" height="222" rx="34" fill="none" stroke="#d79aa3" strokeWidth="3" />
        <text x="90" y="208" textAnchor="middle" fontSize="50" fill="#7a3b44" style={serif}>
          Aura
        </text>
        <text x="90" y="240" textAnchor="middle" fontSize="11" letterSpacing="5" fill="#7a3b44" fillOpacity="0.7" style={sans}>
          SOFT CARE
        </text>
        <circle cx="90" cy="274" r="12" fill="none" stroke="#d79aa3" strokeWidth="2.5" />
      </g>
      <text x="60" y="88" fontSize="14" letterSpacing="7" fill="#7a3b44" style={sans}>
        BEAUTY, SOFTLY
      </text>
    </Art>
  ),

  'nordic-film-festival': () => (
    <Art label="Nordic Film Festival poster artwork">
      <rect width="800" height="600" fill="#1b2a3f" />
      {[
        [90, 80, 2], [170, 140, 1.5], [250, 70, 1.5], [520, 90, 2], [640, 60, 1.5], [700, 160, 2],
        [110, 230, 1.2], [600, 230, 1.5], [450, 60, 1.2],
      ].map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill="#e8dcc0" fillOpacity="0.8" />
      ))}
      <circle cx="590" cy="150" r="58" fill="#e8dcc0" />
      <circle cx="570" cy="138" r="58" fill="#1b2a3f" />
      <polygon points="0,430 130,290 250,400 360,260 500,420 620,300 800,440 800,600 0,600" fill="#233650" />
      <polygon points="0,480 160,360 300,470 440,340 600,480 720,390 800,450 800,600 0,600" fill="#2e4665" />
      <polygon points="0,540 180,450 360,540 560,440 800,530 800,600 0,600" fill="#3c587c" />
      <g transform="translate(392 474)">
        <path d="M0 18 L96 18 L84 34 L12 34 Z" fill="#0f1a29" />
        <rect x="42" y="-8" width="3" height="28" fill="#0f1a29" />
        <path d="M45 -8 L76 12 L45 16 Z" fill="#e8dcc0" />
      </g>
      <rect x="26" y="26" width="748" height="548" rx="6" fill="none" stroke="#e8dcc0" strokeOpacity="0.4" />
      <text x="60" y="556" fontSize="30" letterSpacing="10" fill="#f1ead9" style={serif}>
        NORDIC FILM FESTIVAL
      </text>
    </Art>
  ),

  verdant: () => (
    <Art label="Verdant skincare artwork">
      <rect width="800" height="600" fill="#efeadf" />
      <circle cx="610" cy="160" r="150" fill="#e3e6d8" />
      <circle cx="150" cy="470" r="110" fill="#c4714f" fillOpacity="0.9" />
      <ellipse cx="380" cy="486" rx="150" ry="20" fill="#2f4a37" fillOpacity="0.12" />
      <g transform="translate(300 150)">
        <path d="M42 0 H118 V46 H42 Z" fill="#2f4a37" />
        <path d="M12 46 H148 C160 46 168 56 166 70 L154 300 C152 320 136 334 116 334 H44 C24 334 8 320 6 300 L-6 70 C-8 56 0 46 12 46 Z" fill="#f6f1e6" />
        <path d="M12 46 H148 C160 46 168 56 166 70 L164 92 H-4 L-6 70 C-8 56 0 46 12 46 Z" fill="#8ba888" />
        <path d="M80 116 C112 128 120 168 86 190 C54 174 52 134 80 116 Z" fill="#8ba888" />
        <path d="M80 118 L82 196" stroke="#2f4a37" strokeWidth="3" strokeLinecap="round" />
        <text x="80" y="246" textAnchor="middle" fontSize="38" fill="#2f4a37" style={serif}>
          Verdant
        </text>
        <text x="80" y="272" textAnchor="middle" fontSize="10" letterSpacing="4" fill="#2f4a37" fillOpacity="0.65" style={sans}>
          NATURAL SKINCARE
        </text>
      </g>
      <g transform="translate(520 330)">
        <rect width="160" height="170" rx="16" fill="#8ba888" />
        <path d="M56 84 C84 94 90 124 62 142 C36 128 34 96 56 84 Z" fill="#f6f1e6" />
        <text x="80" y="160" textAnchor="middle" fontSize="11" letterSpacing="4" fill="#f6f1e6" style={sans}>
          VERDANT
        </text>
      </g>
      <text x="60" y="86" fontSize="14" letterSpacing="7" fill="#2f4a37" style={sans}>
        PLANT-FIRST FORMULAS
      </text>
    </Art>
  ),

  'marketing-pack': () => (
    <Art label="Business Marketing Pack artwork">
      <rect width="800" height="600" fill="#141311" />
      <g transform="translate(44 44)">
        <rect width="168" height="168" rx="18" fill="#d9a441" />
        <circle cx="84" cy="72" r="30" fill="none" stroke="#141311" strokeWidth="8" />
        <rect x="42" y="122" width="84" height="10" rx="5" fill="#141311" />
      </g>
      <g transform="translate(228 44)">
        <rect width="168" height="168" rx="18" fill="#f1e8da" />
        <text x="26" y="98" fontSize="62" fontWeight="700" fill="#141311" style={display}>
          Aa
        </text>
        <rect x="26" y="120" width="110" height="8" rx="4" fill="#141311" fillOpacity="0.4" />
      </g>
      <g transform="translate(412 44)">
        <rect width="168" height="168" rx="18" fill="#5b7cfa" />
        <rect x="36" y="40" width="96" height="56" rx="12" fill="#f1e8da" fillOpacity="0.95" />
        <rect x="36" y="108" width="66" height="10" rx="5" fill="#f1e8da" />
        <rect x="36" y="128" width="44" height="10" rx="5" fill="#f1e8da" fillOpacity="0.6" />
      </g>
      <g transform="translate(596 44)">
        <rect width="168" height="168" rx="18" fill="#b5573f" />
        <path d="M84 34 L128 112 H40 Z" fill="#f1e8da" />
        <circle cx="84" cy="88" r="14" fill="#b5573f" />
      </g>
      <g transform="translate(44 228)">
        <rect width="352" height="150" rx="18" fill="#1f1e1b" stroke="#3a3730" />
        <rect x="22" y="24" width="120" height="12" rx="6" fill="#d9a441" />
        <rect x="22" y="52" width="220" height="10" rx="5" fill="#f1e8da" fillOpacity="0.9" />
        <rect x="22" y="72" width="180" height="10" rx="5" fill="#f1e8da" fillOpacity="0.5" />
        <rect x="22" y="104" width="96" height="28" rx="14" fill="#f1e8da" />
      </g>
      <g transform="translate(412 228)">
        <rect width="352" height="150" rx="18" fill="#d9a441" />
        <rect x="22" y="24" width="96" height="96" rx="14" fill="#141311" />
        <text x="70" y="86" textAnchor="middle" fontSize="42" fontWeight="700" fill="#d9a441" style={display}>
          B
        </text>
        <rect x="138" y="34" width="170" height="12" rx="6" fill="#141311" />
        <rect x="138" y="60" width="130" height="10" rx="5" fill="#141311" fillOpacity="0.55" />
        <rect x="138" y="82" width="150" height="10" rx="5" fill="#141311" fillOpacity="0.55" />
        <rect x="138" y="104" width="80" height="10" rx="5" fill="#141311" fillOpacity="0.85" />
      </g>
      <g transform="translate(44 396)">
        <rect width="720" height="160" rx="18" fill="#1f1e1b" stroke="#3a3730" />
        <text x="36" y="92" fontSize="58" fill="#f1e8da" style={display}>
          MARKETING PACK
        </text>
        <text x="38" y="126" fontSize="14" letterSpacing="6" fill="#d9a441" style={sans}>
          POSTS · LOGOS · MOCKUPS
        </text>
        <circle cx="650" cy="80" r="46" fill="#5b7cfa" />
        <circle cx="644" cy="80" r="46" fill="#d9a441" fillOpacity="0.75" />
      </g>
    </Art>
  ),
}

const IMAGE_EXTENSIONS = ['jpg', 'jpeg', 'png', 'webp', 'avif']

function imageCandidates(slug: string, image?: string): string[] {
  if (image) return [image]
  return IMAGE_EXTENSIONS.map((ext) => `/images/projects/${slug}.${ext}`)
}

export function CoverArt({ slug, image, alt }: { slug: string; image?: string; alt?: string }) {
  const candidates = imageCandidates(slug, image)
  const [index, setIndex] = useState(0)
  const [failed, setFailed] = useState(false)

  if (failed || index >= candidates.length) {
    const render = covers[slug]
    return <>{render ? render() : <div className="size-full bg-surface-2" />}</>
  }

  return (
    <img
      src={candidates[index]}
      alt={alt ?? slug}
      className="size-full object-cover"
      onError={() => {
        if (index + 1 < candidates.length) setIndex(index + 1)
        else setFailed(true)
      }}
    />
  )
}
