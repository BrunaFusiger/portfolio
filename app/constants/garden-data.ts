/** All garden slugs (/garden index + SectionGarden flower on home). */
export const GARDEN_ITEMS = [
  {
    slug: 'sbb-headphones',
    addedOn: '2026-12-14',
    title: 'SBB Quiet Ride',
    tags: 'Concept · Product Design',
    seoDescription: 'Unsolicited concept for SBB Mobile: one kind, private nudge to use headphones when your phone plays out loud on the train. Product design by Bruna Fusiger, not affiliated with SBB.',
    coverImage: '/media/garden/sbb-headphones/cover.png',
    coverAlt: 'Hand holding a phone on a Swiss train with the Alps outside, showing the SBB Mobile travel tip "Your phone is playing out loud"',
  },
  {
    slug: 'pintell',
    addedOn: '2026-12-06',
    title: 'Pintell',
    tags: 'Open Source · Claude Code',
    seoDescription: 'Pintell is an open source tool for pinning comments on a running web app and sending them to Claude Code, which changes the code and replies next to each pin. Built by Bruna Fusiger.',
    coverImage: '/media/garden/pintell/cover.png',
    coverAlt: 'Pintell panel with three comments ready to send to Claude',
  },
  {
    slug: 'zytouch',
    addedOn: '2026-04-24',
    title: 'ZYtouch',
    tags: 'Graphic Design · Innovation',
    seoDescription: 'Interactive physical portfolio for Zytro—100+ printed pages, embedded circuits, and a connected app. Graphic design and cross-functional innovation by Bruna Fusiger.',
    coverImage: '/media/garden/zytouch/mockup.png',
    coverAlt: 'Black hardcover Zytro portfolio book on a stone slab',
  },
  {
    slug: 'philipp-plein-fw26',
    addedOn: '2026-08-18',
    title: 'Philipp Plein FW26',
    tags: 'Generative AI · Creative Direction',
    seoDescription: 'Self-initiated generative-AI campaign study for Philipp Plein FW26—AI-produced launch film, editorials and packshots under human creative direction, with research-backed UX improvements. Concept study by Bruna Fusiger.',
    coverImage: '/media/garden/philipp-plein-fw26/campaign-01.png',
    coverAlt: 'AI-generated campaign key visual for the FW26 concept study — a couple with a wolf in the snow',
  },
  {
    slug: 'anima-digitale',
    addedOn: '2026-04-23',
    title: 'Anima Digitale',
    tags: 'MVP · Product Experiment',
    seoDescription: '2024 MVP: digital memorial product in Switzerland—metal QR plaque meets online tribute. Product thinking and UX by Bruna Fusiger.',
    coverImage: '/media/garden/anima-digitale/cover.png',
    coverAlt: 'Metalic QRcodplate with Anima Digitale logo',
  },
  {
    slug: 'zytro-unreal',
    addedOn: '2026-04-21',
    title: 'Unreal Archviz',
    tags: 'Redesign · Figma · UI',
    seoDescription: 'Unreal Engine ArchViz UI redesign for Zytro—touchscreen showroom experiences, clearer branding, premium presentation. UI design by Bruna Fusiger.',
    coverImage: '/media/garden/unreal-archviz/showroom.png',
    coverAlt: 'Unreal Archviz redesign preview',
  },
  {
    slug: 'volunteer',
    addedOn: '2026-07-15',
    title: 'Recruitment Poster',
    tags: 'Graphic Design · Volunteer Work',
    seoDescription: 'Volunteer recruitment poster for Casa Petronilla in Biasca—research-driven design that makes helping feel human and approachable. Graphic design by Bruna Fusiger.',
    coverImage: '/media/garden/volunteer-poster/cover.png',
    coverAlt: 'Volunteer recruitment poster designed for Casa Petronilla in Biasca',
  },
  {
    slug: 'email-template-update',
    addedOn: '2026-04-30',
    title: 'Email Templates',
    tags: 'Email Design · Mailjet',
    seoDescription: 'Euvetia email template redesign making common product touchpoints feel more branded, modern, and intentional. Email design and brand system work by Bruna Fusiger.',
    coverImage: '/media/garden/email-template-update/cover.png',
    coverAlt: 'Euvetia email template redesign',
  },
  {
    slug: 'content-design',
    addedOn: '2026-07-15',
    title: 'Creative Direction',
    tags: 'Strategy · Social Content',
    seoDescription: 'Content design and video editing for a Brazilian audience interested in Switzerland. Social content creation and analytics by Bruna Fusiger.',
    coverImage: '/media/garden/content-design/cover.png',
    coverAlt: 'Instagram mockup',
  },
  {
    slug: 'favorite-door',
    addedOn: '2026-04-23',
    title: 'Favorite Door',
    tags: 'Google Stitch · Inspo',
    seoDescription: 'Portfolio contact UX inspired by Monsters, Inc. doors—pick a path, not a boring link list. Explored with Google Stitch by Bruna Fusiger.',
    coverImage: '/media/garden/favorite-door/monsters-inc-cover.png',
    coverAlt: 'Monsters Inc. cover',
  },
  {
    slug: 'design-is-like',
    addedOn: '2026-04-24',
    title: 'Design is like...',
    tags: 'Microinteraction · Inspo',
    seoDescription: 'Behind my portfolio footer: a Forrest Gump–inspired chocolate-box microinteraction. Personal reference and design inspo by Bruna Fusiger.',
    coverImage: '/media/garden/forrest-bench/cover.png',
    coverAlt: 'Cover of the movie Forrest Gump',
  },
  {
    slug: 'fitts-law',
    addedOn: '2026-04-24',
    title: "Fitts' Law",
    tags: 'Laws of UX · UX Psychology',
    seoDescription: "Fitts's Law in practice—why target size and distance shape buttons and mobile UX. Notes from Laws of UX by Bruna Fusiger.",
    coverImage: '/media/garden/fitts-law/cover.png',
    coverAlt: 'Intro visual saying that a button speaks even without words',
  },
] as const

export type GardenSlug = (typeof GARDEN_ITEMS)[number]['slug']

export function newestGardenItems(count: number) {
  return [...GARDEN_ITEMS].sort((a, b) => b.addedOn.localeCompare(a.addedOn)).slice(0, count)
}

export function gardenItemBySlug(slug: string) {
  return GARDEN_ITEMS.find((g) => g.slug === slug)
}
