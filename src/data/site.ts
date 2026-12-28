// Everything on the site reads from this file.

export const site = {
  name: 'Adewalexy',
  displayName: 'ADEWALEXY',
  role: 'Brand & Web Designer',
  location: 'Nigeria',
  timezone: 'Africa/Lagos',
  email: 'adewalexy6@gmail.com',
  available: true,
  intro:
    'I help small businesses and startups look professional online, from the first logo sketch to a launched website.',
  about:
    'I design brands and build websites that make businesses unforgettable — from minimalist logos and identity systems to fast, modern, conversion-focused websites with real admin dashboards behind them.',
  socials: [
    { label: 'Instagram', href: 'https://www.instagram.com/adewalexy3' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/abdulrahmon-abdullahi-989a952a8' },
    { label: 'Portfolio PDF', href: '/Adewalexy_Portfolio.pdf' },
  ],
  marquee: [
    'Brand identity',
    'Logo design',
    'Web design',
    '3D web',
    'Graphic design',
    'Packaging',
    'Social media',
  ],
  portrait: '/images/portrait.jpg',
  tools: ['Photoshop', 'Illustrator', 'Figma', 'Canva', 'React', 'Tailwind CSS', 'PHP & MySQL', 'GSAP', 'Three.js'],
  skills: {
    design: ['Photoshop', 'Illustrator', 'Canva', 'Figma', 'Logo design', 'Brand & packaging', 'Social media design'],
    web: ['Website & landing page design', 'PHP & MySQL', 'Admin dashboards', 'React & Tailwind', 'GSAP animation', '3D web (Three.js)'],
  },
  siteIncludes: ['Custom design — no templates', 'Mobile-first', 'Admin dashboard', 'Contact & inquiry forms', 'Secure login', 'SEO basics'],
}

export interface Project {
  slug: string
  title: string
  group: 'Websites' | 'Brand & graphic design'
  kind: string
  tag: 'Client work' | 'Concept'
  size: 'large' | 'small'
  summary: string
  brief: string
  approach: string
  result: string
  tools: string[]
  palette: { name: string; hex: string }[]
  features: string[]
  link?: string
  linkLabel?: string
  coverImage?: string
  gallery?: string[]
}

export const projects: Project[] = [
  {
    slug: 'az-mojies',
    coverImage: '/images/projects/az-mojies.jpg',
    title: 'A. Z. & Mojies Venture',
    group: 'Websites',
    kind: 'Website design and development',
    tag: 'Client work',
    size: 'large',
    summary: 'Trading and advisory website with a product catalogue and admin panel.',
    brief:
      'A trading and consultancy firm with three lines of business (merchandise, import and export, investment advisory) needed one credible website that turns visitors into quote requests.',
    approach:
      'Built the site around the three services, using a navy and gold palette taken from the client logo. Added a filterable product catalogue, a gallery with lightbox, and forms that submit without leaving the page.',
    result:
      'A live, mobile-first website where the client manages products, categories, gallery items and incoming inquiries from their own secure admin panel.',
    tools: ['PHP', 'MySQL (PDO)', 'JavaScript', 'Custom CSS', 'GSAP', 'AOS animation'],
    palette: [
      { name: 'Navy', hex: '#1b2a4a' },
      { name: 'Navy Light', hex: '#254573' },
      { name: 'Gold', hex: '#c9a96e' },
      { name: 'Sand', hex: '#f7f5ee' },
      { name: 'Charcoal', hex: '#2d2d2d' },
    ],
    features: [
      'Filterable product catalogue with images and video',
      'Import & export service page with inquiry form',
      'Investment & business advisory page',
      'Gallery with lightbox',
      'Admin: products, categories, gallery, inquiries, settings',
      'Brute-force login lockout and hashed passwords',
    ],
    link: 'https://azmojiesventure.org/',
    linkLabel: 'Visit live site',
  },
  {
    slug: 'omoniyi-aj',
    coverImage: '/images/projects/omoniyi-aj.jpg',
    title: 'Omoniyi AJ & Associate',
    group: 'Websites',
    kind: 'Website design and development',
    tag: 'Client work',
    size: 'large',
    summary: 'Real estate website with property listings, agents and branches.',
    brief:
      'A real estate company with branches across Nigeria needed one place to show properties for sale and rent, introduce its agents, and turn visitors into inquiries.',
    approach:
      'Designed a clean layout in deep green and gold from the client logo, with filterable listings, detailed property pages with image and video galleries, and a custom admin dashboard.',
    result:
      'The team can add properties, agents, branches, gallery media and testimonials themselves, and every inquiry lands in one inbox.',
    tools: ['PHP', 'MySQL', 'JavaScript', 'Custom CSS', 'AOS animation'],
    palette: [
      { name: 'Green 800', hex: '#064e3b' },
      { name: 'Green 500', hex: '#10b981' },
      { name: 'Gold', hex: '#c9971c' },
      { name: 'Paper', hex: '#f9fbfa' },
      { name: 'Ink', hex: '#111a17' },
    ],
    features: [
      'Listings filtered by category, type and status',
      'Property pages with image and video gallery',
      'Agent and branch directory',
      'Testimonials and gallery sections',
      'Inquiry forms feeding an admin inbox',
      'Secure admin: properties, agents, branches, settings',
    ],
  },
  {
    slug: 'beanbox',
    coverImage: '/images/projects/beanbox.jpg',
    gallery: ['/images/projects/beanbox.jpg', '/images/projects/beanbox-logo.jpg'],
    title: 'BeanBox Café',
    group: 'Brand & graphic design',
    kind: 'Logo and branding',
    tag: 'Concept',
    size: 'small',
    summary: 'Brand identity for an independent café.',
    brief:
      'An independent café needed a warm, modern identity that felt handmade, not corporate, and worked on both a coffee cup and a takeout bag.',
    approach: 'A simple cup-and-steam mark with a rounded serif wordmark, built on a cream and espresso-brown palette.',
    result: 'A clean, flexible identity system applied across cups, packaging and signage.',
    tools: ['Illustrator', 'Photoshop', 'Figma'],
    palette: [
      { name: 'Cream', hex: '#f1e2cf' },
      { name: 'Espresso', hex: '#3b2418' },
      { name: 'Terracotta', hex: '#c4714f' },
      { name: 'Caramel', hex: '#b98a5e' },
    ],
    features: ['Cup-and-steam logo mark', 'Rounded serif wordmark', 'Cup and packaging design', 'Signage'],
  },
  {
    slug: 'fitzone',
    coverImage: '/images/projects/fitzone.jpg',
    gallery: ['/images/projects/fitzone.jpg', '/images/projects/fitzone-dark.jpg'],
    title: 'FitZone',
    group: 'Brand & graphic design',
    kind: 'Logo and brand identity',
    tag: 'Concept',
    size: 'small',
    summary: 'High-performance brand identity for a modern gym.',
    brief:
      'A modern gym brand wanted an energetic, bold logo that could stand alone as an icon on apparel and equipment.',
    approach: 'A dynamic "FZ" monogram in motion-inspired blue and green, paired with a strong geometric wordmark.',
    result: 'A versatile mark that reads clearly on a business card or a gym wall.',
    tools: ['Illustrator', 'Photoshop'],
    palette: [
      { name: 'Motion Blue', hex: '#1846ff' },
      { name: 'Energy Green', hex: '#2fe08a' },
      { name: 'Carbon', hex: '#0c1226' },
      { name: 'White', hex: '#f4f7ff' },
    ],
    features: ['Dynamic "FZ" monogram', 'Geometric wordmark', 'Apparel and equipment use', 'Icon on its own'],
  },
  {
    slug: 'axis-performance',
    coverImage: '/images/projects/axis-performance.jpg',
    gallery: ['/images/projects/axis-performance.jpg'],
    title: 'Axis Performance',
    group: 'Brand & graphic design',
    kind: 'Brand identity and environment',
    tag: 'Concept',
    size: 'small',
    summary: 'Brand rollout across apparel, merchandise and interior space.',
    brief:
      'A performance gym brand needed a mark strong enough to carry across walls, apparel and merchandise, not just a logo on paper.',
    approach: 'A bold, minimal arrow mark in monochrome, designed to scale from a water bottle to a full accent wall.',
    result: 'Every touchpoint (shirt, wall and cup) reinforces the same premium, focused identity.',
    tools: ['Illustrator', 'Photoshop', 'Figma'],
    palette: [
      { name: 'Ink', hex: '#0d0d0d' },
      { name: 'White', hex: '#f2f2ef' },
      { name: 'Steel', hex: '#8b8b86' },
      { name: 'Graphite', hex: '#2a2a2a' },
    ],
    features: ['Minimal arrow mark', 'Monochrome system', 'Apparel and merchandise', 'Interior accent wall'],
  },
  {
    slug: 'aura',
    coverImage: '/images/projects/aura.jpg',
    gallery: ['/images/projects/aura.jpg'],
    title: 'Aura',
    group: 'Brand & graphic design',
    kind: 'Brand and packaging design',
    tag: 'Concept',
    size: 'small',
    summary: 'Packaging identity for a beauty brand.',
    brief:
      'A beauty brand needed packaging that felt premium and soft, for a modern, self-care-focused customer.',
    approach: 'A soft blush palette with a minimal serif logotype, keeping every product in the line visually unified.',
    result: 'A cohesive, shelf-ready packaging suite that feels premium without feeling clinical.',
    tools: ['Illustrator', 'Photoshop', 'Figma'],
    palette: [
      { name: 'Blush', hex: '#f0cdd0' },
      { name: 'Rose', hex: '#d79aa3' },
      { name: 'Deep Rose', hex: '#7a3b44' },
      { name: 'Cream', hex: '#fbf3ec' },
    ],
    features: ['Minimal serif logotype', 'Blush packaging palette', 'Unified product line', 'Shelf-ready suite'],
  },
  {
    slug: 'nordic-film-festival',
    coverImage: '/images/projects/nordic-film-festival.jpg',
    gallery: ['/images/projects/nordic-film-festival.jpg'],
    title: 'Nordic Film Festival',
    group: 'Brand & graphic design',
    kind: 'Print and identity design',
    tag: 'Concept',
    size: 'small',
    summary: 'Poster and stationery for a cultural event.',
    brief:
      'A film festival needed a poster and identity system that felt cinematic and distinctly Nordic: moody, but inviting.',
    approach: 'A layered mountain-and-ship illustration in a muted navy palette, carried onto business cards and stationery.',
    result: 'A story-driven poster that works as a piece of art as much as an event promotion.',
    tools: ['Illustrator', 'Photoshop'],
    palette: [
      { name: 'Night Navy', hex: '#1b2a3f' },
      { name: 'Fjord', hex: '#2e4665' },
      { name: 'Ice', hex: '#c9d6e3' },
      { name: 'Moon', hex: '#e8dcc0' },
    ],
    features: ['Layered mountain-and-ship illustration', 'Muted navy palette', 'Poster design', 'Business cards and stationery'],
  },
  {
    slug: 'verdant',
    coverImage: '/images/projects/verdant.jpg',
    title: 'Verdant',
    group: 'Brand & graphic design',
    kind: 'Brand and packaging design',
    tag: 'Concept',
    size: 'small',
    summary: 'Natural skincare brand identity.',
    brief:
      'A natural skincare brand needed a minimalist identity that felt organic and trustworthy, on a bottle, a box and Instagram alike.',
    approach: 'A single leaf mark with a serif wordmark, in sage green, cream and terracotta.',
    result: 'One consistent mark and colour language across logo, packaging, business card and social templates.',
    tools: ['Illustrator', 'Photoshop', 'Figma'],
    palette: [
      { name: 'Sage', hex: '#8ba888' },
      { name: 'Cream', hex: '#f1ebdf' },
      { name: 'Terracotta', hex: '#c4714f' },
      { name: 'Forest', hex: '#2f4a37' },
    ],
    features: ['Single leaf mark', 'Serif wordmark', 'Sage, cream and terracotta palette', 'Bottle, box and social templates'],
  },
  {
    slug: 'marketing-pack',
    coverImage: '/images/projects/marketing-pack.jpg',
    gallery: ['/images/projects/marketing-pack.jpg'],
    title: 'Business Marketing Pack',
    group: 'Brand & graphic design',
    kind: 'Social media and marketing design',
    tag: 'Concept',
    size: 'large',
    summary: 'A visual system for social media graphics.',
    brief:
      'Small business clients needed social media graphics that felt consistent and professional across their channels.',
    approach: 'A reusable template system (logos, post templates and packaging mockups) sharing one grid and type system.',
    result: 'A cohesive visual system designed to improve engagement and brand recognition.',
    tools: ['Photoshop', 'Illustrator', 'Canva', 'Figma'],
    palette: [
      { name: 'Ink', hex: '#141311' },
      { name: 'Gold', hex: '#d9a441' },
      { name: 'Cobalt', hex: '#5b7cfa' },
      { name: 'Clay', hex: '#b5573f' },
      { name: 'Paper', hex: '#f1e8da' },
    ],
    features: ['Reusable post templates', 'Logo variations', 'Packaging mockups', 'One grid and type system'],
  },
]

export const bySlug = (slug: string) => projects.find((p) => p.slug === slug)

export const services = [
  {
    title: 'Brand identity',
    body: 'A logo and brand system that makes your business look established from day one.',
    items: ['Logo design with usable file formats', 'Colour palette and typography', 'Packaging and stationery mockups', 'Social media templates'],
  },
  {
    title: 'Starter site',
    body: 'A clean, mobile-first website that loads fast and looks professional.',
    items: ['3–5 custom-designed pages', 'Fully mobile-responsive', 'Contact form and WhatsApp or social links', 'SEO fundamentals'],
  },
  {
    title: 'Business site',
    body: 'A dynamic site with a real backend that you manage yourself.',
    items: ['Custom admin dashboard', 'Product catalogue or listings', 'Inquiry inbox', 'Custom layout and typography system'],
  },
  {
    title: '3D experience site',
    body: 'An interactive, animated site for brands that need to stand out.',
    items: ['Interactive 3D scenes and motion', 'Fully custom design, no templates', 'Built for portfolios, launches and personal brands'],
  },
]
